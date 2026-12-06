import { renderRequisitions, triggerChaos } from './chaos.js';
import { burst, fx, pick, rain, rand, reducedMotion, toast } from './utils.js';

const typing = () => document.activeElement?.matches('input, textarea, select, canvas, [tabindex]');

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

function banner(html) {
	const el = Object.assign(document.createElement('div'), { className: 'banner', innerHTML: html });
	document.body.append(el);
	setTimeout(() => el.remove(), 3400);
}

/** Typed words. Matching is on the tail of what you typed outside any field. */
const WORDS = {
	poop: () => { burst(innerWidth / 2, innerHeight / 2); toast('The word has been entered into the record. A clerk has been named "Dave".'); },
	67: () => {
		burst(innerWidth / 2, innerHeight / 2, 'p-cube', 12);
		toast('Six, seven. The Institute does not know what this means. Somewhere, a student under sixteen is laughing and cannot explain why.', 6500);
	},
	flush: () => triggerChaos('flush'),
	demolition: () => triggerChaos('demolition'),
	gold: () => triggerChaos('baroque'),
	intern: () => triggerChaos('intern'),
	sydney: () => triggerChaos('australia'),
	wombat: () => { rain('p-cube', 40, [28, 40]); toast('Cubes delivered. The Institute does not know where from. Please sign for them.'); },
	bidet: () => {
		for (let i = 0; i < 40; i++) {
			const x = innerWidth / 2 + rand(-40, 40);
			fx('p-drop', rand(18, 30), [
				{ transform: `translate(${x}px, ${innerHeight}px)`, opacity: 1 },
				{ transform: `translate(${x + rand(-260, 260)}px, ${innerHeight * rand(0.2, 0.6)}px)`, opacity: 1, offset: 0.5 },
				{ transform: `translate(${x + rand(-340, 340)}px, ${innerHeight + 40}px)`, opacity: 0 },
			], { delay: rand(0, 600), duration: 1400, easing: 'ease-in-out' });
		}
		toast('A fountain has been commissioned in your honour. It is the same fountain as before.');
	},
	notary: () => toast('The notary in Lyon has been alerted. He sighs. He has had this sigh since 2011.', 6000),
	gary: () => toast('Today is Gary. It was decided by the council, 7 to 2. The 2 are on vacation.', 6000),
};

function toggleArchive() {
	const section = document.getElementById('secret-section');
	section.hidden = !section.hidden;
	if (section.hidden) {
		toast('The archive has been closed. It will now never have existed.');
		return;
	}
	section.classList.add('in');
	renderRequisitions();
	section.scrollIntoView({ behavior: 'smooth' });
	toast('Archive opened. A filing clerk has been awakened. They are not pleased.', 5000);
}

let konamiIdx = 0;
let typed = '';
document.addEventListener('keydown', (e) => {
	konamiIdx = e.key.toLowerCase() === KONAMI[konamiIdx].toLowerCase() ? konamiIdx + 1 : 0;
	if (konamiIdx === KONAMI.length) {
		konamiIdx = 0;
		rain('tiers', 90);
		banner('Code accepted.<small>A clerk has been notified. The clerk is, as always, Dave.</small>');
	}
	if (typing() || e.ctrlKey || e.metaKey) return;
	if (e.shiftKey && e.key === 'S') return toggleArchive();
	if (e.key.length !== 1) return;
	typed = (typed + e.key).toLowerCase().slice(-12);
	for (const [word, action] of Object.entries(WORDS)) if (typed.endsWith(word)) { typed = ''; action(); }
});

/** Right click opens an official menu instead of the browser's. */
document.addEventListener('contextmenu', (e) => {
	e.preventDefault();
	document.querySelector('.ctx')?.remove();
	const items = [
		['File a complaint against your mouse', () => toast('Complaint received. The mouse has been informed and is shaking.')],
		['Request a second opinion', () => toast('A second opinion has been requested from the first opinion, who is busy.')],
		['Declare this page a national monument', () => toast('Declared. The page is now protected, and may no longer be visited.')],
		['Apologise to your colon', () => toast('Your apology has been delivered. The colon is considering it.')],
		['Close this menu (it has no power)', () => {}],
	];
	const menu = Object.assign(document.createElement('div'), { className: 'ctx' });
	for (const [label, action] of items) {
		const btn = Object.assign(document.createElement('button'), { textContent: label, type: 'button' });
		btn.onclick = action;
		menu.append(btn);
	}
	menu.style.left = `${Math.min(e.clientX, innerWidth - 230)}px`;
	menu.style.top = `${Math.min(e.clientY, innerHeight - items.length * 36 - 20)}px`;
	document.body.append(menu);
	setTimeout(() => menu.remove(), 8000);
	document.addEventListener('click', () => menu.remove(), { once: true });
});

document.body.addEventListener('dblclick', (e) => {
	const section = e.target.closest('.plate');
	if (!section || e.target.closest('.game, button, summary')) return;
	section.animate({ transform: ['none', 'translateX(-6px) rotate(-0.4deg)', 'translateX(6px) rotate(0.4deg)', 'none'] }, 400);
	burst(e.clientX, e.clientY);
	toast(pick(['The section has been shaken. It remains unchanged.', 'You have double-clicked a section. It has been noted, then lost.']));
});

const IDLE = [
	'Your inactivity has been recorded on Form 27-B, copy 3 of 9.',
	'The Institute notices you are not reading. It does not blame you. It also blames you.',
	'A small committee has formed to discuss your silence. It is already over budget.',
	'You are still here. So is the Director. He is watching. He is, as ever, smug.',
];
let idleTimer;
function resetIdle() {
	clearTimeout(idleTimer);
	idleTimer = setTimeout(() => { toast(pick(IDLE), 6000); resetIdle(); }, 35000);
}
for (const type of ['pointermove', 'keydown', 'click', 'scroll']) document.addEventListener(type, resetIdle, { passive: true });
resetIdle();

const originalTitle = document.title;
const favicon = document.getElementById('favicon');
const faviconHref = favicon.href;
document.addEventListener('visibilitychange', () => {
	document.title = document.hidden ? pick(['Please return. The Institute is awkward without you.', 'You have left. The chair is still warm.', 'Cacayfri (nobody)']) : originalTitle;
	favicon.href = document.hidden ? '/favicon-away.svg' : faviconHref;
});

document.addEventListener('copy', (e) => {
	const selection = getSelection().toString();
	if (!selection) return;
	e.clipboardData.setData('text/plain', `${selection}\n\n[Reproduced under Article 12 of the Treaty of Cacayfri. The signatory of Article 12 has not been identified.]`);
	e.preventDefault();
	toast('Your clipboard has been annotated. This is permanent and legally binding in one (1) municipality.');
});

addEventListener('scroll', function onScroll() {
	if (scrollY + innerHeight < document.documentElement.scrollHeight - 5) return;
	removeEventListener('scroll', onScroll);
	toast('You have reached the bottom. The Institute has no further comment, but it was moved.', 7000);
}, { passive: true });

const CONSOLE_LINES = [
	['%cDeveloper tools detected. The Institute has opened a file on you.', 'font-size:15px;font-weight:bold;color:#6b4423'],
	['%cThe file is empty. It is labelled "Promising".', 'font-size:13px;color:#8a6a4a'],
	[`%cStench index: ${Math.floor(rand(0, 100))}/100. Borderline municipal.`, 'font-size:13px;color:#6b4423'],
];
CONSOLE_LINES.forEach((args, i) => setTimeout(() => console.log(...args), 1500 + i * 1500));

const visitors = document.getElementById('live-visitors');
let count = Math.floor(rand(450, 750));
const renderVisitors = () => { visitors.textContent = count.toLocaleString('en'); };
renderVisitors();
setInterval(() => { count += Math.floor(rand(-3, 6)); renderVisitors(); }, 2500);

/** A cookie banner whose "No" button flees, until it tires out after five attempts. */
if (!sessionStorage.getItem('cacayfri-consent')) {
	const banner = document.createElement('div');
	banner.className = 'cookies';
	banner.innerHTML = `<span>The Institute uses cookies, one tracking pixel, and a ferret. You consented to this in 2019, in your sleep. Please consent again, awake.</span>
		<div><button class="yes" type="button">I consent</button><button class="no" type="button">No</button></div>`;
	document.body.append(banner);
	const done = (msg) => { sessionStorage.setItem('cacayfri-consent', '1'); banner.remove(); toast(msg, 5000); };
	banner.querySelector('.yes').onclick = () => done('Consent recorded. The ferret thanks you in a way you cannot hear.');
	const no = banner.querySelector('.no');
	let dodges = 0;
	no.onpointerenter = () => {
		if (reducedMotion || dodges >= 5) return;
		dodges++;
		no.style.transform = `translate(${rand(-160, 120)}px, ${rand(-80, 40)}px)`;
	};
	no.onclick = () => done('Refusal recorded and filed under "Ambitious". The ferret is unmoved.');
}
