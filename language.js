const selector = document.querySelector('.nw-af-lang');
const lang = document.documentElement.lang;
selector.value = lang;
const paired = {
  'krise-oder-kosmos.html': 'crisis-or-cosmos.html',
  'zwischen-utopie-und-kontrollstaat.html': 'between-utopia-and-control-state.html'
};
// Seiten ohne EN-Pendant (DE-only-Artikel + Frontier-AI-Hub, s. search-index badge "DE ONLY")
const deOnly = [
  'benchmarks-ki-lesen.html',
  'ki-agenten-alignment.html',
  'space-mars-mond-infrastruktur.html',
  'arcfield-stand-dezember-2026.html',
  'wenn-benchmarks-verfallen.html',
  'eu-ai-act-living-timeline.html'
];
const scriptBase = document.currentScript ? document.currentScript.src : location.href;
const file = location.pathname.split('/').pop();
const isDeOnly = deOnly.includes(file) || location.pathname.includes('/frontier-ai/');
const counterpart = paired[file] || Object.keys(paired).find(key => paired[key] === file);
function showDeOnlyNotice() {
  selector.value = lang;
  if (document.getElementById('language-notice')) return;
  const notice = document.createElement('div');
  notice.id = 'language-notice';
  notice.setAttribute('role', 'status');
  notice.textContent = lang === 'en'
    ? 'This article is available in German only.'
    : 'Dieser Beitrag ist nur auf Deutsch verfügbar.';
  notice.style.margin = '0 auto';
  notice.style.maxWidth = '68ch';
  notice.style.padding = '0.75rem 1rem';
  notice.style.textAlign = 'center';
  notice.style.fontSize = '0.9rem';
  const strip = document.querySelector('.nw-af-strip');
  if (strip && strip.nextSibling) strip.parentNode.insertBefore(notice, strip.nextSibling);
  else if (strip) strip.parentNode.appendChild(notice);
  else document.body.prepend(notice);
}
function changeLanguage(next) {
  if (next !== lang && !counterpart && lang === 'de' && next === 'en' && isDeOnly) {
    showDeOnlyNotice();
    return;
  }
  if (next !== lang && !counterpart && lang === 'en' && next === 'de' && isDeOnly) {
    showDeOnlyNotice();
    return;
  }
  // Home relativ zum Script (Repo-Root) statt Root-Pfad — funktioniert unter /horizons/ wie lokal
  const home = new URL(next === 'en' ? 'index-en.html' : 'index.html', scriptBase).href;
  location.assign(counterpart || home);
}
selector.onchange = () => changeLanguage(selector.value);
const requested = new URLSearchParams(location.search).get('lang');
const isHome = (file === '' || file === 'index.html' || file === 'index-en.html') && !location.pathname.includes('/frontier-ai/');
if (['en','de'].includes(requested) && requested !== lang && !file.includes('-timeline') &&
    isHome) changeLanguage(requested);
