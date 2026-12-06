import { BRISTOL } from './bristol.js';
import { unlock } from './chaos.js';
import { burst, pick, plop, rand, saveBest, toast } from './utils.js';

const root = (id) => document.querySelector(`#${id} .game-body`);
const el = (tag, className, text) => Object.assign(document.createElement(tag), { className, textContent: text ?? '' });
const shuffle = (items) => items.map((v) => [Math.random(), v]).sort((a, b) => a[0] - b[0]).map(([, v]) => v);

const STOOL_VERDICTS = [
	'0/5. Your answers have been filed under "Brave".',
	'1/5. The Institute admires the confidence of the other four.',
	'2/5. A respectable failure. A plaque will be mounted somewhere you cannot see.',
	'3/5. Competent. You may now speak at a municipal event.',
	'4/5. Remarkable. The notary in Lyon would like a word, and nothing else.',
	'5/5. Flawless. The Institute has no further questions, and several fears.',
];

/** Form 27-B: five rounds, pick the item that matches the cryptic description. */
function stoolGame() {
	const body = root('game-stool');
	const rounds = shuffle(BRISTOL.map((_, i) => i)).slice(0, 5);
	let round = 0;
	let score = 0;

	const showRound = () => {
		body.replaceChildren();
		const answer = rounds[round];
		body.append(el('p', 'progress', `Question ${round + 1} of 5`), el('p', 'prompt', `"${BRISTOL[answer].hint}"`));
		const grid = el('div', 'opts');
		for (const [i, item] of BRISTOL.entries()) {
			const btn = el('button', 'opt', item.short);
			btn.type = 'button';
			btn.onclick = () => {
				const right = i === answer;
				score += right;
				for (const b of grid.children) b.disabled = true;
				btn.classList.add(right ? 'right' : 'wrong');
				grid.children[answer].classList.add('right');
				setTimeout(() => (++round === 5 ? showEnd() : showRound()), 1000);
			};
			grid.append(btn);
		}
		body.append(grid);
	};

	const showEnd = () => {
		body.replaceChildren(el('p', 'verdict', STOOL_VERDICTS[score]));
		if (saveBest('stool', score) && score > 0) toast('A new personal best has been entered in a ledger nobody reads.');
		if (score === 5) burst(innerWidth / 2, innerHeight / 2, 'p-star');
		if (score >= 4) unlock('baroque');
		body.append(retryButton(() => { round = 0; score = 0; rounds.splice(0, 5, ...shuffle(BRISTOL.map((_, i) => i)).slice(0, 5)); showRound(); }));
	};

	body.append(startButton('Open the file', showRound));
}

const URGE_VERDICTS = [
	[200, 'Under 200 ms. The committee has been informed and is visibly uneasy.'],
	[300, 'Adequate. Filed under "Adequate".'],
	[450, 'Slow. The signal has already left the building.'],
	[Infinity, 'The signal has since retired and moved to the coast.'],
];

/** Wait for the green signal, then click. Clicking early disqualifies. */
function urgeGame() {
	const body = root('game-urge');
	const pad = el('div', 'urge-pad', 'Press to begin the assessment');
	pad.tabIndex = 0;
	let state = 'idle';
	let timer;
	let t0 = 0;

	const idle = (text) => { state = 'idle'; pad.className = 'urge-pad'; pad.textContent = text; };
	const act = () => {
		if (state === 'idle') {
			state = 'wait';
			pad.className = 'urge-pad wait';
			pad.textContent = 'Wait for the signal...';
			timer = setTimeout(() => { state = 'go'; pad.className = 'urge-pad go'; pad.textContent = 'NOW'; t0 = performance.now(); }, rand(1500, 4200));
		} else if (state === 'wait') {
			clearTimeout(timer);
			idle('Premature. The committee has convened without you. Press to try again.');
		} else {
			const ms = Math.round(performance.now() - t0);
			const record = saveBest('urge', ms, true);
			if (ms < 300) unlock('intern');
			idle(`${ms} ms. ${URGE_VERDICTS.find(([limit]) => ms < limit)[1]}${record ? ' (Record.)' : ''} Press to repeat.`);
		}
	};
	pad.onpointerdown = act;
	pad.onkeydown = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); act(); } };
	body.append(pad);
}

const TOWER_VERDICTS = [
	[5, 'A pile. Not a monument. Planning permission denied.'],
	[10, 'A modest landmark. A bench has been installed beside it, facing away.'],
	[20, 'A genuine monument. A man in a coat will now give a speech.'],
	[Infinity, 'A national controversy. Three statues were toppled in response, including itself.'],
];

/** Stack timing game on a canvas: a sliding tier is placed over the last one, overhang is trimmed. */
function towerGame() {
	const body = root('game-tower');
	const W = 320;
	const H = 440;
	const BH = 24;
	const canvas = Object.assign(document.createElement('canvas'), { width: W * 2, height: H * 2, tabIndex: 0 });
	const ctx = canvas.getContext('2d');
	ctx.scale(2, 2);
	body.append(canvas);

	let state = 'idle';
	let stack = [];
	let cur;
	let last = 0;
	let message = 'Click to erect a monument';

	const spawn = () => { cur = { x: 0, w: stack.at(-1).w, dir: 1 }; };
	const levelY = (i) => H - BH * (i + 1) + Math.max(0, (stack.length - 9) * BH);
	const tier = (x, w, i, alpha = 1) => {
		ctx.fillStyle = `hsl(24 ${46 - (i % 4) * 4}% ${26 + (i % 5) * 4}% / ${alpha})`;
		ctx.beginPath();
		ctx.roundRect(x, levelY(i), w, BH - 2, 9);
		ctx.fill();
	};
	const draw = () => {
		ctx.clearRect(0, 0, W, H);
		stack.forEach((b, i) => tier(b.x, b.w, i));
		if (state === 'run') {
			tier(cur.x, cur.w, stack.length);
			ctx.fillStyle = '#fff';
			for (const f of [0.3, 0.7]) { ctx.beginPath(); ctx.arc(cur.x + cur.w * f, levelY(stack.length) + 10, 3, 0, 7); ctx.fill(); }
		}
		ctx.fillStyle = '#efe4d0';
		ctx.font = '600 14px Inter, sans-serif';
		ctx.textAlign = 'left';
		ctx.fillText(`Tiers: ${Math.max(0, stack.length - 1)}`, 12, 24);
		if (state !== 'run') {
			ctx.textAlign = 'center';
			ctx.font = 'italic 18px Fraunces, serif';
			message.split('\n').forEach((line, i, all) => ctx.fillText(line, W / 2, H / 2 + (i - (all.length - 1) / 2) * 24));
		}
	};
	const tick = (t) => {
		if (state !== 'run') return;
		cur.x += cur.dir * (0.2 + stack.length * 0.01) * (t - last);
		last = t;
		if (cur.x + cur.w > W) { cur.x = W - cur.w; cur.dir = -1; }
		if (cur.x < 0) { cur.x = 0; cur.dir = 1; }
		draw();
		requestAnimationFrame(tick);
	};
	const start = () => {
		stack = [{ x: (W - 200) / 2, w: 200 }];
		spawn();
		state = 'run';
		last = performance.now();
		requestAnimationFrame(tick);
	};
	const drop = () => {
		const prev = stack.at(-1);
		const left = Math.max(cur.x, prev.x);
		const overlap = Math.min(cur.x + cur.w, prev.x + prev.w) - left;
		if (overlap <= 0) {
			state = 'over';
			const score = stack.length - 1;
			const record = saveBest('tower', score);
			if (score >= 8) unlock('demolition');
			message = `${score} tiers. ${TOWER_VERDICTS.find(([limit]) => score < limit)[1].replace(/(.{34}\S*)\s/g, '$1\n')}\n${record && score ? '(New record.) ' : ''}Click to rebuild.`;
			draw();
			return;
		}
		const perfect = Math.abs(cur.x - prev.x) < 5;
		stack.push(perfect ? { x: prev.x, w: prev.w } : { x: left, w: overlap });
		plop(perfect ? 520 : 300, perfect ? 200 : 70);
		spawn();
	};
	const press = () => (state === 'run' ? drop() : start());
	canvas.onpointerdown = press;
	canvas.onkeydown = (e) => { if (e.code === 'Space') { e.preventDefault(); press(); } };
	draw();
}

const startButton = (label, onClick) => Object.assign(el('button', 'btn', label), { type: 'button', onclick: onClick });
const retryButton = (onClick) => startButton('File another', onClick);

export function initGames() {
	stoolGame();
	urgeGame();
	towerGame();
}
