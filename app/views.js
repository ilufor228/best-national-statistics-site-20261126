import { vietnamData } from './data.js';

export function renderOverview() {
  const m = vietnamData.metrics;
  return `
    <div class="view-container">
      <div class="section-header">
        <h2>${vietnamData.sections.overview.title}</h2>
        <p>${vietnamData.sections.overview.subtitle}</p>
      </div>
      <div class="cards-grid">
        <div class="stat-card">
          <div class="label">${m.population.label}</div>
          <div class="value">${m.population.value}</div>
          <div class="desc">${m.population.description} (${m.population.year})</div>
        </div>
        <div class="stat-card">
          <div class="label">${m.gdp.label}</div>
          <div class="value">${m.gdp.value}</div>
          <div class="desc">${m.gdp.description} (${m.gdp.year})</div>
        </div>
        <div class="stat-card">
          <div class="label">${m.gdpPerCapita.label}</div>
          <div class="value">${m.gdpPerCapita.value}</div>
          <div class="desc">${m.gdpPerCapita.description} (${m.gdpPerCapita.year})</div>
        </div>
        <div class="stat-card">
          <div class="label">${m.gdpGrowth.label}</div>
          <div class="value">${m.gdpGrowth.value}</div>
          <div class="desc">${m.gdpGrowth.description} (${m.gdpGrowth.year})</div>
        </div>
        <div class="stat-card">
          <div class="label">${m.exports.label}</div>
          <div class="value">${m.exports.value}</div>
          <div class="desc">${m.exports.description} (${m.exports.year})</div>
        </div>
        <div class="stat-card">
          <div class="label">${m.urbanShare.label}</div>
          <div class="value">${m.urbanShare.value}</div>
          <div class="desc">${m.urbanShare.description} (${m.urbanShare.year})</div>
        </div>
      </div>
    </div>
  `;
}

export function renderPopulation() {
  const m = vietnamData.metrics;
  return `
    <div class="view-container">
      <div class="section-header">
        <h2>${vietnamData.sections.population.title}</h2>
        <p>${vietnamData.sections.population.subtitle}</p>
      </div>
      <div class="cards-grid">
        <div class="stat-card">
          <div class="label">${m.population.label}</div>
          <div class="value">${m.population.value}</div>
          <div class="desc">${m.population.description}</div>
        </div>
        <div class="stat-card">
          <div class="label">${m.urbanShare.label}</div>
          <div class="value">${m.urbanShare.value}</div>
          <div class="desc">${m.urbanShare.description}</div>
        </div>
        <div class="stat-card">
          <div class="label">Life Expectancy</div>
          <div class="value">${m.lifeExpectancy.value}</div>
          <div class="desc">${m.lifeExpectancy.description}</div>
        </div>
      </div>
      <div class="chart-section">
        <div class="chart-header">
          <div>
            <h3>Population Trend (2015–2024)</h3>
            <p>Historical resident population in millions</p>
          </div>
        </div>
        <div class="canvas-wrapper">
          <canvas id="statCanvas"></canvas>
        </div>
      </div>
    </div>
  `;
}

export function renderEconomy() {
  const m = vietnamData.metrics;
  return `
    <div class="view-container">
      <div class="section-header">
        <h2>${vietnamData.sections.economy.title}</h2>
        <p>${vietnamData.sections.economy.subtitle}</p>
      </div>
      <div class="cards-grid">
        <div class="stat-card">
          <div class="label">${m.gdp.label}</div>
          <div class="value">${m.gdp.value}</div>
          <div class="desc">${m.gdp.description}</div>
        </div>
        <div class="stat-card">
          <div class="label">${m.gdpPerCapita.label}</div>
          <div class="value">${m.gdpPerCapita.value}</div>
          <div class="desc">${m.gdpPerCapita.description}</div>
        </div>
        <div class="stat-card">
          <div class="label">${m.gdpGrowth.label}</div>
          <div class="value">${m.gdpGrowth.value}</div>
          <div class="desc">${m.gdpGrowth.description}</div>
        </div>
        <div class="stat-card">
          <div class="label">${m.exports.label}</div>
          <div class="value">${m.exports.value}</div>
          <div class="desc">${m.exports.description}</div>
        </div>
      </div>
      <div class="chart-section">
        <div class="chart-header">
          <div>
            <h3>Economic Indicators Over Time</h3>
            <p>Switch between GDP per Capita ($) and Population (M)</p>
          </div>
          <div class="chart-controls">
            <button class="btn active" id="btnGdpPerCapita">GDP per Capita ($)</button>
            <button class="btn" id="btnPopulation">Population (M)</button>
          </div>
        </div>
        <div class="canvas-wrapper">
          <canvas id="statCanvas"></canvas>
        </div>
      </div>
    </div>
  `;
}

export function renderHealth() {
  const m = vietnamData.metrics;
  return `
    <div class="view-container">
      <div class="section-header">
        <h2>${vietnamData.sections.health.title}</h2>
        <p>${vietnamData.sections.health.subtitle}</p>
      </div>
      <div class="cards-grid">
        <div class="stat-card">
          <div class="label">${m.lifeExpectancy.label}</div>
          <div class="value">${m.lifeExpectancy.value}</div>
          <div class="desc">${m.lifeExpectancy.description}</div>
        </div>
        <div class="stat-card">
          <div class="label">Universal Coverage</div>
          <div class="value">93.2%</div>
          <div class="desc">Health insurance coverage rate</div>
        </div>
        <div class="stat-card">
          <div class="label">Physicians</div>
          <div class="value">12.5</div>
          <div class="desc">Per 10,000 population</div>
        </div>
      </div>
    </div>
  `;
}

export function renderEducation() {
  const m = vietnamData.metrics;
  return `
    <div class="view-container">
      <div class="section-header">
        <h2>${vietnamData.sections.education.title}</h2>
        <p>${vietnamData.sections.education.subtitle}</p>
      </div>
      <div class="cards-grid">
        <div class="stat-card">
          <div class="label">${m.literacy.label}</div>
          <div class="value">${m.literacy.value}</div>
          <div class="desc">${m.literacy.description}</div>
        </div>
        <div class="stat-card">
          <div class="label">${m.internetUsers.label}</div>
          <div class="value">${m.internetUsers.value}</div>
          <div class="desc">${m.internetUsers.description}</div>
        </div>
        <div class="stat-card">
          <div class="label">School Enrollment</div>
          <div class="value">98.1%</div>
          <div class="desc">Primary net enrollment rate</div>
        </div>
      </div>
    </div>
  `;
}

export function renderRegions() {
  const regions = vietnamData.regions;
  return `
    <div class="view-container">
      <div class="section-header">
        <h2>${vietnamData.sections.regions.title}</h2>
        <p>${vietnamData.sections.regions.subtitle}</p>
      </div>
      <div class="table-section">
        <div class="table-controls">
          <input type="text" id="regionSearch" class="search-input" placeholder="Search regions by name or sector..." />
        </div>
        <div class="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Region Name</th>
                <th>Vietnamese</th>
                <th>Population</th>
                <th>GRDP per Capita</th>
                <th>Key Sectors</th>
              </tr>
            </thead>
            <tbody id="regionsTableBody">
              ${regions.map(r => `
                <tr>
                  <td><strong>${r.name}</strong></td>
                  <td>${r.vietnamese}</td>
                  <td>${r.population}</td>
                  <td>${r.grdpPerCapita}</td>
                  <td>${r.keySectors}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;
}

export function drawChart(canvasId, type = 'line', metricKey = 'gdpPerCapita') {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;
  ctx.scale(dpr, dpr);

  const width = rect.width;
  const height = rect.height;

  ctx.clearRect(0, 0, width, height);

  const data = vietnamData.yearlySeries;
  const values = data.map(d => d[metricKey]);
  const labels = data.map(d => d.year.toString());

  const maxVal = Math.max(...values) * 1.1;
  const minVal = 0;

  const padding = 40;
  const chartWidth = width - padding * 2;
  const chartHeight = height - padding * 2;

  // Draw axes
  ctx.strokeStyle = '#e2e8f0';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, height - padding);
  ctx.lineTo(width - padding, height - padding);
  ctx.stroke();

  // Draw grid lines
  const gridSteps = 4;
  ctx.fillStyle = '#64748b';
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'right';

  for (let i = 0; i <= gridSteps; i++) {
    const y = padding + (chartHeight / gridSteps) * i;
    const val = maxVal - (maxVal / gridSteps) * i;
    ctx.fillText(val >= 1000 ? (val / 1000).toFixed(1) + 'k' : val.toFixed(1), padding - 8, y + 4);

    if (i > 0 && i < gridSteps) {
      ctx.strokeStyle = '#f1f5f9';
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }
  }

  const stepX = chartWidth / (data.length - 1);

  // Draw data points & lines/bars
  if (type === 'line') {
    ctx.strokeStyle = '#da251d';
    ctx.lineWidth = 3;
    ctx.beginPath();
    data.forEach((d, i) => {
      const x = padding + i * stepX;
      const y = height - padding - (d[metricKey] / maxVal) * chartHeight;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Points
    data.forEach((d, i) => {
      const x = padding + i * stepX;
      const y = height - padding - (d[metricKey] / maxVal) * chartHeight;
      ctx.fillStyle = '#ffffff';
      ctx.strokeStyle = '#da251d';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
  }

  // X axis labels
  ctx.fillStyle = '#64748b';
  ctx.textAlign = 'center';
  data.forEach((d, i) => {
    const x = padding + i * stepX;
    ctx.fillText(d.year, x, height - padding + 20);
  });
}
