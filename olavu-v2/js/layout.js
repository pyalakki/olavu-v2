/* ═══════════════════════════════════════════════
   OLAVU — Nav & Footer HTML Templates
   Inject these into every page
   ═══════════════════════════════════════════════ */

const OLAVU_NAV = `
<nav class="nav" role="navigation" aria-label="Main navigation">
  <a href="../index.html" class="nav-brand" aria-label="Olavu home">
    <span class="wordmark">Olavu</span>
    <span class="script">ಒಲವು</span>
  </a>
  <ul class="nav-links" role="list">
    <li><a href="../pages/journey.html" data-page="journey.html">Journey</a></li>
    <li><a href="../pages/library.html" data-page="library.html">Library</a></li>
    <li><a href="../pages/resources.html" data-page="resources.html">Resources</a></li>
    <li><a href="../pages/village.html" data-page="village.html">Village</a></li>
    <li><a href="../pages/journey.html" class="nav-cta" aria-label="Begin your journey">Begin</a></li>
  </ul>
  <button class="nav-hamburger" id="nav-hamburger" aria-label="Toggle menu" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
</nav>
<div class="nav-drawer" id="nav-drawer" role="dialog" aria-label="Mobile navigation">
  <a href="../pages/journey.html" data-page="journey.html">Journey</a>
  <a href="../pages/library.html" data-page="library.html">Library</a>
  <a href="../pages/resources.html" data-page="resources.html">Resources</a>
  <a href="../pages/village.html" data-page="village.html">Village</a>
  <a href="../pages/journey.html" class="drawer-cta">Begin Your Journey</a>
</div>`;

const OLAVU_NAV_ROOT = `
<nav class="nav" role="navigation" aria-label="Main navigation">
  <a href="index.html" class="nav-brand" aria-label="Olavu home">
    <span class="wordmark">Olavu</span>
    <span class="script">ಒಲವು</span>
  </a>
  <ul class="nav-links" role="list">
    <li><a href="pages/journey.html" data-page="journey.html">Journey</a></li>
    <li><a href="pages/library.html" data-page="library.html">Library</a></li>
    <li><a href="pages/resources.html" data-page="resources.html">Resources</a></li>
    <li><a href="pages/village.html" data-page="village.html">Village</a></li>
    <li><a href="pages/journey.html" class="nav-cta">Begin</a></li>
  </ul>
  <button class="nav-hamburger" id="nav-hamburger" aria-label="Toggle menu" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
</nav>
<div class="nav-drawer" id="nav-drawer" role="dialog" aria-label="Mobile navigation">
  <a href="pages/journey.html" data-page="journey.html">Journey</a>
  <a href="pages/library.html" data-page="library.html">Library</a>
  <a href="pages/resources.html" data-page="resources.html">Resources</a>
  <a href="pages/village.html" data-page="village.html">Village</a>
  <a href="pages/journey.html" class="drawer-cta">Begin Your Journey</a>
</div>`;

const OLAVU_FOOTER = `
<footer class="footer" role="contentinfo">
  <p class="footer-brand">Olavu</p>
  <p class="footer-script">ಒಲವು — Love. Affection. Deep fondness.</p>
  <nav aria-label="Footer navigation">
    <ul class="footer-nav">
      <li><a href="../pages/journey.html">Journey</a></li>
      <li><a href="../pages/library.html">Library</a></li>
      <li><a href="../pages/resources.html">Resources</a></li>
      <li><a href="../pages/village.html">Village</a></li>
    </ul>
  </nav>
  <p>A companion app for the journey into parenthood.</p>
  <p>Physician-Founded · Family Medicine &amp; Preventive Medicine · Lactation &amp; Perinatal Care</p>
  <p class="footer-disclaimer">
    Olavu is a wellness and educational companion. It does not provide medical advice, make clinical
    recommendations, or assess clinical risk. Always consult your personal medical care team for any
    health concerns. If you are experiencing a mental health crisis, please contact the
    Postpartum Support International helpline at 1-800-944-4773 or the 988 Suicide &amp; Crisis Lifeline.
  </p>
</footer>`;

const OLAVU_FOOTER_ROOT = `
<footer class="footer" role="contentinfo">
  <p class="footer-brand">Olavu</p>
  <p class="footer-script">ಒಲವು — Love. Affection. Deep fondness.</p>
  <nav aria-label="Footer navigation">
    <ul class="footer-nav">
      <li><a href="pages/journey.html">Journey</a></li>
      <li><a href="pages/library.html">Library</a></li>
      <li><a href="pages/resources.html">Resources</a></li>
      <li><a href="pages/village.html">Village</a></li>
    </ul>
  </nav>
  <p>A companion app for the journey into parenthood.</p>
  <p>Physician-Founded · Family Medicine &amp; Preventive Medicine · Lactation &amp; Perinatal Care</p>
  <p class="footer-disclaimer">
    Olavu is a wellness and educational companion. It does not provide medical advice, make clinical
    recommendations, or assess clinical risk. Always consult your personal medical care team for any
    health concerns. If you are experiencing a mental health crisis, please contact the
    Postpartum Support International helpline at 1-800-944-4773 or the 988 Suicide &amp; Crisis Lifeline.
  </p>
</footer>`;

// Auto-inject based on which element exists
document.addEventListener('DOMContentLoaded', () => {
  const navRoot = document.getElementById('nav-root');
  const navSub  = document.getElementById('nav-sub');
  const ftRoot  = document.getElementById('footer-root');
  const ftSub   = document.getElementById('footer-sub');
  if (navRoot) navRoot.outerHTML = OLAVU_NAV_ROOT;
  if (navSub)  navSub.outerHTML  = OLAVU_NAV;
  if (ftRoot)  ftRoot.outerHTML  = OLAVU_FOOTER_ROOT;
  if (ftSub)   ftSub.outerHTML   = OLAVU_FOOTER;
});
