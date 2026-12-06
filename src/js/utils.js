export const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** @template T @param {readonly T[]} items @returns {T} */
export const pick = (items) => items[Math.floor(Math.random() * items.length)];

export const rand = (min, max) => min + Math.random() * (max - min);

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Shows each `[label, ms]` step on the button in turn, then restores its original label. */
export async function runSteps(btn, steps) {
	const label = btn.textContent;
	btn.disabled = true;
	for (const [text, ms] of steps) {
		btn.textContent = text;
		await sleep(ms);
	}
	btn.disabled = false;
	btn.textContent = label;
}

export function toast(msg, duration = 3800) {
	const el = document.createElement('div');
	el.className = 'toast';
	el.textContent = msg;
	el.onclick = () => el.remove();
	document.getElementById('toasts').append(el);
	el.animate({ opacity: [1, 0] }, { delay: duration, duration: 500, fill: 'forwards' }).finished.then(() => el.remove());
}

/** Spawns a short-lived SVG sprite (a `<symbol>` id from index.html) that plays `keyframes` (positioned from the viewport's top-left) then removes itself. */
export function fx(symbol, size, keyframes, options) {
	if (reducedMotion) return;
	const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
	el.setAttribute('class', 'fx');
	el.setAttribute('width', size);
	el.setAttribute('height', size);
	el.innerHTML = `<use href="#${symbol}" width="100%" height="100%"/>`;
	document.body.append(el);
	el.animate(keyframes, { fill: 'both', ...options }).finished.then(() => el.remove());
}

/** Radial burst of sprites from a viewport point. */
export function burst(x, y, symbol = 'tiers', count = 22) {
	for (let i = 0; i < count; i++) {
		const angle = (i / count) * Math.PI * 2;
		const dist = rand(70, 200);
		fx(symbol, 30, [
			{ transform: `translate(${x}px, ${y}px) scale(1)`, opacity: 1 },
			{ transform: `translate(${x + Math.cos(angle) * dist}px, ${y + Math.sin(angle) * dist}px) scale(0.3) rotate(${rand(-200, 200)}deg)`, opacity: 0 },
		], { duration: 900, easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)' });
	}
}

/** Sprites falling from above the viewport with some wobble. */
export function rain(symbol, count, size = [22, 56]) {
	for (let i = 0; i < count; i++) {
		const x = rand(0, innerWidth);
		fx(symbol, rand(...size), [
			{ transform: `translate(${x}px, -80px) rotate(0deg)`, opacity: 1 },
			{ transform: `translate(${x + rand(-60, 60)}px, ${innerHeight + 80}px) rotate(${rand(-360, 360)}deg)`, opacity: 1 },
		], { delay: rand(0, 1800), duration: rand(1400, 2800), easing: 'cubic-bezier(0.4, 0, 0.9, 0.6)' });
	}
}

const scores = JSON.parse(localStorage.getItem('cacayfri-best') ?? '{}');

/** Stores a score if it beats the previous best (`lowerIsBetter` for times), returns true on a new record. */
export function saveBest(game, value, lowerIsBetter = false) {
	const old = scores[game];
	const better = old === undefined || (lowerIsBetter ? value < old : value > old);
	if (better) {
		scores[game] = value;
		localStorage.setItem('cacayfri-best', JSON.stringify(scores));
		renderBest();
	}
	return better;
}

const BEST_LABELS = { stool: (v) => `Best: ${v}/5`, urge: (v) => `Best: ${v} ms`, tower: (v) => `Best: ${v} floors` };
export function renderBest() {
	for (const el of document.querySelectorAll('[data-best]')) {
		const v = scores[el.dataset.best];
		el.textContent = v === undefined ? '' : BEST_LABELS[el.dataset.best](v);
	}
}

let audio;
/** Tiny synthesized "plop": a sine that drops in pitch. Only plays after a user gesture, so no autoplay issue. */
export function plop(from = 320, to = 70) {
	audio ??= new AudioContext();
	const osc = audio.createOscillator();
	const gain = audio.createGain();
	osc.frequency.setValueAtTime(from, audio.currentTime);
	osc.frequency.exponentialRampToValueAtTime(to, audio.currentTime + 0.16);
	gain.gain.setValueAtTime(0.25, audio.currentTime);
	gain.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.2);
	osc.connect(gain).connect(audio.destination);
	osc.start();
	osc.stop(audio.currentTime + 0.2);
}
