// ============================================================
// EASTER EGGS — Cacayfri Ultra-Troll Edition
// ============================================================

// ── Toast helper ─────────────────────────────────────────────
export function showToast(msg, duration = 3500) {
  const toasts = document.querySelectorAll('.poop-toast');
  toasts.forEach((t, i) => { t.style.bottom = `${20 + (i + 1) * 64}px`; });
  const toast = document.createElement('div');
  toast.className = 'poop-toast';
  toast.textContent = msg;
  toast.style.cssText = `
    position:fixed;bottom:20px;right:20px;background:#6b4a2f;color:#fff;
    padding:0.75rem 1.25rem;border-radius:8px;z-index:100000;max-width:320px;
    box-shadow:0 4px 12px rgba(0,0,0,0.4);font-size:0.9rem;cursor:pointer;
    animation:poopSlideIn 0.35s ease-out;line-height:1.4;
  `;
  toast.onclick = () => toast.remove();
  document.body.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.5s';
    setTimeout(() => toast.remove(), 500);
  }, duration);
}
window.showToast = showToast;

// ── 1. Konami Code → Poop Rain ───────────────────────────────
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let konamiIdx = 0;
document.addEventListener('keydown', e => {
  if (e.key === KONAMI[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === KONAMI.length) {
      konamiIdx = 0;
      activatePoopRain();
    }
  } else {
    konamiIdx = 0;
  }
});

function activatePoopRain() {
  for (let i = 0; i < 90; i++) {
    const el = document.createElement('div');
    el.textContent = '💩';
    const size = 20 + Math.random() * 44;
    const delay = Math.random() * 2;
    const dur = 1.2 + Math.random() * 1.8;
    el.style.cssText = `
      position:fixed;top:-80px;left:${Math.random() * 100}vw;
      font-size:${size}px;z-index:99999;pointer-events:none;user-select:none;
      transition:top ${dur}s linear ${delay}s, opacity 0.3s linear ${delay + dur - 0.3}s;
    `;
    document.body.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.top = `110vh`;
      el.style.opacity = '0';
    }));
    setTimeout(() => el.remove(), (delay + dur + 0.5) * 1000);
  }
  const banner = document.createElement('div');
  banner.innerHTML = '💩 KONAMI POOP CODE ACTIVATED 💩<br><small>↑↑↓↓←→←→BA — respect.</small>';
  banner.style.cssText = `
    position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);
    background:#6b4a2f;color:#fff;font-size:1.8rem;padding:1.5rem 2.5rem;
    border-radius:16px;z-index:100000;text-align:center;pointer-events:none;
    box-shadow:0 8px 30px rgba(0,0,0,0.5);animation:poopShake 0.2s infinite;
  `;
  document.body.appendChild(banner);
  setTimeout(() => banner.remove(), 3200);
}

// ── 2. Type "poop" anywhere → emoji burst ───────────────────
let keyBuf = '';
document.addEventListener('keydown', e => {
  if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
  keyBuf = (keyBuf + e.key).toLowerCase().slice(-4);
  if (keyBuf === 'poop') emojiBurst(window.innerWidth / 2, window.innerHeight / 2);
});
function emojiBurst(cx, cy) {
  for (let i = 0; i < 22; i++) {
    const el = document.createElement('span');
    el.textContent = '💩';
    const angle = (i / 22) * Math.PI * 2;
    const dist = 70 + Math.random() * 130;
    el.style.cssText = `
      position:fixed;left:${cx}px;top:${cy}px;font-size:1.4rem;
      z-index:99999;pointer-events:none;transition:all 0.9s ease-out;
    `;
    document.body.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.left = `${cx + Math.cos(angle) * dist}px`;
      el.style.top  = `${cy + Math.sin(angle) * dist}px`;
      el.style.opacity = '0';
      el.style.fontSize = '0.4rem';
    }));
    setTimeout(() => el.remove(), 1000);
  }
  showToast('💩 You spelled it. You absolute poop wizard.');
}
window.emojiBurst = emojiBurst;

// ── 3. Custom troll right-click menu ────────────────────────
document.addEventListener('contextmenu', e => {
  e.preventDefault();
  document.getElementById('troll-ctx')?.remove();
  const menu = document.createElement('div');
  menu.id = 'troll-ctx';
  const items = [
    ['💩 Save Page As…',    () => showToast('Error 403: The Poop Council has denied your request.')],
    ['🔍 Inspect Poop',     () => showToast('Inspection complete. Result: 100% Grade-A organic crap.')],
    ['🖨️ Print your Poop',  () => window.print()],
    ['📧 Subscribe to Poop Facts', () => showToast('✅ Subscribed! Your first turd fact arrives Monday.')],
    ['🌈 Rainbow Mode',     () => document.body.classList.toggle('rainbow-mode')],
    ['🚽 Flush this menu',  () => menu.remove()],
  ];
  items.forEach(([label, action]) => {
    const item = document.createElement('div');
    item.className = 'ctx-item' + (label.startsWith('🚽') ? ' ctx-flush' : '');
    item.textContent = label;
    item.onclick = () => { action(); menu.remove(); };
    menu.appendChild(item);
  });
  menu.style.cssText = `
    position:fixed;left:${Math.min(e.clientX, window.innerWidth - 210)}px;
    top:${Math.min(e.clientY, window.innerHeight - 220)}px;
    background:#fff8f0;border:2px solid #a87e5e;border-radius:10px;
    z-index:100000;box-shadow:0 6px 20px rgba(0,0,0,0.3);min-width:210px;overflow:hidden;
  `;
  document.body.appendChild(menu);
  setTimeout(() => menu.remove(), 7000);
  const away = ev => { if (!menu.contains(ev.target)) { menu.remove(); document.removeEventListener('click', away); } };
  document.addEventListener('click', away);
});

// ── 4. Double-click on article → shake + poop burst ─────────
document.body.addEventListener('dblclick', e => {
  const art = e.target.closest('article');
  if (!art) return;
  art.style.animation = 'poopShake 0.4s ease';
  art.addEventListener('animationend', () => art.style.animation = '', { once: true });
  emojiBurst(e.clientX, e.clientY);
});

// ── 5. Idle detector (30 s) ──────────────────────────────────
const idleMsgs = [
  "Are you still there? Your poop isn't going to review itself.",
  "💩 Idle detected. Your scientific duty awaits.",
  "We notice you've been doing nothing. Impressive dedication.",
  "Your bowels move on. This site cannot wait forever.",
  "Fun fact: every second you idle, a wombat drops a cube. Think about it.",
];
let idleTimer;
function resetIdle() {
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    showToast(idleMsgs[Math.floor(Math.random() * idleMsgs.length)], 6000);
    resetIdle();
  }, 30000);
}
['mousemove','keydown','click','scroll','touchstart'].forEach(ev =>
  document.addEventListener(ev, resetIdle, { passive: true })
);
resetIdle();

// ── 6. Tab hidden → title troll ─────────────────────────────
const _origTitle = document.title;
const hiddenTitles = ['💩 Come back!','Your poop needs you!','We miss you… 😢','Don\'t abandon us!'];
document.addEventListener('visibilitychange', () => {
  document.title = document.hidden
    ? hiddenTitles[Math.floor(Math.random() * hiddenTitles.length)]
    : _origTitle;
});

// ── 7. Clipboard troll ───────────────────────────────────────
document.addEventListener('copy', e => {
  const sel = window.getSelection()?.toString() || '';
  if (!sel) return;
  e.clipboardData.setData('text/plain',
    sel + '\n\n[Lovingly copy-pasted from Cacayfri — The Encyclopedia of Poop 💩]');
  e.preventDefault();
  showToast('📋 Poop watermark added to your clipboard. You\'re welcome.');
});

// ── 8. Key shortcuts ─────────────────────────────────────────
const KEY_SHORTCUTS = {
  p: ['💩 P is for Poop. Obviously.', '💩 A worthy tribute to the letter P.', '💩 P pressed. The ancestors are pleased.'],
  f: ['🚽 Flushed! The smell lingers eternally.', '🚽 Flush confirmed. Record broken: 0 evidence.'],
  s: null, // handled below for Shift+S
};
document.addEventListener('keydown', e => {
  if (['INPUT','TEXTAREA','SELECT'].includes(document.activeElement.tagName)) return;
  if (e.shiftKey && e.key === 'S') { revealSecretSection(); return; }
  const msgs = KEY_SHORTCUTS[e.key.toLowerCase()];
  if (msgs) showToast(msgs[Math.floor(Math.random() * msgs.length)]);
});

// ── 9. Secret section reveal (Shift+S) ──────────────────────
function revealSecretSection() {
  const sec = document.getElementById('secret-section');
  if (!sec) return;
  const hidden = sec.style.display === 'none' || sec.getAttribute('data-hidden') === 'true';
  if (hidden) {
    sec.style.display = 'block';
    sec.setAttribute('data-hidden', 'false');
    sec.scrollIntoView({ behavior: 'smooth' });
    showToast('🤫 SHIFT+S unlocked the Secret Section. You are the chosen one.', 5000);
  } else {
    sec.style.display = 'none';
    sec.setAttribute('data-hidden', 'true');
    showToast('🔒 Secret section re-sealed. For now.');
  }
}
window.revealSecretSection = revealSecretSection;

// ── 10. Long-press blockquote → secret testimonial ──────────
const secretTestimonials = [
  '"I wrote my PhD thesis on poop. Cacayfri was my only source. I have tenure now." - Dr. A. Fecal, Oxford',
  '"I came for the memes. I stayed for the existential dread." - A Lost Soul, 3 AM',
  '"Was this site made by a 12-year-old? My 12-year-old says it\'s too mature." - A Concerned Parent',
  '"Cacayfri has 14 five-star reviews on TripAdvisor. We wrote all of them." - The Devs',
  '"My therapist uses this site as a coping mechanism. For herself." - Anonymous Patient',
];
let longPressTimer;
document.addEventListener('mousedown', e => {
  const bq = e.target.closest('blockquote');
  if (!bq) return;
  longPressTimer = setTimeout(() => {
    const s = secretTestimonials[Math.floor(Math.random() * secretTestimonials.length)];
    showToast('🔐 SECRET: ' + s, 7000);
  }, 800);
});
document.addEventListener('mouseup', () => clearTimeout(longPressTimer));
document.addEventListener('mouseleave', () => clearTimeout(longPressTimer));

// ── 11. Scroll to bottom → achievement ──────────────────────
let scrollAchieved = false;
window.addEventListener('scroll', () => {
  if (scrollAchieved) return;
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) {
    scrollAchieved = true;
    showToast('🏆 Achievement Unlocked: "Bottom of the Barrel". You scrolled to the very end. We are… moved. Genuinely.', 7000);
  }
}, { passive: true });

// ── 12. Sparse poop cursor trail ────────────────────────────
document.addEventListener('mousemove', e => {
  if (Math.random() > 0.97) {
    const el = document.createElement('span');
    el.textContent = '💩';
    el.style.cssText = `
      position:fixed;left:${e.clientX - 8}px;top:${e.clientY - 8}px;
      font-size:0.7rem;z-index:99990;pointer-events:none;
      transition:opacity 0.5s ease, top 0.5s ease;
    `;
    document.body.appendChild(el);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      el.style.opacity = '0';
      el.style.top = `${e.clientY - 28}px`;
    }));
    setTimeout(() => el.remove(), 600);
  }
});

// ── 13. Periodic console trolling ───────────────────────────
const consolePairs = [
  ["%c💩 Still inspecting? We're flattered.", 'color:#6b4a2f;font-size:16px;font-weight:bold'],
  ["%c🚨 WARNING: Your browser is now 42% poop by mass.", 'color:brown;font-size:14px'],
  ["%c🔬 ANALYSIS: Organic content detected. Composition: 100% crap.", 'color:green;font-size:14px'],
  [`%c👃 Stench index: ${Math.floor(Math.random() * 100)}/100 — borderline hazardous.`, 'color:purple;font-size:14px'],
  [`%c👀 This tab has been opened ${Math.floor(Math.random()*20+1)} times. We know. We have sensors.`, 'color:#333;font-size:14px'],
];
let cIdx = 0;
setInterval(() => {
  const [msg, style] = consolePairs[cIdx++ % consolePairs.length];
  console.log(msg, style);
}, 8000);

// ── 14. Emoji 💩 favicon ─────────────────────────────────────
function setFavicon(emoji) {
  const canvas = document.createElement('canvas');
  canvas.width = 32; canvas.height = 32;
  const ctx = canvas.getContext('2d');
  ctx.font = '28px serif';
  ctx.fillText(emoji, 2, 26);
  let link = document.querySelector("link[rel~='icon']");
  if (!link) { link = document.createElement('link'); link.rel = 'icon'; document.head.appendChild(link); }
  link.href = canvas.toDataURL();
}
setFavicon('💩');
document.addEventListener('visibilitychange', () => setFavicon(document.hidden ? '😢' : '💩'));

// ── 15. Fake "Live visitors" counter ────────────────────────
function animateVisitors() {
  const el = document.getElementById('live-visitors');
  if (!el) return;
  let count = Math.floor(Math.random() * 300 + 450);
  el.textContent = count.toLocaleString();
  setInterval(() => {
    count += Math.floor(Math.random() * 9) - 3;
    el.textContent = count.toLocaleString();
  }, 2500);
}
document.addEventListener('DOMContentLoaded', animateVisitors);

// ── 16. GDPR cookie banner ───────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem('poop-cookies-accepted')) return;
  const banner = document.createElement('div');
  banner.id = 'cookie-banner';
  banner.innerHTML = `
    <span>🍪 We use cookies, tracking pixels, proprietary poop sensors, and one (1) live ferret to improve your experience.
    By continuing, you agree to our <a href="#faqs" style="color:#ffd">Poop Policy</a>.</span>
    <div style="display:flex;gap:0.5rem;flex-shrink:0">
      <button id="cookie-accept" style="background:#4caf50;padding:0.4rem 0.9rem;border-radius:6px;white-space:nowrap">Yes, I consent 💩</button>
      <button id="cookie-decline" style="background:#c0392b;padding:0.4rem 0.9rem;border-radius:6px;white-space:nowrap">No</button>
    </div>
  `;
  banner.style.cssText = `
    position:fixed;bottom:0;left:0;right:0;background:#3d2c1d;color:#fff;
    padding:1rem 1.5rem;z-index:999999;display:flex;align-items:center;
    gap:1.5rem;flex-wrap:wrap;font-size:0.85rem;box-shadow:0 -4px 20px rgba(0,0,0,0.4);
  `;
  document.body.appendChild(banner);

  document.getElementById('cookie-accept').onclick = () => {
    sessionStorage.setItem('poop-cookies-accepted', '1');
    banner.remove();
    showToast('🍪 Cookies accepted. The ferret thanks you personally.');
  };
  document.getElementById('cookie-decline').onclick = () => {
    // It doesn't actually close — it just moves
    showToast('❌ Declining is not supported at this time. The ferret is disappointed.');
    banner.style.top = '0';
    banner.style.bottom = 'auto';
    setTimeout(() => { banner.style.top = 'auto'; banner.style.bottom = '0'; }, 3000);
  };
});
