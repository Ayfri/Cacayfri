import { burst, plop, rain, rand, reducedMotion, sleep, toast } from './utils.js';

const root = document.documentElement;
const STORE = 'cacayfri-unlocked';
const unlocked = new Set(JSON.parse(localStorage.getItem(STORE) ?? '[]'));
let active = null;
let restoreBtn;

const sparkle = (e) => {
	if (Math.random() < 0.5) burst(e.clientX, e.clientY, 'p-star', 1);
};

/**
 * Page-wide transformations the visitor opts into. CSS does the visuals (`html.chaos-<name>`), `start`/`stop` handle
 * the parts CSS can't: random per-section tilt, spawned elements, listeners.
 */
const MODES = {
	demolition: {
		cls: 'chaos-demolition',
		form: 'D-1',
		title: 'Demolition',
		word: 'demolition',
		how: 'Stack 8 tiers in the Civic Monument Exercise.',
		blurb: 'Authorises the controlled collapse of the building. A hard hat is provided to the Director.',
		message: 'Demolition authorised. The Institute is now a "structure in transition".',
		start() {
			for (const el of document.querySelectorAll('.hero, .plate, .nav, footer')) {
				el.style.setProperty('--rot', `${rand(-15, 15)}deg`);
				el.style.setProperty('--dy', `${rand(0, 90)}px`);
				el.style.setProperty('--ox', `${rand(0, 100)}%`);
			}
			document.body.classList.add('quake');
			setTimeout(() => document.body.classList.remove('quake'), 900);
			rain('p-cube', 50, [18, 46]);
			for (let i = 0; i < 6; i++) setTimeout(() => plop(130 - i * 12, 40), i * 180);
			for (let i = 0; i < 34; i++) {
				const cube = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
				const size = rand(28, 70);
				cube.setAttribute('class', 'rubble');
				cube.setAttribute('width', size);
				cube.setAttribute('height', size);
				cube.style.cssText = `left:${rand(-2, 98)}vw;bottom:${rand(-14, 26)}px;transform:rotate(${rand(-70, 70)}deg)`;
				cube.innerHTML = '<use href="#p-cube" width="100%" height="100%"/>';
				document.body.append(cube);
			}
		},
		stop() {
			for (const el of document.querySelectorAll('.hero, .plate, .nav, footer')) el.removeAttribute('style');
			document.querySelectorAll('.rubble').forEach((el) => el.remove());
		},
	},
	baroque: {
		cls: 'chaos-baroque',
		form: 'B-7',
		title: 'Renovation',
		word: 'gold',
		how: 'Score at least 4/5 on Form 27-B.',
		blurb: 'Commissions a renovation by the Institute\'s only architect, who has one budget and one idea: gold.',
		message: 'Renovation complete. Everything is now gilded. The budget is not available for comment.',
		start() {
			burst(innerWidth / 2, innerHeight / 3, 'p-star', 34);
			plop(600, 1300);
		},
	},
	intern: {
		cls: 'chaos-intern',
		form: 'I-0',
		title: 'Delegate to the Intern',
		word: 'intern',
		how: 'Respond in under 300 ms in the Evacuation Reflex Assessment.',
		blurb: 'Hands the website to the Intern, who has "a vision" and a trial version of a word processor.',
		message: 'The Intern has taken over. They were not asked to. They have never been asked.',
		start() {
			const bar = Object.assign(document.createElement('div'), { className: 'construction', textContent: 'UNDER CONSTRUCTION - redesigned by the Intern (unpaid, week 3)' });
			const counter = Object.assign(document.createElement('div'), { className: 'hit-counter', innerHTML: 'You are visitor no.<b>0001337</b>' });
			document.body.append(bar, counter);
			addEventListener('pointermove', sparkle, { passive: true });
		},
		stop() {
			document.querySelectorAll('.construction, .hit-counter').forEach((el) => el.remove());
			removeEventListener('pointermove', sparkle);
		},
	},
	australia: {
		cls: 'chaos-australia',
		form: 'A-9',
		title: 'Relocation',
		word: 'sydney',
		how: 'Work out where the Institute currently is (see the Sealed Archive, Item 3) and type it anywhere.',
		blurb: 'Relocates the Institute to the southern hemisphere. Gravity is applied in the opposite direction.',
		message: 'The Institute has relocated to Sydney. Please remain calm, and upside down.',
	},
	flush: {
		form: 'F-1',
		title: 'The Great Flush',
		word: 'flush',
		how: 'Always available. Cannot be undone, only survived.',
		blurb: 'Flushes the entire page, then refills it. The Institute emerges spotless and visibly upset.',
	},
};

async function flush() {
	if (root.classList.contains('flushing')) return;
	toast('Flush initiated. Please keep arms, legs and opinions inside the building.');
	if (reducedMotion) return;
	const water = Object.assign(document.createElement('div'), { className: 'flush-water' });
	document.body.append(water);
	root.classList.add('flushing');
	for (let i = 0; i < 8; i++) setTimeout(() => plop(520 - i * 55, 60), i * 380);
	await sleep(3700);
	root.classList.remove('flushing');
	water.remove();
	scrollTo(0, 0);
	root.classList.add('refill');
	await sleep(1500);
	root.classList.remove('refill');
	toast('Flushed. The Institute is spotless for the first time. It does not like it.', 6000);
}

function restore(quiet = false) {
	if (!active) return;
	root.classList.remove(MODES[active].cls);
	MODES[active].stop?.();
	active = null;
	restoreBtn.hidden = true;
	if (!quiet) toast('Order restored. The Institute pretends none of this happened.');
	renderRequisitions();
}

export function triggerChaos(name) {
	if (name === 'flush') return flush();
	unlocked.add(name);
	localStorage.setItem(STORE, JSON.stringify([...unlocked]));
	const wasActive = active === name;
	restore(!wasActive);
	if (wasActive) return;
	active = name;
	root.classList.add(MODES[name].cls);
	MODES[name].start?.();
	restoreBtn.hidden = false;
	toast(MODES[name].message, 6000);
	renderRequisitions();
}

/** Called by the games when a requirement is met. */
export function unlock(name) {
	if (unlocked.has(name)) return;
	unlocked.add(name);
	localStorage.setItem(STORE, JSON.stringify([...unlocked]));
	const mode = MODES[name];
	toast(`Form ${mode.form} unlocked: "${mode.title}". Open the Sealed Archive with Shift+S, or type "${mode.word}" anywhere.`, 9000);
	renderRequisitions();
}

/** Builds the list of requisition forms inside the Sealed Archive. */
export function renderRequisitions() {
	const list = document.getElementById('forms');
	if (!list) return;
	list.replaceChildren(...Object.entries(MODES).map(([name, mode]) => {
		const open = name === 'flush' || unlocked.has(name);
		const card = Object.assign(document.createElement('div'), { className: open ? 'req' : 'req locked' });
		card.innerHTML = `<p class="req-form">Form ${mode.form}</p><h4>${mode.title}</h4><p>${open ? mode.blurb : `Locked. ${mode.how}`}</p>`;
		const btn = Object.assign(document.createElement('button'), { type: 'button', className: 'btn', disabled: !open, textContent: active === name ? 'Revoke' : 'Authorise' });
		btn.onclick = () => triggerChaos(name);
		card.append(btn);
		return card;
	}));
}

restoreBtn = Object.assign(document.createElement('button'), { type: 'button', className: 'chip restore', textContent: 'Restore order', hidden: true });
restoreBtn.onclick = () => restore();
document.body.append(restoreBtn);
