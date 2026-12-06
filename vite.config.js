import { minify as minifyHtml } from 'html-minifier-terser';
import JavaScriptObfuscator from 'javascript-obfuscator';
import { defineConfig } from 'vite';
import { mangleClasses } from './build/mangle-classes.js';

/**
 * Obfuscation settings tuned for a small site: string table (base64) + identifier mangling + light control-flow
 * flattening. Dead-code injection and self-defending stay off: they bloat the bundle and can break minified output.
 */
const OBFUSCATOR_OPTIONS = {
	compact: true,
	controlFlowFlattening: true,
	controlFlowFlatteningThreshold: 0.35,
	identifierNamesGenerator: 'hexadecimal',
	renameGlobals: false,
	simplify: true,
	splitStrings: true,
	splitStringsChunkLength: 8,
	stringArray: true,
	stringArrayEncoding: ['base64'],
	stringArrayThreshold: 0.8,
	transformObjectKeys: false,
};

/** Runs after Vite's own minifier, on each emitted JS chunk. */
const obfuscate = () => ({
	name: 'obfuscate-bundle',
	apply: 'build',
	enforce: 'post',
	generateBundle(_, bundle) {
		for (const chunk of Object.values(bundle)) {
			if (chunk.type === 'chunk') chunk.code = JavaScriptObfuscator.obfuscate(chunk.code, OBFUSCATOR_OPTIONS).getObfuscatedCode();
		}
	},
});

/** Vite doesn't minify HTML; the inline SVG sprites make this one worth it. */
const minifyIndexHtml = () => ({
	name: 'minify-html',
	apply: 'build',
	transformIndexHtml: {
		order: 'post',
		handler: (html) => minifyHtml(html, {
			collapseWhitespace: true,
			conservativeCollapse: false,
			removeComments: true,
			removeRedundantAttributes: true,
			minifyCSS: true,
		}),
	},
});

export default defineConfig({
	plugins: [minifyIndexHtml(), ...(process.env.MANGLE_CLASSES === '0' ? [] : [mangleClasses()]), obfuscate()],
	build: { cssMinify: 'lightningcss', sourcemap: false },
});
