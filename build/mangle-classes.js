import { createHash } from 'node:crypto';
import postcss from 'postcss';

const CLASS_IN_SELECTOR = /\.(-?[_a-zA-Z][\w-]*)/g;
const CLASS_LIST = /^[\w-]+( [\w-]+)*$/;

/** Short, deterministic, letter-first replacement name; lengthens on the rare collision. */
function makeNames(classes) {
	const map = new Map();
	const used = new Set();
	for (const name of [...classes].sort()) {
		for (let len = 5; ; len++) {
			const mangled = `x${createHash('sha1').update(name).digest('base64url').replace(/[-_]/g, '').slice(0, len)}`;
			if (!used.has(mangled)) {
				used.add(mangled);
				map.set(name, mangled);
				break;
			}
		}
	}
	return map;
}

/**
 * Walks JS source and calls `rewrite` on the raw text of every string literal and every static part of a template
 * literal. Works on minified bundles (no comments, no regex literals containing quotes).
 */
function mapStrings(code, rewrite) {
	const out = [];
	let i = 0;

	/** The code just before the current string, so the rewriter can tell `getElementById("x")` from a class list. */
	const tail = () => out.slice(-24).join('').slice(-24);

	const readQuoted = (quote) => {
		let raw = '';
		i++;
		while (code[i] !== quote) {
			if (code[i] === '\\') raw += code[i++];
			raw += code[i++];
		}
		i++;
		return raw;
	};

	const scanTemplate = () => {
		let raw = '';
		out.push('`');
		i++;
		for (;;) {
			const ch = code[i];
			if (ch === '\\') { raw += ch + code[i + 1]; i += 2; }
			else if (ch === '`') { out.push(rewrite(raw, tail()), '`'); i++; return; }
			else if (ch === '$' && code[i + 1] === '{') {
				out.push(rewrite(raw, tail()), '${');
				raw = '';
				i += 2;
				scanCode(true);
				out.push('}');
				i++;
			} else { raw += ch; i++; }
		}
	};

	const scanCode = (untilBrace) => {
		let depth = 0;
		while (i < code.length) {
			const ch = code[i];
			if (ch === '"' || ch === "'") out.push(ch, rewrite(readQuoted(ch), tail()), ch);
			else if (ch === '`') scanTemplate();
			else if (untilBrace && ch === '{') { depth++; out.push(ch); i++; }
			else if (untilBrace && ch === '}') { if (depth === 0) return; depth--; out.push(ch); i++; }
			else { out.push(ch); i++; }
		}
	};

	scanCode(false);
	return out.join('');
}

/**
 * Renames every CSS class to a short hashed name across the built CSS, HTML and JS, so selectors stop being readable.
 * Only classes found in the CSS are touched. IDs, keyframe names, custom properties and attribute selectors stay as is.
 * JS strings are rewritten when they are exactly a class list ("btn chip"), contain a `.class` selector, or contain
 * a `class="..."` attribute; building class names dynamically (`"chaos-" + x`) is not supported and would break.
 */
export function mangleClasses() {
	return {
		name: 'mangle-classes',
		apply: 'build',
		enforce: 'post',
		generateBundle(_, bundle) {
			const files = Object.values(bundle);
			const cssAssets = files.filter((f) => f.type === 'asset' && f.fileName.endsWith('.css'));

			const roots = cssAssets.map((asset) => postcss.parse(String(asset.source)));
			const classes = new Set();
			for (const root of roots) root.walkRules((rule) => { for (const [, name] of rule.selector.matchAll(CLASS_IN_SELECTOR)) classes.add(name); });
			const map = makeNames(classes);
			const seen = new Set();
			const mapToken = (token) => {
				if (!map.has(token)) return token;
				seen.add(token);
				return map.get(token);
			};
			const mapList = (list) => list.split(/\s+/).map(mapToken).join(' ');

			cssAssets.forEach((asset, k) => {
				roots[k].walkRules((rule) => { rule.selector = rule.selector.replace(CLASS_IN_SELECTOR, (_, name) => `.${map.get(name)}`); });
				asset.source = roots[k].toString();
			});

			const ids = new Set(files.filter((f) => f.type === 'asset' && f.fileName.endsWith('.html')).flatMap((f) => [...String(f.source).matchAll(/\bid="([^"]+)"/g)].map((m) => m[1])));
			const rewriteString = (s, before) => {
				/* An id that happens to share a name with a class (`#bristol` and `.bristol`) must stay untouched. */
				if (/getElementById\($/.test(before)) return s;
				const wholeClassList = CLASS_LIST.test(s) && s.split(' ').every((t) => map.has(t));
				if (wholeClassList && ids.has(s)) throw new Error(`mangle-classes: the JS string "${s}" is both an element id and a CSS class, rename the id`);
				const result = wholeClassList
					? mapList(s)
					: s
						.replace(/\bclass=(\\?["'])([^"'\\]*)\1/g, (_, q, list) => `class=${q}${mapList(list)}${q}`)
						.replace(CLASS_IN_SELECTOR, (m, name, offset) => (map.has(name) && (offset === 0 || /\W/.test(s[offset - 1])) ? `.${mapToken(name)}` : m));
				if (process.env.MANGLE_DEBUG && result !== s) console.log(`  ${JSON.stringify(s.slice(0, 80))} -> ${JSON.stringify(result.slice(0, 80))}`);
				return result;
			};

			for (const file of files) {
				if (file.type === 'chunk') file.code = mapStrings(file.code, rewriteString);
				else if (file.fileName.endsWith('.html')) {
					file.source = String(file.source).replace(/\bclass=("([^"]*)"|'([^']*)')/g, (_, quoted, a, b) => `class="${mapList(a ?? b)}"`);
				}
			}

			const unused = [...classes].filter((c) => !seen.has(c));
			console.log(`\nmangle-classes: ${classes.size} classes renamed${unused.length ? `, never referenced outside the CSS: ${unused.join(', ')}` : ''}`);
		},
	};
}
