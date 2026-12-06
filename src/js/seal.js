import { triggerChaos } from './chaos.js';
import { plop, toast } from './utils.js';

const TAU = Math.PI * 2;
let sealCount = 0;

/** Closed polar curve r = base + amp * sin(freq * t + phase): stacked, they draw a guilloche rosette. */
function rosette(base, amp, freq, phase = 0) {
	let d = '';
	for (let i = 0; i <= 360; i++) {
		const t = (i / 360) * TAU;
		const r = base + amp * Math.sin(freq * t + phase);
		d += `${i ? 'L' : 'M'}${(r * Math.cos(t)).toFixed(2)},${(r * Math.sin(t)).toFixed(2)}`;
	}
	return `${d}Z`;
}

/** A laurel branch: leaves placed along an arc, alternating sides. */
function laurel(side) {
	const leaves = [];
	for (let i = 0; i < 9; i++) {
		const a = (105 + i * 17) * (Math.PI / 180);
		const r = 49;
		const x = side * r * Math.cos(a) * -1;
		const y = r * Math.sin(a);
		const rot = (a * 180) / Math.PI + (side > 0 ? 90 : 90) * 1 - 90 + (i % 2 ? 24 : -24);
		leaves.push(`<path d="M0 0C3-4.5 9-4.5 11 0C9 4.5 3 4.5 0 0Z" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${side > 0 ? 180 - rot : rot})" fill="url(#gold)" stroke="#7b5816" stroke-width=".5"/>`);
	}
	return leaves.join('');
}

function sealMarkup() {
	const id = `seal-path-${sealCount++}`;
	return `<svg viewBox="-100 -100 200 200" role="img" aria-label="Official seal of the Cacayfri Institute">
		<defs><path id="${id}" d="M-76,0a76,76 0 1,1 152,0a76,76 0 1,1 -152,0"/></defs>
		<circle r="99" fill="#1a120c"/>
		<path d="${rosette(96, 1.7, 56)}" fill="none" stroke="url(#gold)" stroke-width="1.6"/>
		<circle r="91" fill="none" stroke="url(#gold)" stroke-width=".9"/>
		<circle r="88" fill="none" stroke="url(#gold)" stroke-width=".5" opacity=".7"/>
		<text font-family="Fraunces, serif" font-weight="600" font-size="11.5" fill="url(#gold)" letter-spacing="1"><textPath href="#${id}" textLength="468" lengthAdjust="spacing">THE CACAYFRI INSTITUTE  •  EX FIMO SCIENTIA  •  MDCCXLIII  •  </textPath></text>
		<circle r="69" fill="none" stroke="url(#gold)" stroke-width=".9"/>
		<path d="${rosette(63, 2.4, 40)}" fill="none" stroke="url(#gold)" stroke-width=".55" opacity=".9"/>
		<path d="${rosette(63, 2.4, 40, Math.PI)}" fill="none" stroke="url(#gold)" stroke-width=".55" opacity=".9"/>
		<circle r="57" fill="#241912" stroke="url(#gold)" stroke-width=".8"/>
		<g>${laurel(1)}${laurel(-1)}</g>
		<use href="#director" x="-36" y="-40" width="72" height="72"/>
		<path d="M-22 41 H22" stroke="url(#gold)" stroke-width=".8"/>
		<text y="49" font-family="Fraunces, serif" font-size="6.4" font-weight="600" text-anchor="middle" letter-spacing="2" fill="url(#gold)">No. 1743</text>
	</svg>`;
}

/** Fills every `.seal`. Clicking the seal stamps it; the seventh click is not recommended. */
export function initSeals() {
	for (const seal of document.querySelectorAll('.seal')) {
		seal.innerHTML = sealMarkup();
		seal.tabIndex = 0;
		seal.setAttribute('role', 'button');
		seal.setAttribute('aria-label', 'Official seal. Press at your own risk.');
		let clicks = 0;
		const press = () => {
			seal.animate({ transform: ['rotate(-12deg) scale(1)', 'rotate(-12deg) scale(.86)', 'rotate(-12deg) scale(1)'] }, 260);
			plop(180, 50);
			clicks++;
			if (clicks === 3) toast('The seal has been stamped. It was heavy. It was stamped on nothing.');
			if (clicks === 6) toast('The seal asks you, calmly, to stop. It has a lot of paperwork.');
			if (clicks === 7) { clicks = 0; triggerChaos('flush'); }
		};
		seal.onclick = press;
		seal.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); press(); } };
	}
}
