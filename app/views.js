import { KPIS, GDP_GROWTH, POVERTY, UNEMPLOY, PROVINCES, TRADE, EXTRA, TOTAL_POPULATION } from './data.js';

function kpiCard(kpi) {
  return `
    <article class="kpi-card">
      <div class="kpi-label">${kpi.label}</div>
      <div class="kpi-value">${kpi.value}</div>
      <div class="kpi-source">${kpi.source}</div>
    </article>
  `;
}

function provinceRow(p, idx) {
  const share = ((p.pop / TOTAL_POPULATION) * 100).toFixed(1);
  return `
    <tr data-name="${p.name}" data-pop="${p.pop}">
      <td>${idx + 1}</td>
      <td>${p.name}</td>
      <td>${p.pop.toLocaleString('id-ID', {minimumFractionDigits:1, maximumFractionDigits:1})} juta</td>
      <td>${share}%</td>
    </tr>
  `;
}

export function renderDashboard() {
  return `
    <section class="hero">
      <h1>StatIndo</h1>
      <p>Statistik Indonesia — Data resmi BPS dalam satu halaman</p>
    </section>
    <section class="kpi-grid" aria-label="Indikator utama">
      ${KPIS.map(kpiCard).join('')}
    </section>
    <section class="chart-row">
      <div class="chart-wrap">
        <h2>Pertumbuhan PDB (% yoy)</h2>
        <canvas id="gdpChart" width="600" height="250" aria-label="Bar chart pertumbuhan PDB 2020-2024"></canvas>
      </div>
      <div class="chart-wrap">
        <h2>Kemiskinan (% penduduk, Maret)</h2>
        <canvas id="povertyChart" width="600" height="250" aria-label="Line chart kemiskinan 2020-2025"></canvas>
      </div>
    </section>
    <section class="table-wrap">
      <h2>10 Provinsi Terpadat (2024)</h2>
      <table id="topProvTable">
        <thead>
          <tr><th>#</th><th>Provinsi</th><th>Penduduk (juta)</th><th>Bagian (%)</th></tr>
        </thead>
        <tbody>
          ${PROVINCES.slice(0,5).map(provinceRow).join('')}
        </tbody>
      </table>
      <p class="table-note">Sumber: BPS, 2024 | Total Indonesia: 281,6 juta jiwa</p>
    </section>
  `;
}

export function renderPenduduk() {
  return `
    <section class="page-header">
      <h1>Penduduk</h1>
      <p>Distribusi penduduk 10 provinsi terbesar, BPS 2024</p>
    </section>
    <section class="controls">
      <input type="search" id="provSearch" placeholder="Cari provinsi..." aria-label="Filter provinsi">
      <div class="btn-group">
        <button type="button" data-sort="name" class="active">Nama</button>
        <button type="button" data-sort="pop">Populasi</button>
      </div>
    </section>
    <section class="chart-wrap">
      <h2>Populasi 10 Provinsi Terbesar</h2>
      <canvas id="provChart" width="600" height="300" aria-label="Bar chart populasi 10 provinsi terbesar"></canvas>
    </section>
    <section class="table-wrap">
      <table id="provTable">
        <thead>
          <tr><th>#</th><th>Provinsi</th><th>Penduduk (juta)</th><th>Bagian (%)</th></tr>
        </thead>
        <tbody>
          ${PROVINCES.map(provinceRow).join('')}
        </tbody>
      </table>
      <p class="table-note">Sumber: BPS, 2024 | Total Indonesia: 281,6 juta jiwa</p>
    </section>
  `;
}

export function renderEkonomi() {
  return `
    <section class="page-header">
      <h1>Ekonomi</h1>
      <p>Indikator ekonomi makro Indonesia, BPS 2024</p>
    </section>
    <section class="kpi-grid" aria-label="Indikator ekonomi">
      ${kpiCard(KPIS[1])}
      <article class="kpi-card">
        <div class="kpi-label">PDB per Kapita</div>
        <div class="kpi-value">${EXTRA.gdpPerCapita}</div>
        <div class="kpi-source">BPS, 2024</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label">Ekspor</div>
        <div class="kpi-value">US$ ${TRADE.exports.toFixed(1).replace('.', ',')} miliar</div>
        <div class="kpi-source">BPS, 2024</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label">Impor</div>
        <div class="kpi-value">US$ ${TRADE.imports.toFixed(1).replace('.', ',')} miliar</div>
        <div class="kpi-source">BPS, 2024</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label">Surplus Perdagangan</div>
        <div class="kpi-value">US$ ${TRADE.surplus.toFixed(1).replace('.', ',')} miliar</div>
        <div class="kpi-source">BPS, 2024</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label">Inflasi (yoy)</div>
        <div class="kpi-value">${EXTRA.inflation}</div>
        <div class="kpi-source">BPS, 2024</div>
      </article>
    </section>
    <section class="chart-row">
      <div class="chart-wrap">
        <h2>Pertumbuhan PDB (% yoy)</h2>
        <canvas id="gdpChartEko" width="600" height="250" aria-label="Bar chart pertumbuhan PDB 2020-2024"></canvas>
      </div>
      <div class="chart-wrap year-picker">
        <h2>Detail Tahunan</h2>
        <div class="year-btns" id="yearBtns" role="group" aria-label="Pilih tahun">
          ${GDP_GROWTH.map(d => `<button type="button" data-year="${d.y}" ${d.y===2024?'class="active"':''}>${d.y}</button>`).join('')}
        </div>
        <div class="year-readout" id="yearReadout" aria-live="polite">
          Pertumbuhan tahun 2024: 5,03%
        </div>
      </div>
    </section>
  `;
}

export function renderSosial() {
  return `
    <section class="page-header">
      <h1>Sosial</h1>
      <p>Indikator kesejahteraan sosial Indonesia</p>
    </section>
    <section class="kpi-grid" aria-label="Indikator sosial">
      ${kpiCard(KPIS[2])}
      ${kpiCard(KPIS[3])}
      <article class="kpi-card">
        <div class="kpi-label">Indeks Pembangunan Manusia (IPM)</div>
        <div class="kpi-value">${EXTRA.hdi}</div>
        <div class="kpi-source">BPS, 2024</div>
      </article>
      <article class="kpi-card">
        <div class="kpi-label">Harapan Hidup</div>
        <div class="kpi-value">${EXTRA.lifeExpectancy}</div>
        <div class="kpi-source">BPS, 2024</div>
      </article>
    </section>
    <section class="chart-row">
      <div class="chart-wrap">
        <h2>Kemiskinan (% penduduk, Maret)</h2>
        <canvas id="povertyChartSos" width="600" height="250" aria-label="Line chart kemiskinan 2020-2025"></canvas>
        <p class="explainer">Persentase penduduk dengan pengeluaran per kapita di bawah garis kemiskinan. Turun dari 9,78% (2020) ke 8,47% (Maret 2025).</p>
      </div>
      <div class="chart-wrap">
        <h2>Pengangguran (% AK, Februari)</h2>
        <canvas id="unemployChart" width="600" height="250" aria-label="Line chart pengangguran 2020-2025"></canvas>
        <p class="explainer">Persentase angkatan kerja yang tidak memiliki pekerjaan. Puncak 6,26% (2021, pandemi), turun ke 4,76% (Februari 2025).</p>
      </div>
    </section>
  `;
}

export function renderTentang() {
  const figures = [
    {figure:'Total Penduduk', value:'281,6 juta jiwa', source:'BPS', year:'2024', note:'Proyeksi penduduk'},
    {figure:'PDB', value:'Rp 22.139 triliun', source:'BPS', year:'2024', note:'Atas dasar harga berlaku'},
    {figure:'PDB per Kapita', value:'Rp 78,6 juta', source:'BPS', year:'2024', note:'PDB / total penduduk'},
    {figure:'Pertumbuhan PDB 2024', value:'5,03%', source:'BPS', year:'2024', note:'Year-on-year'},
    {figure:'Kemiskinan', value:'8,47%', source:'BPS', year:'Mar 2025', note:'Bulan Maret'},
    {figure:'Pengangguran', value:'4,76%', source:'BPS', year:'Feb 2025', note:'Bulan Februari'},
    {figure:'Inflasi (yoy)', value:'1,57%', source:'BPS', year:'2024', note:'Year-on-year'},
    {figure:'IPM', value:'75,02', source:'BPS', year:'2024', note:'Indeks 0-100'},
    {figure:'Harapan Hidup', value:'74,15 tahun', source:'BPS', year:'2024', note:'Pada saat lahir'},
    {figure:'Ekspor', value:'US$ 264,7 M', source:'BPS', year:'2024', note:'Nilai FOB'},
    {figure:'Impor', value:'US$ 233,7 M', source:'BPS', year:'2024', note:'Nilai CIF'},
    {figure:'Surplus Perdagangan', value:'US$ 31,0 M', source:'BPS', year:'2024', note:'Ekspor - Impor'},
    {figure:'Populasi Provinsi', value:'10 besar', source:'BPS', year:'2024', note:'Juta jiwa'},
    {figure:'Pertumbuhan PDB 2020-2023', value:'-2,07% s.d. 5,05%', source:'BPS', year:'2020-2023', note:'Tahun kalender'},
    {figure:'Kemiskinan 2020-2024', value:'9,78% s.d. 9,03%', source:'BPS', year:'2020-2024', note:'Bulan Maret'},
    {figure:'Pengangguran 2020-2024', value:'4,94% s.d. 4,82%', source:'BPS', year:'2020-2024', note:'Bulan Februari'}
  ];

  return `
    <section class="page-header">
      <h1>Tentang StatIndo</h1>
      <p>Penyajian independen data statistik nasional Indonesia</p>
    </section>
    <section class="table-wrap">
      <h2>Sumber Data & Metodologi</h2>
      <table>
        <thead>
          <tr><th>Indikator</th><th>Nilai</th><th>Sumber</th><th>Tahun/Periode</th><th>Catatan</th></tr>
        </thead>
        <tbody>
          ${figures.map(f => `
            <tr>
              <td>${f.figure}</td>
              <td>${f.value}</td>
              <td>${f.source}</td>
              <td>${f.year}</td>
              <td>${f.note}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </section>
    <section class="about-info">
      <p><strong>Data terakhir diperbarui: November 2026</strong></p>
      <p class="disclaimer">StatIndo adalah penyajian independen angka publik Badan Pusat Statistik (BPS). Situs ini tidak berafiliasi dengan, disponsori, atau didukung oleh BPS. Semua angka diambil dari publikasi resmi BPS yang tersedia bagi publik. Untuk data terbaru dan detail metodologi, kunjungi bps.go.id.</p>
    </section>
  `;
}
