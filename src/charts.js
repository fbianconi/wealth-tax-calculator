/** Gestión de los 3 charts de Chart.js. Cada función crea o actualiza su chart. */

import { t } from './i18n.js';

const COLORES = {
  sinWT:     '#2563eb',
  conWT:     '#dc2626',
  recSin:    '#16a34a',
  recCon:    '#ea580c',
  capital:   '#2563eb',
  rendGrav:  '#16a34a',
  wtBar:     '#dc2626',
};

let chartPatrimonio = null;
let chartRecaudacion = null;
let chartComposicion = null;

function fmtM(v) {
  if (Math.abs(v) >= 1_000_000) return (v / 1_000_000).toFixed(1) + 'M';
  if (Math.abs(v) >= 1_000)     return (v / 1_000).toFixed(0) + 'k';
  return v.toFixed(0);
}

function labels(n) {
  return Array.from({ length: n + 1 }, (_, i) => t('year', { i }));
}

/** Línea vertical punteada que marca el año de cruce. {} si no hay cruce. */
function anotacionCruce(anoCruce) {
  if (anoCruce === null || anoCruce === undefined) return {};
  return {
    cruce: {
      type: 'line',
      scaleID: 'x',
      value: anoCruce,
      borderColor: '#f59e0b',
      borderWidth: 2,
      borderDash: [6, 3],
      label: {
        content: t('crossing_line', { n: anoCruce }),
        display: true,
        position: 'start',
        backgroundColor: '#f59e0b',
        color: '#000',
        font: { size: 11 },
      },
    },
  };
}

export function renderPatrimonio(sinWT, conWT) {
  const ctx = document.getElementById('chartPatrimonio').getContext('2d');
  const n   = sinWT.length - 1;

  const datasets = [
    {
      label: t('ds_without_wt'),
      data:  sinWT.map(d => d.balance),
      borderColor: COLORES.sinWT,
      backgroundColor: 'rgba(37,99,235,0.08)',
      fill: true,
      tension: 0.3,
      pointRadius: 0,
    },
    {
      label: t('ds_with_wt'),
      data:  conWT.map(d => d.balance),
      borderColor: COLORES.conWT,
      backgroundColor: 'rgba(220,38,38,0.08)',
      fill: true,
      tension: 0.3,
      pointRadius: 0,
    },
  ];

  if (chartPatrimonio) {
    chartPatrimonio.data.labels   = labels(n);
    chartPatrimonio.data.datasets = datasets;
    chartPatrimonio.update();
    return;
  }

  chartPatrimonio = new Chart(ctx, {
    type: 'line',
    data: { labels: labels(n), datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: $${fmtM(ctx.raw)}`,
          },
        },
      },
      scales: {
        y: {
          ticks: { callback: v => '$' + fmtM(v) },
        },
      },
    },
  });
}

export function renderRecaudacion(sinWT, conWT, anoCruce) {
  const ctx = document.getElementById('chartRecaudacion').getContext('2d');
  const n   = sinWT.length - 1;

  const datasets = [
    {
      label: t('ds_rev_without_wt'),
      data:  sinWT.map(d => d.recaudacionAcum),
      borderColor: COLORES.recSin,
      backgroundColor: 'rgba(22,163,74,0.08)',
      fill: true,
      tension: 0.3,
      pointRadius: 0,
    },
    {
      label: t('ds_rev_with_wt'),
      data:  conWT.map(d => d.recaudacionAcum),
      borderColor: COLORES.recCon,
      backgroundColor: 'rgba(234,88,12,0.08)',
      fill: true,
      tension: 0.3,
      pointRadius: 0,
    },
  ];

  const annotations = anotacionCruce(anoCruce);

  if (chartRecaudacion) {
    chartRecaudacion.data.labels   = labels(n);
    chartRecaudacion.data.datasets = datasets;
    if (chartRecaudacion.options.plugins.annotation) {
      chartRecaudacion.options.plugins.annotation.annotations = annotations;
    }
    chartRecaudacion.update();
    return;
  }

  chartRecaudacion = new Chart(ctx, {
    type: 'line',
    data: { labels: labels(n), datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: $${fmtM(ctx.raw)}`,
          },
        },
        annotation: { annotations },
      },
      scales: {
        y: { ticks: { callback: v => '$' + fmtM(v) } },
      },
    },
  });
}

export function renderComposicion(sinWT, conWT, desglosar = true) {
  const ctx = document.getElementById('chartComposicion').getContext('2d');
  const n   = sinWT.length - 1;

  // Composición al final de cada escenario, en barras apiladas. Cada barra
  // muestra a dónde fue la riqueza generada: al individuo, al fisco por
  // impuesto al rendimiento, y al fisco por wealth tax.
  const escenarios = [t('ds_without_wt'), t('ds_with_wt')];

  const datasets = [
    {
      label: t('ds_final_wealth'),
      data: [sinWT[n].balance, conWT[n].balance],
      backgroundColor: COLORES.capital,
    },
  ];

  if (desglosar) {
    datasets.push(
      {
        label: t('ds_income_tax_acc'),
        data: [sinWT[n].impRendAcum, conWT[n].impRendAcum],
        backgroundColor: COLORES.rendGrav,
      },
      {
        label: t('ds_wealth_tax_acc'),
        data: [sinWT[n].wtAcum, conWT[n].wtAcum],
        backgroundColor: COLORES.wtBar,
      },
    );
  } else {
    // Una sola barra con la recaudación total, sin separar por tipo.
    datasets.push({
      label: t('ds_total_state'),
      data: [sinWT[n].recaudacionAcum, conWT[n].recaudacionAcum],
      backgroundColor: COLORES.recCon,
    });
  }

  if (chartComposicion) {
    chartComposicion.data.labels   = escenarios;
    chartComposicion.data.datasets = datasets;
    chartComposicion.update();
    return;
  }

  chartComposicion = new Chart(ctx, {
    type: 'bar',
    data: { labels: escenarios, datasets },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: $${fmtM(ctx.raw)}`,
          },
        },
      },
      scales: {
        x: { stacked: true },
        y: { stacked: true, ticks: { callback: v => '$' + fmtM(v) } },
      },
    },
  });
}

export function destroyAll() {
  [chartPatrimonio, chartRecaudacion, chartComposicion].forEach(c => c?.destroy());
  chartPatrimonio = chartRecaudacion = chartComposicion = null;
}
