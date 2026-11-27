import { renderOverview, renderPopulation, renderEconomy, renderHealth, renderEducation, renderRegions, drawChart } from './views.js';
import { vietnamData } from './data.js';

const routes = {
  "": renderOverview,
  "overview": renderOverview,
  "population": renderPopulation,
  "economy": renderEconomy,
  "health": renderHealth,
  "education": renderEducation,
  "regions": renderRegions
};

let currentMetric = 'gdpPerCapita';

function router() {
  const hash = window.location.hash.replace('#/', '').replace('#', '') || 'overview';
  const renderFn = routes[hash] || renderOverview;
  
  const appElement = document.getElementById('appContent');
  if (appElement) {
    appElement.innerHTML = renderFn();
  }

  // Update document title dynamically based on view
  document.title = `Vietnam Stats - ${hash.charAt(0).toUpperCase() + hash.slice(1)}`;

  // Update nav active states
  document.querySelectorAll('nav a').forEach(link => {
    const href = link.getAttribute('href').replace('#/', '');
    if (href === hash || (hash === '' && href === '')) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

  // Handle page-specific logic and charts
  if (hash === 'population') {
    setTimeout(() => drawChart('statCanvas', 'line', 'population'), 50);
  } else if (hash === 'economy') {
    setTimeout(() => drawChart('statCanvas', 'line', currentMetric), 50);

    const btnGdp = document.getElementById('btnGdpPerCapita');
    const btnPop = document.getElementById('btnPopulation');

    if (btnGdp && btnPop) {
      btnGdp.addEventListener('click', () => {
        currentMetric = 'gdpPerCapita';
        btnGdp.classList.add('active');
        btnPop.classList.remove('active');
        drawChart('statCanvas', 'line', currentMetric);
      });

      btnPop.addEventListener('click', () => {
        currentMetric = 'population';
        btnPop.classList.add('active');
        btnGdp.classList.remove('active');
        drawChart('statCanvas', 'line', currentMetric);
      });
    }
  } else if (hash === 'regions') {
    const searchInput = document.getElementById('regionSearch');
    const tbody = document.getElementById('regionsTableBody');

    if (searchInput && tbody) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const filtered = vietnamData.regions.filter(r => 
          r.name.toLowerCase().includes(query) || 
          r.vietnamese.toLowerCase().includes(query) || 
          r.keySectors.toLowerCase().includes(query)
        );

        tbody.innerHTML = filtered.map(r => `
          <tr>
            <td><strong>${r.name}</strong></td>
            <td>${r.vietnamese}</td>
            <td>${r.population}</td>
            <td>${r.grdpPerCapita}</td>
            <td>${r.keySectors}</td>
          </tr>
        `).join('');
      });
    }
  }
}

window.addEventListener('hashchange', router);
window.addEventListener('DOMContentLoaded', router);
