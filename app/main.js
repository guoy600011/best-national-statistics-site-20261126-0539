// NationNumbers — the app shell: hash routing between the country grid, the
// country pages, the comparison and the rankings, plus the country-vs-world
// bar chart drawn after a country page mounts.

import { COUNTRIES, INDICATORS, WORLD } from './data.js';
import { byId } from './data.js';
import { compareView, countryView, homeView, quizView, rankingsView, regionsView } from './views.js';

const viewEl = document.getElementById('view');

function route() {
  const parts = location.hash.replace(/^#\/?/, '').split('/');
  if (parts[0] === 'country' && parts[1]) return { name: 'country', id: parts[1] };
  if (parts[0] === 'compare' && parts[1] && parts[2]) return { name: 'compare', a: parts[1], b: parts[2] };
  if (parts[0] === 'rankings') return { name: 'rankings', sort: parts[1] ?? 'population' };
  if (parts[0] === 'regions') return { name: 'regions' };
  if (parts[0] === 'quiz') return { name: 'quiz' };
  return { name: 'home' };
}

function render() {
  const r = route();
  document.querySelectorAll('[data-nav]').forEach((a) => {
    a.classList.toggle('active', a.dataset.nav === r.name || (r.name === 'country' && a.dataset.nav === 'home'));
  });
  if (r.name === 'country') {
    viewEl.innerHTML = countryView(r.id);
    drawVsWorld(byId(r.id));
  } else if (r.name === 'compare') {
    viewEl.innerHTML = compareView(r.a, r.b);
    const pickA = document.getElementById('pickA');
    const pickB = document.getElementById('pickB');
    const go = () => { location.hash = `#/compare/${pickA.value}/${pickB.value}`; };
    pickA.addEventListener('change', go);
    pickB.addEventListener('change', go);
  } else if (r.name === 'regions') {
    viewEl.innerHTML = regionsView();
  } else if (r.name === 'quiz') {
    if (!quiz) quiz = newQuestion(null);
    viewEl.innerHTML = quizView(quiz);
    viewEl.querySelectorAll('[data-pick]').forEach((btn) => {
      btn.addEventListener('click', () => {
        quiz.picked = btn.dataset.pick;
        quiz.rounds++;
        if (quiz.picked === quiz.winnerId) { quiz.score++; quiz.streak++; } else quiz.streak = 0;
        render();
      });
    });
    const next = document.getElementById('qnext');
    if (next) next.addEventListener('click', () => { quiz = newQuestion(quiz); render(); });
  } else if (r.name === 'rankings') {
    viewEl.innerHTML = rankingsView(r.sort);
    viewEl.querySelectorAll('[data-sort]').forEach((btn) => {
      btn.addEventListener('click', () => { location.hash = `#/rankings/${btn.dataset.sort}`; });
    });
  } else {
    viewEl.innerHTML = homeView();
    bindCountrySearch();
  }
  window.scrollTo(0, 0);
}

/** The home page's country search: filters the grid cards as you type. */
function bindCountrySearch() {
  const box = document.getElementById('countrySearch');
  const none = document.getElementById('searchNone');
  if (!box) return;
  box.addEventListener('input', () => {
    const q = box.value.trim().toLowerCase();
    let visible = 0;
    viewEl.querySelectorAll('[data-search]').forEach((card) => {
      const show = q === '' || card.dataset.search.includes(q);
      card.style.display = show ? '' : 'none';
      if (show) visible++;
    });
    if (none) none.hidden = visible !== 0;
  });
}

/** Horizontal bars: the country as a percentage of the world figure (world = 100). */
function drawVsWorld(c) {
  const canvas = document.getElementById('vsWorld');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const rows = [
    ['GDP per person', c.gdpPerCapita / WORLD.gdpPerCapita],
    ['Life expectancy', c.lifeExpectancy / WORLD.lifeExpectancy],
    ['Median age', c.medianAge / WORLD.medianAge],
    ['Living in cities', c.urbanShare / WORLD.urbanShare],
    ['Internet users', c.internet / WORLD.internet],
    ['CO2 per person', c.co2 / WORLD.co2],
  ];
  const W = canvas.width, rowH = 52, labelW = 128, barMax = W - labelW - 64;
  ctx.clearRect(0, 0, W, canvas.height);
  ctx.font = '700 14px "Segoe UI", Arial, sans-serif';
  rows.forEach(([label, ratio], i) => {
    const y = 18 + i * rowH;
    ctx.fillStyle = '#61708a';
    ctx.textAlign = 'left';
    ctx.fillText(label, 0, y + 16);
    // The world marker at 100.
    const worldX = labelW + barMax * (100 / 220);
    ctx.strokeStyle = '#b3231b';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(worldX, y - 4); ctx.lineTo(worldX, y + 26); ctx.stroke();
    ctx.fillStyle = '#1d4e89';
    const w = Math.max(3, barMax * (Math.min(ratio * 100, 220) / 220));
    ctx.fillRect(labelW, y, w, 17);
    ctx.fillStyle = '#16283f';
    ctx.fillText(Math.round(ratio * 100) + '', labelW + w + 9, y + 14);
  });
  ctx.fillStyle = '#b3231b';
  ctx.font = '700 12.5px "Segoe UI", Arial, sans-serif';
  ctx.fillText('— world = 100', labelW, canvas.height - 4);
}

// ---- Higher-or-lower quiz state ----
let quiz = null;
function newQuestion(prev) {
  const inds = INDICATORS.map((i) => i.id);
  for (let tries = 0; tries < 40; tries++) {
    const a = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
    const b = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)];
    if (a.id === b.id) continue;
    const indicatorId = inds[Math.floor(Math.random() * inds.length)];
    const ind = INDICATORS.find((i) => i.id === indicatorId);
    if (a[indicatorId] === b[indicatorId]) continue;
    const winner = ind.better === 'low' ? (a[indicatorId] < b[indicatorId] ? a : b) : (a[indicatorId] > b[indicatorId] ? a : b);
    return { aId: a.id, bId: b.id, indicatorId, winnerId: winner.id, picked: null,
             score: prev ? prev.score : 0, rounds: prev ? prev.rounds : 0, streak: prev ? prev.streak : 0 };
  }
  return prev;
}

window.addEventListener('hashchange', render);
render();
