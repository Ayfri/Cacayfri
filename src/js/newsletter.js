const FAKE_NEWSLETTER_STEPS = [
  '📡 Beaming your email to our poop servers…',
  '🧫 Verifying you are not a wombat…',
  '💩 Adding you to 47 mailing lists you didn\'t ask for…',
  '🚽 Flushing out duplicates…',
  '✅ Subscription confirmed!',
];

export function subscribeNewsletter() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  const emailInput = form.querySelector('input[type="email"]');
  const email = emailInput.value.trim();
  if (!email) {
    window.showToast?.('⚠️ Please enter your email. The ferret needs an address.');
    emailInput.focus();
    return;
  }

  const btn = form.querySelector('button');
  btn.disabled = true;
  let step = 0;
  const interval = setInterval(() => {
    btn.textContent = FAKE_NEWSLETTER_STEPS[step];
    step++;
    if (step >= FAKE_NEWSLETTER_STEPS.length) {
      clearInterval(interval);
      setTimeout(() => {
        const msgs = [
          `🎉 Welcome, ${email}! Your first Poop Fact™ arrives at 3 AM. Sleep tight.`,
          `📬 Confirmed! Expect 1-847 emails per week. Unsubscribe? Lol, good luck.`,
          `💩 You're in! We've also signed you up for our podcast, newsletter-newsletter, and bi-weekly turd reports.`,
        ];
        window.showToast?.(msgs[Math.floor(Math.random() * msgs.length)], 7000);
        btn.textContent = 'Subscribe';
        btn.disabled = false;
        form.reset();
      }, 500);
    }
  }, 600);
}
window.subscribeNewsletter = subscribeNewsletter;
