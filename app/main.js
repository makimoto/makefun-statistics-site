// JAPAN IN NUMBERS — router and working controls.
// Routes: #/  #/population  #/regions  #/economy  #/society  #/sources
// Controls: chart toggle, age-year buttons, prefecture search/filter/sort.
import { DATA, fmt } from './data.js';
import { overview, population, regions, economy, society, sources, missing, lineChart, ageBars } from './views.js';

const app = document.getElementById('app');
const pages = { '': overview, population, regions, economy, society, sources };
let prefState = { q: '', region: 'All', sort: 'pop', dir: -1 };

function renderPrefs() {
  const tbody = document.querySelector('#prefTable tbody'); if (!tbody) return;
  let rows = DATA.prefectures.filter((p) => (prefState.region === 'All' || p.region === prefState.region) && p.name.toLowerCase().includes(prefState.q));
  rows.sort((a, b) => (a[prefState.sort] > b[prefState.sort] ? 1 : -1) * prefState.dir);
  tbody.innerHTML = rows.length ? rows.map((p) => `<tr><td>${p.name}</td><td>${p.region}</td><td>${fmt(p.pop)}</td><td>${p.share}%</td></tr>`).join('') : '<tr><td colspan="4">No prefecture matches — clear the search or pick All regions.</td></tr>';
  document.getElementById('prefCount').textContent = `${rows.length} of 47 prefectures shown.`;
}
function wire() {
  const age = (btn) => { document.querySelectorAll('.ageBtn').forEach((b) => b.classList.toggle('on', b === btn)); document.getElementById('ageBox').innerHTML = ageBars(+btn.dataset.year); };
  document.querySelectorAll('.ageBtn').forEach((b) => b.addEventListener('click', () => age(b)));
  const tglPop = document.getElementById('tglPop'), tglAge = document.getElementById('tglAge');
  if (tglPop) {
    const showPop = () => { tglPop.classList.add('on'); tglAge.classList.remove('on'); document.getElementById('chartBox').innerHTML = lineChart(DATA.populationSeries, (d) => d.pop, '#1b2a6b', 'Population trend'); document.getElementById('chartTitle').textContent = 'Population, 1920–2024'; document.getElementById('chartCap').textContent = 'Thousand persons, 1 October. Census counts to 2020; Statistics Bureau estimates after. Peak: 128,057k in 2010.'; };
    const showAge = () => { tglAge.classList.add('on'); tglPop.classList.remove('on'); const s = [1970, 2000, 2024].map((y) => ({ year: y, pop: DATA.ageShares[y].o })); document.getElementById('chartBox').innerHTML = lineChart(s, (d) => d.pop, '#c73e1d', '65+ share', 35); document.getElementById('chartTitle').textContent = 'Share aged 65+, 1970–2024 (%)'; document.getElementById('chartCap').textContent = 'Percent of total population. 1970 & 2000: Population Census; 2024: Statistics Bureau estimates, Oct 2024. Shares are independently rounded.'; };
    tglPop.addEventListener('click', showPop); tglAge.addEventListener('click', showAge);
  }
  const search = document.getElementById('prefSearch');
  if (search) {
    search.addEventListener('input', () => { prefState.q = search.value.trim().toLowerCase(); renderPrefs(); });
    document.querySelectorAll('.chip').forEach((c) => c.addEventListener('click', () => { document.querySelectorAll('.chip').forEach((x) => x.classList.toggle('on', x === c)); prefState.region = c.dataset.region; renderPrefs(); }));
    document.querySelectorAll('.sortBtn').forEach((b) => b.addEventListener('click', () => { const k = b.dataset.sort; prefState.dir = prefState.sort === k ? -prefState.dir : (k === 'name' ? 1 : -1); prefState.sort = k; renderPrefs(); }));
    renderPrefs();
  }
}
function render() {
  window.__shotReady = false;
  const key = location.hash.replace(/^#\//, '').split('/')[0];
  if (key === 'regions') prefState = { q: '', region: 'All', sort: 'pop', dir: -1 };
  const page = pages[key];
  document.title = (key ? key[0].toUpperCase() + key.slice(1) + ' | ' : '') + 'Japan in Numbers — Nippon Data Atlas';
  app.innerHTML = page ? page() : missing();
  document.querySelectorAll('nav.main a').forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#/' + key || (key === '' && a.getAttribute('href') === '#/')));
  wire(); window.scrollTo(0, 0); window.__shotReady = true;
}
window.addEventListener('hashchange', render);
render();
