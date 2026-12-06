import { burst, plop, toast } from './utils.js';

const REACTIONS = {
	1: 'The Director acknowledges you.',
	4: 'The Director would like you to stop. He has said nothing, but it was loud.',
	7: 'The Director has filed a complaint against your finger.',
	12: 'Each poke has been logged. The log is also the Director.',
	20: 'The Director is now emotionally available. This was not requested.',
	35: 'You have poked the Director more than the Institute has been founded. Congratulations.',
};

/** The Director's pupils follow the cursor; a click squishes him, plops, and eventually triggers HR. */
export function initMascot() {
	const svg = document.getElementById('mascot');
	const pupils = svg.querySelectorAll('.pupil');
	let pokes = 0;

	addEventListener('pointermove', (e) => {
		const r = svg.getBoundingClientRect();
		const dx = e.clientX - (r.left + r.width / 2);
		const dy = e.clientY - (r.top + r.height * 0.75);
		const d = Math.hypot(dx, dy) || 1;
		const k = Math.min(5, d / 40) / d;
		for (const p of pupils) p.style.transform = `translate(${dx * k}px, ${dy * k}px)`;
	}, { passive: true });

	svg.addEventListener('animationend', (e) => { if (e.animationName === 'squish') svg.classList.remove('squished'); });

	svg.addEventListener('click', (e) => {
		pokes++;
		svg.classList.remove('squished');
		void svg.getBoundingClientRect();
		svg.classList.add('squished');
		plop(260 + Math.random() * 120);
		if (REACTIONS[pokes]) toast(REACTIONS[pokes], 5000);
		if (pokes % 10 === 0) burst(e.clientX, e.clientY);
	});
}
