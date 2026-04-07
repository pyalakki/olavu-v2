/* ═══════════════════════════════════════════════
   OLAVU — Shared JavaScript Utilities
   ═══════════════════════════════════════════════ */

// ── Mobile Navigation ──
function initNav() {
  const hamburger = document.getElementById('nav-hamburger');
  const drawer = document.getElementById('nav-drawer');
  if (!hamburger || !drawer) return;

  hamburger.addEventListener('click', () => {
    const open = drawer.classList.toggle('open');
    hamburger.classList.toggle('open', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  // Close drawer on link click
  drawer.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      drawer.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // Close on outside click
  document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !hamburger.contains(e.target)) {
      drawer.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  // Mark active page
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-page]').forEach(el => {
    if (el.dataset.page === path) el.classList.add('active');
  });
}

// ── Toast Notifications ──
function showToast(msg, duration = 2800) {
  let toast = document.getElementById('toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove('show'), duration);
}

// ── Email Modal ──
let _currentReflectionTextarea = null;

function openEmailModal(btn) {
  const body = btn.closest('.milestone-body') || btn.closest('.reflection-block');
  _currentReflectionTextarea = body ? body.querySelector('.reflection-area') : null;
  const modal = document.getElementById('email-modal');
  if (modal) {
    modal.classList.add('open');
    const input = document.getElementById('modal-email');
    if (input) setTimeout(() => input.focus(), 50);
  }
}

function closeEmailModal() {
  const modal = document.getElementById('email-modal');
  if (modal) modal.classList.remove('open');
  _currentReflectionTextarea = null;
}

function sendReflectionEmail() {
  const emailInput = document.getElementById('modal-email');
  const email = emailInput ? emailInput.value.trim() : '';
  if (!email || !email.includes('@')) {
    showToast('Please enter a valid email address.');
    return;
  }
  const text = _currentReflectionTextarea ? _currentReflectionTextarea.value.trim() : '';
  if (!text) {
    showToast('Nothing written yet — add your reflection first.');
    closeEmailModal();
    return;
  }
  const subject = encodeURIComponent('My Olavu Reflection');
  const body = encodeURIComponent(text);
  window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  closeEmailModal();
  showToast('✓ Opening your email client…');
}

// ── Village Email Modal ──
function openVillageEmailModal() {
  const text = document.getElementById('letter-body');
  if (!text || !text.value.trim()) {
    showToast('Write your letter first.');
    return;
  }
  const modal = document.getElementById('village-email-modal');
  if (modal) {
    modal.classList.add('open');
    const input = document.getElementById('village-modal-email');
    if (input) setTimeout(() => input.focus(), 50);
  }
}

function closeVillageEmailModal() {
  const modal = document.getElementById('village-email-modal');
  if (modal) modal.classList.remove('open');
}

function sendVillageLetter() {
  const to = document.getElementById('village-modal-email');
  const cc = document.getElementById('village-modal-cc');
  const textEl = document.getElementById('letter-body');
  const recipientEl = document.getElementById('letter-to');

  if (!to || !to.value.trim() || !to.value.includes('@')) {
    showToast('Please enter a valid recipient email.');
    return;
  }
  const text = textEl ? textEl.value.trim() : '';
  const recipient = recipientEl ? recipientEl.value : '';
  const subject = encodeURIComponent('A letter — from Olavu' + (recipient ? ` — ${recipient}` : ''));
  const body = encodeURIComponent(text);
  const ccParam = (cc && cc.value.trim()) ? `&cc=${encodeURIComponent(cc.value.trim())}` : '';
  window.location.href = `mailto:${encodeURIComponent(to.value.trim())}?subject=${subject}${ccParam}&body=${body}`;
  closeVillageEmailModal();
  showToast('✓ Opening your email client…');
}

// ── Save letter as download ──
function saveVillageLetter() {
  const text = document.getElementById('letter-body');
  if (!text || !text.value.trim()) { showToast('Nothing to save yet.'); return; }
  const blob = new Blob([text.value.trim()], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'olavu-letter.txt';
  a.click();
  URL.revokeObjectURL(a.href);
  showToast('Letter downloaded.');
}

// ── Word count ──
function updateWordCount(textareaId, countId) {
  const ta = document.getElementById(textareaId);
  const ct = document.getElementById(countId);
  if (!ta || !ct) return;
  ta.addEventListener('input', () => {
    const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
    ct.textContent = words + (words === 1 ? ' word' : ' words');
  });
}

// ── Modal close on overlay click ──
function bindModalOverlayClose(modalId, closeFn) {
  const el = document.getElementById(modalId);
  if (el) el.addEventListener('click', e => { if (e.target === el) closeFn(); });
}

// ── Enter to submit modal ──
function bindEnterSubmit(inputId, submitFn) {
  const el = document.getElementById(inputId);
  if (el) el.addEventListener('keydown', e => { if (e.key === 'Enter') submitFn(); });
}

// ── Insert prompt chip ──
function insertPrompt(text) {
  const ta = document.getElementById('letter-body');
  if (!ta) return;
  ta.value = ta.value ? ta.value + '\n\n' + text : text;
  ta.focus();
  ta.dispatchEvent(new Event('input'));
}

// ── Init on DOMContentLoaded ──
document.addEventListener('DOMContentLoaded', () => {
  initNav();
  bindModalOverlayClose('email-modal', closeEmailModal);
  bindModalOverlayClose('village-email-modal', closeVillageEmailModal);
  bindEnterSubmit('modal-email', sendReflectionEmail);
  bindEnterSubmit('village-modal-email', sendVillageLetter);
  updateWordCount('letter-body', 'char-count');
});
