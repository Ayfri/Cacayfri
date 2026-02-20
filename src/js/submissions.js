const SUBMISSION_RESPONSES = [
  '✅ Story received! Our editorial board of 3 raccoons will review it by 2049.',
  '✅ Submitted! We\'ve printed it, framed it, and hung it in our CEO\'s bathroom.',
  '✅ Wow. We read it. We\'re changed. The raccoons are also changed. Thank you.',
  '✅ Your tale has been logged in the Cacayfri Hall of Poop. An honour you didn\'t request.',
  '✅ Story queued! Position in review queue: #4,821. Estimated read time: never.',
];

export function submitStory() {
  const form = document.getElementById('user-submissions');
  if (!form) return;
  const textarea = form.querySelector('textarea');
  const story = textarea.value.trim();
  if (!story) {
    window.showToast?.('⚠️ You can\'t submit an empty story. We have standards. Low ones, but still.');
    textarea.focus();
    return;
  }

  const btn = form.querySelector('button');
  btn.disabled = true;
  btn.textContent = '📤 Transmitting to the Poop Archives…';

  setTimeout(() => { btn.textContent = '🔍 Screening for excessive detail…'; }, 700);
  setTimeout(() => { btn.textContent = '🏆 Assigning Turd Rating™…'; }, 1500);

  setTimeout(() => {
    const resp = SUBMISSION_RESPONSES[Math.floor(Math.random() * SUBMISSION_RESPONSES.length)];
    const words = story.trim().split(/\s+/).length;
    window.showToast?.(`${resp} (Word count: ${words}. ${words > 100 ? 'That\'s… a lot.' : words < 10 ? 'That\'s it?' : 'Solid length.'})`, 7000);
    btn.disabled = false;
    btn.textContent = 'Submit';
    form.reset();
  }, 2400);
}
window.submitStory = submitStory;
