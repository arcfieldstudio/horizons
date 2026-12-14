const selector = document.querySelector('.nw-af-lang');
const lang = document.documentElement.lang;
selector.value = lang;
const paired = {
  'krise-oder-kosmos.html': 'crisis-or-cosmos.html',
  'zwischen-utopie-und-kontrollstaat.html': 'between-utopia-and-control-state.html'
};
const file = location.pathname.split('/').pop();
const counterpart = paired[file] || Object.keys(paired).find(key => paired[key] === file);
function changeLanguage(next) {
  const home = next === 'en' ? '/index-en.html' : '/';
  location.assign(counterpart || home);
}
selector.onchange = () => changeLanguage(selector.value);
const requested = new URLSearchParams(location.search).get('lang');
if (['en','de'].includes(requested) && requested !== lang && !file.includes('-timeline') &&
    ['/', '/index.html', '/index-en.html'].includes(location.pathname)) changeLanguage(requested);
