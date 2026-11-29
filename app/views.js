// NationNumbers — the three views: the country grid (home), one country's
// page, the head-to-head comparison, and the rankings table. Every number on
// every page comes out of data.js, so the pages can never disagree.

import { COUNTRIES, INDICATORS, WORLD, byId, fmt } from './data.js';

const ind = (id) => INDICATORS.find((i) => i.id === id);

export function homeView() {
  const cards = COUNTRIES.map((c) => `
    <a class="country" href="#/country/${c.id}" data-search="${(c.name + ' ' + c.region + ' ' + c.capital).toLowerCase()}">
      <div class="flag">${c.flag}</div>
      <div class="cname">${c.name}</div>
      <div class="cregion">${c.region.toUpperCase()} · CAPITAL ${c.capital.toUpperCase()}</div>
      <div class="cstats">
        <div>Population<b>${fmt(ind('population'), c.population)}</b></div>
        <div>GDP<b>${fmt(ind('gdp'), c.gdp)}</b></div>
        <div>Life expectancy<b>${c.lifeExpectancy} yrs</b></div>
      </div>
    </a>`).join('');
  const totalPop = COUNTRIES.reduce((s, c) => s + c.population, 0);
  const top = (id, dir = -1) => [...COUNTRIES].sort((x, y) => dir * (y[id] - x[id]))[0];
  const records = [
    ['Most people', top('population'), 'population'],
    ['Biggest economy', top('gdp'), 'gdp'],
    ['Richest per person', top('gdpPerCapita'), 'gdpPerCapita'],
    ['Longest-lived', top('lifeExpectancy'), 'lifeExpectancy'],
    ['Most online', top('internet'), 'internet'],
    ['Youngest country', top('medianAge', 1), 'medianAge'],
    ['Oldest country', top('medianAge'), 'medianAge'],
    ['Lowest CO2 per person', top('co2', 1), 'co2'],
  ].map(([label, c, id]) => `
    <a class="record" href="#/country/${c.id}">
      <div class="rlabel">${label.toUpperCase()}</div>
      <div class="rname">${c.flag} ${c.name}</div>
      <div class="rvalue">${fmt(ind(id), c[id])}${id === 'medianAge' ? ' median age' : id === 'lifeExpectancy' ? ' years' : ''}</div>
    </a>`).join('');
  return `
  <section class="hero">
    <h1>The world, country by country, in numbers</h1>
    <p>Fourteen countries that together hold ${fmt(ind('population'), totalPop)} people — most of humanity.
    Pick one to read its vital signs, or put two head to head. Every figure is a 2024 yearbook number
    from the UN, the World Bank and their sister agencies, rounded so it can be read at a glance.</p>
  </section>
  <section class="records">${records}</section>
  <div class="searchrow">
    <input id="countrySearch" class="searchbox" type="search" placeholder="Search the 14 countries — try a name, a capital or a region" aria-label="Search countries">
    <p id="searchNone" class="searchnone" hidden>No country in the yearbook matches that — try a name, a capital or a region.</p>
  </div>
  <section class="grid">${cards}</section>`;
}

function worldNote(indicator, value) {
  const w = WORLD[indicator.id];
  if (w === undefined) return '';
  if (indicator.id === 'population') return `world ${fmt(indicator, w)} in all`;
  const diff = value - w;
  const arrow = diff > 0 ? '▲' : diff < 0 ? '▼' : '—';
  const cls = indicator.better === 'high' ? (diff > 0 ? 'up' : 'down') : indicator.better === 'low' ? (diff < 0 ? 'up' : 'down') : '';
  return `world ${fmt(indicator, w)} · <b class="${cls}">${arrow} ${fmt(indicator, Math.abs(diff))}</b>`;
}

export function countryView(id) {
  const c = byId(id);
  const cards = INDICATORS.map((indicator) => `
    <div class="stat">
      <div class="slabel">${indicator.name.toUpperCase()}</div>
      <div class="svalue">${fmt(indicator, c[indicator.id])}</div>
      <div class="sworld">${worldNote(indicator, c[indicator.id])}</div>
    </div>`).join('');
  const others = COUNTRIES.filter((x) => x.id !== c.id).slice(0, 3);
  const compareLinks = others.map((o) => `<a class="btn" style="background:#1d4e89" href="#/compare/${c.id}/${o.id}">${c.flag} vs ${o.flag} ${o.name}</a>`).join(' ');
  const richer = COUNTRIES.filter((x) => x.gdpPerCapita > c.gdpPerCapita).length;
  const longer = COUNTRIES.filter((x) => x.lifeExpectancy > c.lifeExpectancy).length;
  const rankOf = (indicator) => 1 + COUNTRIES.filter((x) => x.id !== c.id &&
    (indicator.better === 'low' ? x[indicator.id] < c[indicator.id] : x[indicator.id] > c[indicator.id])).length;
  const rankStrip = INDICATORS.map((indicator) =>
    `<span class="rankchip">${indicator.name} <b>#${rankOf(indicator)}</b></span>`).join('');
  return `
  <div class="chead">
    <div class="flag">${c.flag}</div>
    <h1>${c.name}</h1>
    <div class="meta">${c.region} · Capital: ${c.capital}</div>
    <div class="vs">${compareLinks}</div>
  </div>
  <section class="stat-cards">${cards}</section>
  <section class="panel rankpanel">
    <h2>Where ${c.name} stands among the ${COUNTRIES.length}</h2>
    <div class="rankstrip">${rankStrip}</div>
    <p style="color:var(--muted);font-size:13.5px;margin:8px 0 0">Ranked on each measure as printed above — for unemployment, inflation and CO2 per person, #1 is the lowest figure.</p>
  </section>
  <section class="split">
    <div class="panel">
      <h2>${c.name} against the world</h2>
      <canvas id="vsWorld" width="640" height="330" style="width:100%;height:auto"></canvas>
      <p style="color:var(--muted);font-size:13.5px;margin:8px 0 0">Each bar: ${c.name} as a share of the world figure, world = 100. Longer is more — whether more is better depends on the measure.</p>
    </div>
    <div class="panel">
      <h2>The story in the numbers</h2>
      <p class="story">
        ${c.name} is home to <b>${fmt(ind('population'), c.population)}</b> people with a median age of
        <b>${c.medianAge}</b>. Its economy produces <b>${fmt(ind('gdp'), c.gdp)}</b> a year —
        <b>${fmt(ind('gdpPerCapita'), c.gdpPerCapita)}</b> per person, which puts it ahead of
        <b>${COUNTRIES.length - 1 - richer}</b> of the other ${COUNTRIES.length - 1} countries in this yearbook.
        A newborn here can expect <b>${c.lifeExpectancy} years</b> of life (longer-lived than
        ${COUNTRIES.length - 1 - longer} of the ${COUNTRIES.length - 1} others), <b>${c.urbanShare}%</b> of
        people live in cities, and <b>${c.internet}%</b> are online. Unemployment runs at
        <b>${c.unemployment}%</b> and inflation at <b>${c.inflation}%</b> — the two numbers that decide
        whether the big ones feel real at the kitchen table.
      </p>
    </div>
  </section>`;
}

export function compareView(aId, bId) {
  const a = byId(aId), b = byId(bId);
  const options = (sel) => COUNTRIES.map((c) => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${c.flag} ${c.name}</option>`).join('');
  const maxOf = (id) => Math.max(...COUNTRIES.map((c) => c[id]));
  const rows = INDICATORS.map((indicator) => {
    const va = a[indicator.id], vb = b[indicator.id];
    const winA = indicator.better === 'high' ? va > vb : indicator.better === 'low' ? va < vb : false;
    const winB = indicator.better === 'high' ? vb > va : indicator.better === 'low' ? vb < va : false;
    const max = maxOf(indicator.id);
    return `
    <div class="vs-row">
      <div>
        <div class="v ${winA ? 'win' : ''}">${fmt(indicator, va)}</div>
        <div class="bar-pair"><div class="track"><i style="width:${Math.round((va / max) * 100)}%"></i></div><div></div></div>
      </div>
      <div class="vlabel">${indicator.name.toUpperCase()}</div>
      <div class="right">
        <div class="v ${winB ? 'win' : ''}">${fmt(indicator, vb)}</div>
        <div class="bar-pair"><div></div><div class="track right"><i style="width:${Math.round((vb / max) * 100)}%"></i></div></div>
      </div>
    </div>`;
  }).join('');
  return `
  <div class="chead">
    <h1>${a.flag} ${a.name} <span style="color:var(--red)">vs</span> ${b.flag} ${b.name}</h1>
  </div>
  <p style="color:var(--muted);font-size:16px">Ten measures, one page. Green marks the stronger side where stronger exists — richer per person, longer-lived, lower joblessness. Bars are scaled to the best of the fourteen countries in this yearbook.</p>
  <div style="display:flex;gap:10px;margin:12px 0">
    <select class="country-pick" id="pickA">${options(a.id)}</select>
    <select class="country-pick" id="pickB">${options(b.id)}</select>
  </div>
  <section class="panel">${rows}</section>`;
}

export function rankingsView(sortId = 'population') {
  const indicator = ind(sortId);
  const chips = INDICATORS.map((i) => `<button data-sort="${i.id}" class="${i.id === sortId ? 'active' : ''}">${i.name}</button>`).join('');
  const sorted = [...COUNTRIES].sort((x, y) => y[sortId] - x[sortId]);
  const rows = sorted.map((c, i) => `
    <tr><td>${i + 1}</td><td><a href="#/country/${c.id}">${c.flag} ${c.name}</a></td>
    <td class="num"><b>${fmt(indicator, c[sortId])}</b></td>
    <td class="num">${fmt(ind('population'), c.population)}</td>
    <td class="num">${fmt(ind('gdpPerCapita'), c.gdpPerCapita)}</td></tr>`).join('');
  return `
  <section class="hero">
    <h1>Rankings</h1>
    <p>All fourteen countries, ordered by one measure at a time. Tap a measure to re-rank; tap a country to read its page.</p>
  </section>
  <div class="chips">${chips}</div>
  <section class="panel">
    <table class="rank">
      <thead><tr><th>#</th><th>Country</th><th class="num">${indicator.name}</th><th class="num">Population</th><th class="num">GDP per person</th></tr></thead>
      <tbody>${rows}</tbody>
    </table>
  </section>`;
}


export function regionsView() {
  const groups = new Map();
  for (const c of COUNTRIES) {
    if (!groups.has(c.region)) groups.set(c.region, []);
    groups.get(c.region).push(c);
  }
  const totalPop = COUNTRIES.reduce((s, c) => s + c.population, 0);
  const rows = [...groups.entries()].map(([region, cs]) => {
    const pop = cs.reduce((s, c) => s + c.population, 0);
    const gdp = cs.reduce((s, c) => s + c.gdp, 0);
    const wGdpPc = gdp / pop;
    const wLife = cs.reduce((s, c) => s + c.lifeExpectancy * c.population, 0) / pop;
    const names = cs.map((c) => `<a href="#/country/${c.id}">${c.flag} ${c.name}</a>`).join(' · ');
    return { region, cs, pop, gdp, wGdpPc, wLife, names };
  }).sort((a, b) => b.pop - a.pop);
  const body = rows.map((r) => `
    <tr>
      <td><b>${r.region}</b><div class="rnames">${r.names}</div></td>
      <td class="num"><b>${fmt(ind('population'), r.pop)}</b></td>
      <td class="num">${Math.round((r.pop / totalPop) * 100)}%</td>
      <td class="num">${fmt(ind('gdp'), r.gdp)}</td>
      <td class="num">${fmt(ind('gdpPerCapita'), Math.round(r.wGdpPc))}</td>
      <td class="num">${r.wLife.toFixed(1)} yrs</td>
    </tr>`).join('');
  return `
  <section class="hero">
    <h1>The fourteen, by region</h1>
    <p>Grouped the way an atlas groups them. GDP per person and life expectancy are weighted by
    population, so a big country counts for more of its region than a small one — the same way the
    region itself would feel it. Shares are of these fourteen countries' ${fmt(ind('population'), totalPop)} people.</p>
  </section>
  <section class="panel">
    <table class="rank">
      <thead><tr><th>Region</th><th class="num">People</th><th class="num">Share</th><th class="num">GDP</th><th class="num">GDP per person</th><th class="num">Life expectancy</th></tr></thead>
      <tbody>${body}</tbody>
    </table>
  </section>`;
}

export function quizView(q) {
  const indicator = ind(q.indicatorId);
  const a = byId(q.aId), b = byId(q.bId);
  const higher = indicator.better === 'low' ? 'lower' : 'higher';
  const answered = q.picked !== null;
  const card = (c, other) => {
    const mine = q.picked === c.id;
    const isWinner = indicator.better === 'low' ? c[indicator.id] < other[indicator.id] : c[indicator.id] > other[indicator.id];
    const cls = !answered ? '' : isWinner ? ' qwin' : (mine ? ' qwrong' : '');
    const val = answered ? `<div class="qvalue">${fmt(indicator, c[indicator.id])}</div>` : '';
    return `<button class="qcard${cls}" data-pick="${c.id}" ${answered ? 'disabled' : ''}>
      <div class="flag">${c.flag}</div><div class="cname">${c.name}</div>${val}</button>`;
  };
  const verdict = !answered ? '' : q.picked === q.winnerId
    ? `<p class="qverdict good">Right — ${byId(q.winnerId).name} it is.</p>`
    : `<p class="qverdict bad">Not this time — it was ${byId(q.winnerId).name}.</p>`;
  return `
  <section class="hero">
    <h1>Higher or lower?</h1>
    <p>Two countries, one number. Which side has the ${higher} ${indicator.name.toLowerCase()}?
    Score: <b>${q.score}</b> of ${q.rounds} · Streak: <b>${q.streak}</b></p>
  </section>
  <div class="qwrap">${card(a, b)}<div class="qvs">or</div>${card(b, a)}</div>
  ${verdict}
  ${answered ? '<p><button class="btn" id="qnext">Next question</button></p>' : ''}
  <p style="color:var(--muted)">Every answer is a real 2024 yearbook figure — play a few rounds and the map in your head gets sharper.</p>`;
}
