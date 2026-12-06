/** The seven items of the "collection" (a Bristol scale in disguise): museum label, a cryptic quiz hint, and an illustrated glyph. */

const STROKE = 'stroke="#2a1407" stroke-opacity=".45" stroke-width="1"';
const GROUND = 63;

/** Soft contact shadow under an item. */
const shadow = (cx, rx, ry = 3) => `<ellipse cx="${cx}" cy="${GROUND}" rx="${rx}" ry="${ry}" fill="#140a03" opacity=".45" filter="url(#soft)"/>`;

/** A lit sphere resting on the ground, with a soft and a crisp highlight. */
const sphere = (cx, r) => {
	const cy = GROUND - r;
	const hx = cx - r * 0.34;
	const hy = cy - r * 0.42;
	return `${shadow(cx, r * 1.15, r * 0.28)}
		<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 0.94}" fill="url(#sphere)" ${STROKE}/>
		<ellipse cx="${hx}" cy="${hy}" rx="${r * 0.38}" ry="${r * 0.2}" transform="rotate(-32 ${hx} ${hy})" fill="url(#shine)"/>
		<circle cx="${cx - r * 0.44}" cy="${cy - r * 0.48}" r="${Math.max(0.7, r * 0.09)}" fill="#fff" opacity=".85"/>`;
};

const blob = (cx, rx, ry) => {
	const cy = GROUND - ry;
	return `${shadow(cx, rx * 1.05, ry * 0.25)}
		<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#sphere)" ${STROKE}/>
		<ellipse cx="${cx - rx * 0.32}" cy="${cy - ry * 0.45}" rx="${rx * 0.34}" ry="${ry * 0.2}" transform="rotate(-18 ${cx - rx * 0.32} ${cy - ry * 0.45})" fill="url(#shine)"/>
		<circle cx="${cx - rx * 0.4}" cy="${cy - ry * 0.5}" r="1" fill="#fff" opacity=".8"/>`;
};

/** A small glossy drop in mid-air. */
const drop = (cx, cy, r) => `<ellipse cx="${cx}" cy="${cy}" rx="${r}" ry="${r * 1.1}" fill="url(#sphere)" ${STROKE}/><circle cx="${cx - r * 0.35}" cy="${cy - r * 0.4}" r="${r * 0.28}" fill="#fff" opacity=".8"/>`;

export const BRISTOL = [
	{
		short: 'Nuts',
		name: 'Separate hard lumps',
		title: 'Item 1: Several Small Disappointments',
		text: "Acquired in 1961 from a man who \"didn't need them\". Condition: firm. The Institute describes the mood as \"restrained\".",
		hint: 'A bowl of walnuts that nobody ordered.',
		glyph: [[22, 7], [40, 9.5], [61, 8], [80, 10.5], [100, 7.5]].map(([x, r]) => sphere(x, r)).join(''),
	},
	{
		short: 'Lumpy log',
		name: 'Lumpy sausage',
		title: 'Item 2: The Sausage That Had a Childhood',
		text: 'Attributed to "a person of some effort". On loan from a dispute between two neighbours. Do not stand too close.',
		hint: 'A sausage that had a rough childhood.',
		glyph: `${shadow(60, 52)}
			<rect x="12" y="36" width="96" height="24" rx="12" fill="url(#tube)" ${STROKE}/>
			${[[26, 38, 6.5], [44, 36.5, 7.5], [64, 37, 7], [84, 36, 7.5], [98, 39, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#sphere)" ${STROKE}/>`).join('')}
			${[[34, 56, 6], [58, 57, 5.5], [80, 56, 6], [98, 53, 5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#sphere)" ${STROKE}/>`).join('')}
			<path d="M22 41c14-4 34-5 52-3" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="2.4" stroke-linecap="round"/>
			<circle cx="31" cy="36" r="1.1" fill="#fff" opacity=".8"/>`,
	},
	{
		short: 'Cracked log',
		name: 'Cracked sausage',
		title: 'Item 3: Study in Dry Earth',
		text: 'Painted over twice by the Institute, which regrets nothing. Experts disagree on whether it is a drought or a statement.',
		hint: 'Dry desert ground, but make it sausage.',
		glyph: `${shadow(60, 52)}
			<path d="M26 34H96A7 14 0 0 1 96 62H26A14 14 0 0 1 26 34Z" fill="url(#tube)" ${STROKE}/>
			<ellipse cx="96" cy="48" rx="7" ry="14" fill="#6a4122" ${STROKE}/>
			<ellipse cx="96" cy="48" rx="4.2" ry="8.6" fill="none" stroke="#2a1407" stroke-opacity=".4" stroke-width=".8"/>
			<ellipse cx="96" cy="48" rx="1.8" ry="4" fill="none" stroke="#2a1407" stroke-opacity=".4" stroke-width=".8"/>
			${['M36 35l4 8-3 7 5 9', 'M58 35l-3 9 5 7-2 8', 'M77 35l4 8-2 8 3 9'].map((d) => `<path d="${d}" fill="none" stroke="#2a1407" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" transform="translate(1.2 .4)" fill="none" stroke="#d6a878" stroke-opacity=".55" stroke-width=".7" stroke-linecap="round" stroke-linejoin="round"/>`).join('')}
			<path d="M24 38H90" stroke="#fff" stroke-opacity=".25" stroke-width="2.4" stroke-linecap="round"/>
			<circle cx="40" cy="55" r=".9" fill="#2a1407" opacity=".5"/><circle cx="66" cy="52" r=".8" fill="#2a1407" opacity=".5"/><circle cx="48" cy="45" r=".7" fill="#2a1407" opacity=".5"/>`,
	},
	{
		short: 'Smooth snake',
		name: 'Smooth snake',
		title: 'Item 4: The Reference',
		text: 'The only item the Institute is fully comfortable with. Smooth, calm, ideal. Visitors say it "should have called".',
		hint: 'The one your doctor wishes everyone had.',
		glyph: `${shadow(56, 46)}
			<g fill="none" stroke-linecap="round" stroke-linejoin="round">
				<path d="M16 54C30 62 38 40 56 46S84 62 96 42C102 34 104 28 100 22" stroke="#2f1a0a" stroke-width="18"/>
				<path d="M16 54C30 62 38 40 56 46S84 62 96 42C102 34 104 28 100 22" stroke="#5e3b1d" stroke-width="15"/>
				<path d="M16 54C30 62 38 40 56 46S84 62 96 42C102 34 104 28 100 22" stroke="#85552e" stroke-width="11" transform="translate(0 -.8)"/>
				<path d="M16 54C30 62 38 40 56 46S84 62 96 42C102 34 104 28 100 22" stroke="#a9764a" stroke-width="6" transform="translate(-.4 -2.6)"/>
				<path d="M16 54C30 62 38 40 56 46S84 62 96 42" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" transform="translate(-1 -4.4)"/>
			</g>`,
	},
	{
		short: 'Soft blobs',
		name: 'Soft blobs',
		title: 'Item 5: Three Friends, No Plans',
		text: 'A trio of calm, well-defined shapes. Believed to have met at a conference. Two are now in a relationship.',
		hint: 'Three clean blobs, no regrets, no arguments.',
		glyph: [[28, 13, 10], [60, 15, 12], [92, 12, 9.5]].map(([x, rx, ry]) => blob(x, rx, ry)).join(''),
	},
	{
		short: 'Mushy mess',
		name: 'Mushy, ragged',
		title: 'Item 6: Weather, Briefly',
		text: 'Technically a cloud. Registered as a cloud for tax reasons. Visitors are asked to avoid eye contact with it.',
		hint: 'A cloud that has made a terrible decision.',
		glyph: `${shadow(58, 50)}
			<path d="M12 60c-3-6 2-10 6-10-1-6 6-9 10-6 2-6 12-8 16-2 4-6 14-6 17 0 5-4 14-2 15 5 6-1 11 3 9 8 4 2 5 7 1 9-1 3-6 4-9 2-3 4-9 3-12 0-4 3-10 2-12-1-5 3-11 2-13-2-4 2-9 0-11-3-4 1-8-1-9-5Z" fill="url(#tube)" ${STROKE}/>
			${[[22, 54, 6], [36, 46, 7.5], [54, 42, 8.5], [72, 45, 8], [88, 50, 7], [100, 56, 5], [46, 56, 6.5], [66, 57, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#sphere)" ${STROKE}/><circle cx="${x - r * 0.35}" cy="${y - r * 0.4}" r="${r * 0.2}" fill="#fff" opacity=".7"/>`).join('')}
			${drop(12, 34, 2.2)}${drop(106, 32, 2)}${drop(80, 24, 1.6)}${drop(30, 26, 1.8)}`,
	},
	{
		short: 'Liquid',
		name: 'Liquid',
		title: 'Item 7: The Lake That Left',
		text: 'No fixed shape, no fixed address. The Institute keeps it on a mop, as a mark of respect, and a mop.',
		hint: 'Do not stand up too fast. Do not trust a sneeze.',
		glyph: `<path d="M10 54C10 47 30 43 60 43S110 47 110 54C110 60 90 63 60 63S10 60 10 54Z" fill="url(#tube)" ${STROKE}/>
			<ellipse cx="60" cy="52" rx="40" ry="5.5" fill="#85552e" opacity=".7"/>
			<path d="M28 50q8-3 16 0t16 0t16 0t14 -1" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="1.4" stroke-linecap="round"/>
			<ellipse cx="38" cy="57" rx="9" ry="1.9" fill="none" stroke="#d6a878" stroke-opacity=".5" stroke-width=".8"/>
			<ellipse cx="38" cy="57" rx="4.5" ry="1" fill="none" stroke="#d6a878" stroke-opacity=".5" stroke-width=".8"/>
			<ellipse cx="86" cy="50" rx="6" ry="1.4" fill="none" stroke="#d6a878" stroke-opacity=".45" stroke-width=".8"/>
			<path d="M60 14c4 7 6 10 6 14a6 6 0 0 1-12 0c0-4 2-7 6-14Z" fill="url(#sphere)" ${STROKE}/>
			<path d="M57.5 24c-.6 2-.2 3.6 1 4.6" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="1.2" stroke-linecap="round"/>
			${drop(84, 32, 2.6)}${drop(36, 36, 2.2)}${drop(100, 42, 1.6)}`,
	},
];
