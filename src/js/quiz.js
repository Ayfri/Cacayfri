const QUIZ_ROASTS = {
  0: [
    '0/4 — You have never pooped in your life. Or you have, but you weren\'t paying attention. Disappointing.',
    '0/4 — Incredible. Even a golden retriever could have guessed one right.',
    '0/4 — Science weeps. The wombats weep. We all weep.',
  ],
  1: [
    '1/4 — One point. Your colon could do better. Actually, it does, every single day.',
    '1/4 — Barely alive in the rankings. The poop gods are unimpressed.',
  ],
  2: [
    '2/4 — Average. Like a Bristol Type 4. Unremarkable, but functional.',
    '2/4 — Mediocre. Exactly 50% turd knowledge. You are the participation trophy of poop.',
  ],
  3: [
    '3/4 — Close! One wrong answer. Were you distracted by your own bowels?',
    '3/4 — Almost magnificent. Only one turd slipped through.',
  ],
  4: [
    '4/4 — PERFECT SCORE 🏆 You are a POOP DEITY. Your colon is a temple. We bow before it.',
    '4/4 — FLAWLESS VICTORY 💩 The Bristol Stool Scale bows to you, champion.',
  ],
};

export function evaluateQuiz() {
  const quiz = document.getElementById('poop-quiz');
  if (!quiz) return;

  const btn = quiz.querySelector('button');
  btn.disabled = true;
  btn.textContent = '🔬 Analysing your answers…';

  setTimeout(() => {
    btn.textContent = '🧫 Cross-referencing with the Poop Database…';
  }, 600);

  setTimeout(() => {
    btn.textContent = '💩 Calibrating Turd Score™…';
  }, 1400);

  setTimeout(() => {
    const type      = quiz.querySelector('select').value;
    const grams     = parseInt(quiz.querySelector('input[type="text"]').value, 10);
    const waterPct  = parseInt(quiz.querySelectorAll('input[type="text"]')[1].value, 10);
    const animal    = quiz.querySelector('select:nth-of-type(2)').value;

    let score = 0;
    if (type === '4')       score++;
    if (grams === 128)      score++;
    if (waterPct === 98)    score++;
    if (animal === 'wombat') score++;

    const pool    = QUIZ_ROASTS[score];
    const message = pool[Math.floor(Math.random() * pool.length)];
    const stars   = '💩'.repeat(score) + '🫙'.repeat(4 - score);

    const result = document.createElement('div');
    result.style.cssText = `
      margin-top:1rem;padding:1rem;border-radius:8px;
      background:${score === 4 ? '#4caf5022' : score >= 2 ? '#a87e5e22' : '#c0392b22'};
      border:2px solid ${score === 4 ? '#4caf50' : score >= 2 ? '#a87e5e' : '#c0392b'};
      animation:poopShake 0.4s ease;
    `;
    result.innerHTML = `<div style="font-size:1.5rem;margin-bottom:0.4rem">${stars}</div><strong>${message}</strong>`;

    const prev = quiz.querySelector('.quiz-result');
    if (prev) prev.remove();
    result.classList.add('quiz-result');
    quiz.appendChild(result);

    if (score === 4) {
      void import('./easter-eggs.js').then(m => {
        m.showToast('🎊 PERFECT SCORE! The Poop Council grants you honorary membership.');
        window.emojiBurst?.(window.innerWidth / 2, window.innerHeight / 2);
      });
    }

    btn.disabled = false;
    btn.textContent = 'Submit Quiz';
  }, 2200);
}
window.evaluateQuiz = evaluateQuiz;
