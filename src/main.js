import './style.css';
import './css/layout.css';
import './css/components.css';

import './js/easter-eggs.js';
import { evaluateQuiz } from './js/quiz.js';
import { submitStory } from './js/submissions.js';
import { subscribeNewsletter } from './js/newsletter.js';

// ── Console art ───────────────────────────────────────────────
console.log(
  `%c
  ██████╗ ██████╗  ██████╗ ██████╗
  ██╔══██╗██╔══██╗██╔═══██╗██╔══██╗
  ██████╔╝██████╔╝██║   ██║██████╔╝
  ██╔═══╝ ██╔══██╗██║   ██║██╔═══╝
  ██║     ██║  ██║╚██████╔╝██║
  ╚═╝     ╚═╝  ╚═╝ ╚═════╝ ╚═╝  💩

  The Encyclopedia of Poop
  `,
  'color:#6b4a2f;font-family:monospace;font-size:11px;line-height:1.2'
);
console.log('%c👋 Oh hello, curious developer. Reading source code about poop? That\'s a very specific life choice.', 'color:#a87e5e;font-size:14px');
console.log('%c🤫 HINT: Try pressing Shift+S on the page. Or typing "poop". Or the Konami code. We have layers.', 'color:purple;font-size:13px');

// ── Poop of the Day ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
	const poopsOfTheDay = [
		'Bristol Type 1: Hard, separate lumps. A pointillist masterpiece, if you\'re into that kind of thing.',
		'Bristol Type 2: Sausage-shaped, but lumpy. The work of a sculptor with questionable taste.',
		'Bristol Type 3: Like a sausage but with cracks. Rustic pottery for the discerning connoisseur.',
		'Bristol Type 4: Smooth and soft, like a snake. Classical perfection for the boring type.',
		'Bristol Type 5: Soft blobs with clear-cut edges. The easy-going avant-garde. So uninspired.',
		'Bristol Type 6: Fluffy pieces with ragged edges. Abstract expressionism for amateurs.',
		'Bristol Type 7: Entirely liquid. The watercolour of digestion — or just a bad meal.',
	];
	const poopEl = document.getElementById('poop-of-the-day');
	if (poopEl) poopEl.textContent = poopsOfTheDay[Math.floor(Math.random() * poopsOfTheDay.length)];

	// ── Scroll reveal ──────────────────────────────────────────
	const revealObserver = new IntersectionObserver((entries) => {
		entries.forEach(entry => {
			if (entry.isIntersecting) {
				entry.target.classList.replace('reveal-hidden', 'reveal-visible');
				revealObserver.unobserve(entry.target);
			}
		});
	}, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

	document.querySelectorAll('article').forEach((el, i) => {
		el.classList.add('reveal-hidden');
		el.style.transitionDelay = `${(i % 3) * 60}ms`;
		revealObserver.observe(el);
	});

	// ── 3D tilt on article cards ───────────────────────────────
	document.querySelectorAll('article').forEach(card => {
		card.addEventListener('mousemove', e => {
			const r = card.getBoundingClientRect();
			const x = (e.clientX - r.left) / r.width  - 0.5;
			const y = (e.clientY - r.top)  / r.height - 0.5;
			card.style.transform = `translateY(-4px) rotateY(${x * 5}deg) rotateX(${-y * 4}deg)`;
			card.style.transition = 'transform 0.1s ease';
		});
		card.addEventListener('mouseleave', () => {
			card.style.transform = '';
			card.style.transition = 'transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s cubic-bezier(0.23,1,0.32,1)';
		});
	});

	// Attach form buttons
	document.querySelector('#poop-quiz button')?.addEventListener('click', evaluateQuiz);
	document.querySelector('#user-submissions button')?.addEventListener('click', submitStory);
	document.querySelector('#newsletter-form button')?.addEventListener('click', subscribeNewsletter);

	// Contact form troll
	document.querySelector('#contact-form button')?.addEventListener('click', () => {
		const msgs = [
			'📨 Message received! It will be reviewed by our team of rabid raccoons within 3-5 business decades.',
			'📬 Sent! We\'ve printed it, framed it, and lit it on fire for warmth.',
			'✅ Thanks for reaching out! (We have blocked your email address as a precaution.)',
		];
		window.showToast?.(msgs[Math.floor(Math.random() * msgs.length)], 6000);
	});

	// Random click troll (low probability)
	document.body.addEventListener('click', () => {
		if (Math.random() < 0.07) {
			const msgs = [
				'💩 Bold click. Very bold.',
				'You clicked. Nothing happened. Isn\'t that the whole internet?',
				`🏅 Click #${Math.floor(Math.random()*9999+1)} registered. No reward.`,
			];
			window.showToast?.(msgs[Math.floor(Math.random() * msgs.length)]);
		}
	});
});
