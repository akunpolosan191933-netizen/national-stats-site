import { renderDashboard, renderPenduduk, renderEkonomi, renderSosial, renderTentang } from './views.js';
import { bars, line } from './charts.js';
import { GDP_GROWTH, POVERTY, UNEMPLOY, PROVINCES, TOTAL_POPULATION } from './data.js';

const app = document.getElementById('app');
const navLinks = document.querySelectorAll('nav a');

function setActiveNav(hash) {
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === hash);
  });
}

function drawDashboardCharts() {
  const gdpCanvas = document.getElementById('gdpChart');
  const povertyCanvas = document.getElementById('povertyChart');
  const provCanvas = document.getElementById('provChart');
  if (gdpCanvas) bars(gdpCanvas, GDP_GROWTH, {title: 'Pertumbuhan PDB (% yoy)'});
  if (povertyCanvas) line(povertyCanvas, POVERTY);
  if (provCanvas) {
    const top5 = PROVINCES.slice(0,5).map(p => ({y: p.name, v: p.pop}));
    bars(provCanvas, top5, {title: 'Populasi 5 Provinsi Terbesar (juta jiwa)'});
  }
}

function drawPendudukCharts() {
  const provCanvas = document.getElementById('provChart');
  if (provCanvas) {
    const items = PROVINCES.map(p => ({y: p.name, v: p.pop}));
    bars(provCanvas, items, {title: 'Populasi 10 Provinsi Terbesar (juta jiwa)'});
  }
}

function drawEkonomiCharts() {
  const gdpCanvas = document.getElementById('gdpChartEko');
  if (gdpCanvas) bars(gdpCanvas, GDP_GROWTH, {title: 'Pertumbuhan PDB (% yoy)'});
}

function drawSosialCharts() {
  const povertyCanvas = document.getElementById('povertyChartSos');
  const unemployCanvas = document.getElementById('unemployChart');
  if (povertyCanvas) line(povertyCanvas, POVERTY);
  if (unemployCanvas) line(unemployCanvas, UNEMPLOY);
}

function wirePenduduk() {
  const search = document.getElementById('provSearch');
  const sortBtns = document.querySelectorAll('#provTable ~ .controls .btn-group button, .controls .btn-group button');
  const tbody = document.querySelector('#provTable tbody');
  const provCanvas = document.getElementById('provChart');
  let currentSort = 'name';
  let filter = '';

  function renderTable() {
    let rows = PROVINCES.map((p, i) => ({...p, idx: i}));
    if (filter) {
      rows = rows.filter(p => p.name.toLowerCase().includes(filter.toLowerCase()));
    }
    if (currentSort === 'pop') {
      rows.sort((a, b) => b.pop - a.pop);
    } else {
      rows.sort((a, b) => a.name.localeCompare(b.name, 'id'));
    }
    tbody.innerHTML = rows.map((p, i) => `
      <tr data-name="${p.name}" data-pop="${p.pop}">
        <td>${i + 1}</td>
        <td>${p.name}</td>
        <td>${p.pop.toLocaleString('id-ID', {minimumFractionDigits:1, maximumFractionDigits:1})} juta</td>
        <td>${((p.pop / TOTAL_POPULATION) * 100).toFixed(1)}%</td>
      </tr>
    `).join('');
    if (provCanvas) {
      const items = rows.map(p => ({y: p.name, v: p.pop}));
      bars(provCanvas, items, {title: 'Populasi Provinsi (juta jiwa)'});
    }
  }

  search?.addEventListener('input', e => {
    filter = e.target.value;
    renderTable();
  });

  sortBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentSort = btn.dataset.sort;
      sortBtns.forEach(b => b.classList.toggle('active', b === btn));
      renderTable();
    });
  });

  renderTable();
}

function wireEkonomi() {
  const yearBtns = document.querySelectorAll('#yearBtns button');
  const readout = document.getElementById('yearReadout');
  yearBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const year = parseInt(btn.dataset.year, 10);
      const data = GDP_GROWTH.find(d => d.y === year);
      if (data) {
        readout.textContent = `Pertumbuhan tahun ${year}: ${data.v.toFixed(2).replace('.', ',')}%`;
      }
      yearBtns.forEach(b => b.classList.toggle('active', b === btn));
    });
  });
}

function route() {
  const hash = location.hash || '#/';
  setActiveNav(hash);

  let html = '';
  let afterDraw = () => {};

  switch (hash) {
    case '#/penduduk':
      html = renderPenduduk();
      afterDraw = () => { drawPendudukCharts(); wirePenduduk(); };
      break;
    case '#/ekonomi':
      html = renderEkonomi();
      afterDraw = () => { drawEkonomiCharts(); wireEkonomi(); };
      break;
    case '#/sosial':
      html = renderSosial();
      afterDraw = () => { drawSosialCharts(); };
      break;
    case '#/tentang':
      html = renderTentang();
      afterDraw = () => {};
      break;
    default:
      html = renderDashboard();
      afterDraw = () => { drawDashboardCharts(); };
      break;
  }

  app.innerHTML = html;
  requestAnimationFrame(afterDraw);
}

window.addEventListener('hashchange', route);
window.addEventListener('load', route);
