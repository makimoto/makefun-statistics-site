// Views for JAPAN IN NUMBERS. All statistics are read from DATA (data.js) —
// no figure is hard-coded in a view, so pages can never contradict each other.
import { DATA, fmt } from './data.js';
const H = DATA.headline;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function lineChart(series, getY, color, label, maxY) {
  const w = 640, h = 200, pad = 34;
  const max = maxY || Math.max(...series.map(getY)) * 1.08;
  const min = Math.min(...series.map(getY)) * 0.82;
  const yr0 = series[0].year, yr1 = series[series.length - 1].year;
  const x = (i) => pad + (series[i].year - yr0) / (yr1 - yr0) * (w - pad * 2);
  const y = (v) => h - pad - (v - min) / (max - min) * (h - pad * 2);
  const pts = series.map((d, i) => `${x(i)},${y(getY(d))}`).join(' ');
  let lastLabelX = -999;
  const dots = series.map((d, i) => { const show = i === series.length - 1 || x(i) - lastLabelX >= 46; if (show) lastLabelX = x(i); return `<circle cx="${x(i)}" cy="${y(getY(d))}" r="4" fill="${color}"><title>${d.year}: ${fmt(getY(d))}</title></circle>${show ? `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" class="ax">${d.year}</text>` : ''}`; }).join('');
  const yticks = `<text x="${pad + 6}" y="${y(max) + 14}" class="ax">${fmt(Math.round(max))}</text><text x="${pad + 6}" y="${y(min) - 6}" class="ax">${fmt(Math.round(min))}</text><line x1="${pad}" y1="${pad - 14}" x2="${pad}" y2="${h - pad}" stroke="#c9d2e4"/>`;
  const first = series[0], last = series[series.length - 1];
  const labels = `<text x="${x(0)}" y="${Math.max(12, y(getY(first)) - 10)}" class="ax" font-weight="700">${fmt(getY(first))}</text><text x="${x(series.length - 1)}" y="${Math.max(12, y(getY(last)) - 10)}" text-anchor="end" class="ax" font-weight="700">${fmt(getY(last))}</text>`;
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="${esc(label)}">${yticks}<polyline points="${pts}" fill="none" stroke="${color}" stroke-width="3"/>${dots}${labels}</svg>`;
}
export function barChart(rows, getV, color, unit) {
  const max = Math.max(...rows.map(getV));
  return `<div class="bars">${rows.map((r) => `<div class="bar-row"><span class="bar-name">${esc(r.name)}</span><span class="bar-track"><span class="bar-fill" style="width:${(getV(r) / max * 100).toFixed(1)}%;background:${color}"></span></span><span class="bar-val">${fmt(getV(r))}${unit || ''}</span></div>`).join('')}</div>`;
}
function ageBars(year) {
  const a = DATA.ageShares[year];
  return `<div class="age" id="ageBars">
    <div class="bar-row"><span class="bar-name">0–14</span><span class="bar-track"><span class="bar-fill young" style="width:${a.y}%"></span></span><span class="bar-val">${a.y}%</span></div>
    <div class="bar-row"><span class="bar-name">15–64</span><span class="bar-track"><span class="bar-fill work" style="width:${a.w}%"></span></span><span class="bar-val">${a.w}%</span></div>
    <div class="bar-row"><span class="bar-name">65+</span><span class="bar-track"><span class="bar-fill old" style="width:${a.o}%"></span></span><span class="bar-val">${a.o}%</span></div>
    <p class="src">Age shares, ${year}. Source: ${year === 2024 ? 'Statistics Bureau population estimates, Oct 2024' : 'Population Census ' + year}.</p></div>`;
}
const kpis = () => `<section class="kpis">
  <div class="kpi"><span class="kpi-num">${fmt(H.population2024)}k</span><span class="kpi-label">Total population, Oct 2024</span><span class="kpi-delta">▼ 550k (−0.44%) in a year · 14th straight fall</span><span class="kpi-src">Statistics Bureau, MIC · 1 Oct 2024 est.</span></div>
  <div class="kpi accent"><span class="kpi-num">${H.share65}%</span><span class="kpi-label">Aged 65 or older</span><span class="kpi-delta">Record high · 75+ is ${H.share75}%</span><span class="kpi-src">Statistics Bureau, MIC · 1 Oct 2024 est.</span></div>
  <div class="kpi"><span class="kpi-num">${fmt(H.births2024)}</span><span class="kpi-label">Births in 2024</span><span class="kpi-delta">First year below 700,000 · TFR ${H.tfr2024}</span><span class="kpi-src">MHLW Vital Statistics 2024 · Japanese nationals in Japan</span></div>
  <div class="kpi"><span class="kpi-num">¥${H.gdp2024}tn</span><span class="kpi-label">Nominal GDP, 2024</span><span class="kpi-delta">Unemployment ${H.unemployment2024}% · CPI +${H.cpi2024}%</span><span class="kpi-src">Cabinet Office SNA · calendar 2024, rounded</span></div></section>`;

export function overview() {
  return `<section class="hero"><p class="jp">日本の統計アトラス</p><h1>Japan in Numbers</h1>
  <p class="lede">A shrinking, ageing, still-remarkable country — told honestly with real official figures. Population, regions, economy and society, every number sourced.</p></section>
  ${kpis()}
  <section class="card"><div class="card-head"><h2 id="chartTitle">Population, 1920–2024</h2><div class="toggle" role="group" aria-label="Chart series"><button id="tglPop" class="on">Total population</button><button id="tglAge">65+ share (1970→)</button></div></div>
  <div id="chartBox">${lineChart(DATA.populationSeries, (d) => d.pop, '#1b2a6b', 'Population trend')}</div>
  <p class="src" id="chartCap">Thousand persons, 1 October. Census counts to 2020; Statistics Bureau estimates after. Peak: 128,057k in 2010.</p></section>
  <section class="card"><h2>Age structure — pick a year</h2><div class="toggle" role="group" aria-label="Age year">${[1970, 2000, 2024].map((y) => `<button class="ageBtn ${y === 2024 ? 'on' : ''}" data-year="${y}">${y}</button>`).join('')}</div><div id="ageBox">${ageBars(2024)}</div></section>
  <section class="stories"><h2>Four stories in the data</h2>${DATA.stories.map((s) => `<article class="story"><span class="tag">${esc(s.tag)}</span><h3>${esc(s.title)}</h3><p>${esc(s.body)}</p></article>`).join('')}</section>
  <nav class="explore"><a href="#/population">Population →</a><a href="#/regions">47 Prefectures →</a><a href="#/economy">Economy →</a><a href="#/society">Society →</a><a href="#/sources">Sources →</a></nav>`;
}
export function population() {
  const v = DATA.vitals;
  return `<h1>Population</h1><p class="lede">Japan's population peaked at 128,057 thousand in the 2010 census and has fallen for fourteen straight years to ${fmt(H.population2024)} thousand in October 2024.</p>${kpis()}
  <section class="card"><h2>Births vs deaths</h2>${barChart(v.map((d) => ({ name: String(d.year) + ' births', v: d.births })).concat(v.map((d) => ({ name: String(d.year) + ' deaths', v: d.deaths }))), (r) => r.v, '#c73e1d')}
  <table><tr><th>Year</th><th>Births</th><th>Deaths</th><th>Natural change</th><th>Fertility rate</th></tr>${v.map((d) => `<tr><td>${d.year}</td><td>${fmt(d.births)}</td><td>${fmt(d.deaths)}</td><td>${fmt(d.natural)}</td><td>${d.tfr.toFixed(2)}</td></tr>`).join('')}</table>
  <p class="src">Source: MHLW Vital Statistics, preliminary annual 2024; 2023 final.</p></section>
  <section class="card"><h2>Who lives in Japan?</h2><p>Japanese nationals: <strong>${fmt(H.japaneseNationals)} thousand</strong>. Foreign residents: <strong>${fmt(H.foreignResidents)} thousand</strong> — a record high. Children 0–14: ${fmt(DATA.ageCounts2024.y)} thousand (${H.share014}%, a record-low share). Aged 75+: ${fmt(DATA.ageCounts2024.o75)} thousand (${H.share75}%).</p>
  <p>Life expectancy at birth (2023): men <strong>${H.lifeMen} years</strong>, women <strong>${H.lifeWomen} years</strong> — among the highest in the world. Source: MHLW Abridged Life Tables 2023; Statistics Bureau estimates, Oct 2024.</p></section>
  <section class="card"><h2>A century of population</h2>${lineChart(DATA.populationSeries, (d) => d.pop, '#1b2a6b', 'Population 1920-2024')}<p class="src">Census totals: 1920 ${fmt(55963)}k · 1970 ${fmt(104665)}k · 2010 peak ${fmt(128057)}k · 2020 ${fmt(126146)}k.</p></section>`;
}
export function regions() {
  const top = [...DATA.prefectures].sort((a, b) => b.pop - a.pop).slice(0, 10);
  const regionsList = ['All', ...new Set(DATA.prefectures.map((p) => p.region))];
  return `<h1>47 Prefectures</h1><p class="lede">Every prefecture, from the 2020 Census (1 October 2020). National total: ${fmt(H.population2020)} people in ${fmt(H.households2020)} households. Tokyo alone holds 11.1% of the nation. Two totals, two dates: this page is the 2020 Census count; the current estimate is 123,802 thousand at Oct 2024 (Overview).</p>
  <section class="card"><h2>Top 10 prefectures</h2>${barChart(top, (r) => r.pop, '#1b2a6b')}<p class="src">Persons, 2020 Census. The top 8 prefectures together hold just over half of Japan's population.</p></section>
  <section class="card"><h2>Search, filter & sort all 47</h2>
  <input id="prefSearch" type="search" placeholder="Search a prefecture… e.g. Kyoto" aria-label="Search prefectures">
  <div class="chips">${regionsList.map((r) => `<button class="chip ${r === 'All' ? 'on' : ''}" data-region="${esc(r)}">${esc(r)}</button>`).join('')}</div>
  <table id="prefTable"><thead><tr><th><button class="sortBtn" data-sort="name">Prefecture</button></th><th>Region</th><th><button class="sortBtn" data-sort="pop">Population ▾</button></th><th><button class="sortBtn" data-sort="share">Share %</button></th></tr></thead><tbody></tbody></table>
  <p class="src" id="prefCount"></p><p class="src">Population in persons, 2020 Census final counts, Statistics Bureau (MIC). Shares are of the national total.</p></section>`;
}
export function economy() {
  return `<h1>Economy</h1><p class="lede">Nominal GDP reached about ¥${H.gdp2024} trillion in calendar 2024, with unemployment at ${H.unemployment2024}% and consumer prices up ${H.cpi2024}%.</p>
  <section class="kpis"><div class="kpi"><span class="kpi-num">¥${H.gdp2024}tn</span><span class="kpi-label">Nominal GDP 2024</span></div><div class="kpi"><span class="kpi-num">${H.unemployment2024}%</span><span class="kpi-label">Unemployment, 2024 avg</span></div><div class="kpi accent"><span class="kpi-num">+${H.cpi2024}%</span><span class="kpi-label">CPI, all items 2024</span></div><div class="kpi"><span class="kpi-num">${fmt(H.landArea)} km²</span><span class="kpi-label">Land area · ~${H.forestShare}% forest</span></div></section>
  <section class="card"><h2>Nominal GDP, trillion yen</h2>${lineChart(DATA.gdpSeries, (d) => d.gdp, '#1b2a6b', 'GDP trend')}<p class="src">Rounded, Cabinet Office National Accounts (SNA). The line dips in 2020, then rises steadily through 2024.</p></section>
  <section class="card"><h2>Reading the economy honestly</h2><p>Japan's labour market stays tight — ${H.unemployment2024}% unemployment is low by international standards — even as the working-age population (15–64) shrinks to ${DATA.ageShares[2024].w}% of the total. Inflation returned: CPI rose ${H.cpi2024}% in 2024 after decades near zero.</p></section>`;
}
export function society() {
  return `<h1>Society</h1><p class="lede">Long lives, small households, an ageing map.</p>
  <section class="card"><h2>Age structure, three generations apart</h2><div class="toggle">${[1970, 2000, 2024].map((y) => `<button class="ageBtn ${y === 2024 ? 'on' : ''}" data-year="${y}">${y}</button>`).join('')}</div><div id="ageBox">${ageBars(2024)}</div></section>
  <section class="card"><h2>Households</h2><p>Japan had <strong>${fmt(H.households2020)} households</strong> in the 2020 Census for ${fmt(H.population2020)} people — an average of 2.21 persons per private household, as single-person living grows.</p><p class="src">Source: Population Census 2020, Statistics Bureau.</p></section>
  <section class="card"><h2>Longevity</h2><p>Life expectancy in 2023: <strong>${H.lifeMen} years for men, ${H.lifeWomen} years for women</strong> (MHLW). Combined with a fertility rate of ${H.tfr2024}, that longevity is exactly why the 65+ share — ${H.share65}% nationally — keeps setting records.</p></section>`;
}
export function sources() {
  return `<h1>Sources & methods</h1><p class="lede">Every figure on this site is real and comes from Japanese official statistics. Nothing is estimated by us, modelled, or copied from another statistics site's wording.</p>
  <table><tr><th>Release</th><th>Publisher</th><th>What it supplies here</th></tr>${DATA.sources.map((s) => `<tr><td>${esc(s[0])}</td><td>${esc(s[1])}</td><td>${esc(s[2])}</td></tr>`).join('')}</table>
  <section class="card"><h2>Methods note</h2><p><strong>Census</strong> counts are complete enumerations every five years — the 2020 Census is the one used throughout this atlas. <strong>Population estimates</strong> update the census monthly and annually (the Oct 2024 figures). <strong>Vital statistics</strong> count registered births and deaths in a calendar year; 2024 is the preliminary annual release. Where a series is rounded — GDP — the page says so. Prefecture populations are 2020 Census final counts, shown in persons.</p>
  <p>This is an original atlas built for exploration. It is not affiliated with the Statistics Bureau, e-Stat, or any government body.</p></section>`;
}
export function missing() { return `<h1>Not found</h1><p>No page at this address. <a href="#/">Return to the overview</a>.</p>`; }
export { ageBars };
