const band = document.querySelector('.instrument');
const english = document.documentElement.lang === 'en';
fetch(new URL('data/benchmark-status.json', document.currentScript.src))
  .then(response => response.json())
  .then(({atlas, stand}) => {
    const stats = band.querySelector('[data-stats]');
    stats.textContent = english
      ? `${atlas.modelle} models · ${atlas.benchmarks} benchmarks · ${atlas.scores} scores`
      : `${atlas.modelle} Modelle · ${atlas.benchmarks} Benchmarks · ${atlas.scores} Messwerte`;
    stats.title = (english ? 'Checked ' : 'Geprüft am ') + stand;
    band.querySelector('a').href = atlas.url;
  }).catch(() => { /* Keep the direct link when data is unavailable. */ });
