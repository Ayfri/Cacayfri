import './style.css';
import './js/easter-eggs.js';
import { BRISTOL } from './js/bristol.js';
import { initGames } from './js/games.js';
import { initMascot } from './js/mascot.js';
import { initSeals } from './js/seal.js';
import { pick, renderBest, runSteps, toast } from './js/utils.js';

document.documentElement.classList.add('js');
document.getElementById('year').textContent = new Date().getFullYear();

/** Collection: a pedestal showing one item, plus a list to swap it. */
const list = document.getElementById('collection');
const glyph = document.getElementById('exhibit-item');
const [label, title, text] = ['exhibit-caption', 'exhibit-title', 'exhibit-text'].map((id) => document.getElementById(id));

function display(index) {
	const item = BRISTOL[index];
	glyph.innerHTML = item.glyph;
	label.textContent = `On the pedestal: ${item.name}`;
	title.textContent = item.title;
	text.textContent = item.text;
	list.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-current', String(i === index)));
}
for (const [i, item] of BRISTOL.entries()) {
	const li = document.createElement('li');
	li.innerHTML = `<button type="button"><span class="num">${i + 1}</span><svg viewBox="0 0 120 80" aria-hidden="true"><rect y="63" width="120" height="17" fill="url(#plinth)"/>${item.glyph}</svg><span>${item.short}</span></button>`;
	li.firstChild.onclick = () => display(i);
	list.append(li);
}
display(Math.floor(Math.random() * BRISTOL.length));

/** Theme: follows the OS until the visitor picks one. */
const themeBtn = document.getElementById('theme-btn');
const setTheme = (night) => {
	document.documentElement.dataset.theme = night ? 'night' : 'day';
	themeBtn.setAttribute('aria-pressed', String(night));
	themeBtn.textContent = night ? 'Day soil' : 'Night soil';
};
setTheme((localStorage.getItem('cacayfri-theme') ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'night' : 'day')) === 'night');
themeBtn.onclick = () => {
	const night = document.documentElement.dataset.theme !== 'night';
	localStorage.setItem('cacayfri-theme', night ? 'night' : 'day');
	setTheme(night);
};

/** Boutique: every purchase is acknowledged and none ever completes. */
const cartCount = document.getElementById('cart-count');
document.querySelector('.shop').addEventListener('click', (e) => {
	const item = e.target.closest('.buy')?.closest('li');
	if (!item) return;
	cartCount.textContent = Number(cartCount.textContent) + 1;
	toast(item.dataset.toast);
});
document.getElementById('cart-btn').onclick = () => {
	const n = Number(cartCount.textContent);
	toast(n ? `Basket: ${n} item${n > 1 ? 's' : ''}. Checkout is "ongoing". It has been ongoing since 1743.` : 'The basket is empty. It is a beautiful, empty basket, and the Institute is proud of it.');
};

/** Correspondence: one form, three subjects, one raccoon. */
const REPLIES = {
	story: [
		'Story received. The raccoon has read it, understood it, and requested a day off.',
		'Deposited. It will be read aloud at the next General Assembly, to a colon.',
	],
	newsletter: [
		'Enrolled. Your first bulletin arrives at 3 AM, in the form of a feeling.',
		'Enrolled. Frequency: unpredictable. Content: unclear. Unsubscribing: a matter of interpretation.',
	],
	complaint: [
		'Complaint filed. It has been forwarded to the department that handles complaints about the department.',
		'Complaint received and respected. A reply will follow, in a manner of speaking.',
	],
};
const form = document.getElementById('contact-form');
form.addEventListener('submit', async (e) => {
	e.preventDefault();
	const { subject, email, message } = Object.fromEntries(new FormData(form));
	if (subject === 'newsletter' ? !email.trim() : !message.trim()) {
		toast(subject === 'newsletter' ? 'An email is required. The ferret needs somewhere to send nothing.' : 'The raccoon cannot process an empty message. It has tried.');
		return;
	}
	await runSteps(form.querySelector('button'), [
		['Stamping...', 700],
		['Consulting the notary in Lyon...', 900],
		['Waking the raccoon...', 800],
	]);
	toast(pick(REPLIES[subject]), 7000);
	form.reset();
});

/** Sections fade in on scroll. */
const reveal = new IntersectionObserver((entries) => {
	for (const entry of entries) {
		if (!entry.isIntersecting) continue;
		entry.target.classList.add('in');
		reveal.unobserve(entry.target);
	}
}, { threshold: 0.06, rootMargin: '0px 0px -40px 0px' });
document.querySelectorAll('.hero, .plate:not([hidden])').forEach((s) => reveal.observe(s));

initMascot();
initSeals();
initGames();
renderBest();
