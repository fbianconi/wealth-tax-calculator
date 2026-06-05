import { simular, DEFAULTS } from './model.js';
import {
  renderPatrimonio,
  renderRecaudacion,
  renderComposicion,
} from './charts.js';
import {
  t, setLocale, getLocale, getLang, detectLang, LANGS, LANG_NAMES,
} from './i18n.js';

// El plugin de anotaciones (UMD) se expone como global; lo registramos.
if (window['chartjs-plugin-annotation']) {
  Chart.register(window['chartjs-plugin-annotation']);
}

// Claves de estado, en el orden del formulario. Son cortas a propósito para
// que el query string quede compacto y compartible.
const KEYS = ['p0', 'c', 'r', 'n', 'wt', 'ex', 'gt', 'infl'];

// Campos monetarios: se muestran con separadores de miles del locale activo.
const MONEY = new Set(['p0', 'c', 'ex']);

const form        = document.getElementById('form');
const summary     = document.getElementById('summary');
const splitToggle = document.getElementById('splitToggle');

// Vista del gráfico de composición: desglosar por tipo de impuesto o no.
let desglosar = true;

// Formateadores dependientes del idioma; se reconstruyen en aplicarIdioma().
let grupos, fmtMoney, fmtPct;

function reconstruirFormateadores() {
  const loc = getLocale();
  grupos   = new Intl.NumberFormat(loc, { maximumFractionDigits: 0 });
  fmtMoney = new Intl.NumberFormat(loc, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
  fmtPct   = new Intl.NumberFormat(loc, { style: 'percent', maximumFractionDigits: 1 });
}

/* ───────────────────────── Estado ↔ URL ───────────────────────── */

function leerEstadoDeURL() {
  const params = new URLSearchParams(location.search);
  const estado = { ...DEFAULTS };
  for (const k of KEYS) {
    if (params.has(k)) {
      const v = Number(params.get(k));
      if (Number.isFinite(v)) estado[k] = v;
    }
  }
  return estado;
}

/** Parsea el valor de un campo a número, ignorando separadores de miles. */
function parseCampo(k) {
  const raw = form.elements[k].value;
  if (MONEY.has(k)) {
    const limpio = raw.replace(/[^\d-]/g, '');   // quita separadores, "$", espacios
    const v = parseInt(limpio, 10);
    return Number.isFinite(v) ? v : DEFAULTS[k];
  }
  const v = Number(raw);
  return Number.isFinite(v) ? v : DEFAULTS[k];
}

function leerEstadoDeForm() {
  const estado = {};
  for (const k of KEYS) estado[k] = parseCampo(k);
  return estado;
}

function aplicarEstadoAForm(estado) {
  for (const k of KEYS) {
    form.elements[k].value = MONEY.has(k)
      ? grupos.format(estado[k])
      : estado[k];
  }
}

/** Reformatea un input monetario con separadores, conservando el cursor. */
function formatearMoneda(el) {
  const cursor      = el.selectionStart ?? el.value.length;
  const digitosPrev = el.value.slice(0, cursor).replace(/\D/g, '').length;
  const negativo    = el.value.trim().startsWith('-');
  const digitos     = el.value.replace(/\D/g, '');

  if (digitos === '') { el.value = ''; return; }

  el.value = (negativo ? '-' : '') + grupos.format(parseInt(digitos, 10));

  // Restaurar el cursor contando los mismos dígitos que había a su izquierda.
  let pos = 0, vistos = 0;
  while (pos < el.value.length && vistos < digitosPrev) {
    if (/\d/.test(el.value[pos])) vistos++;
    pos++;
  }
  el.setSelectionRange(pos, pos);
}

/**
 * Query string compartible: solo las claves que difieren del default, más el
 * idioma cuando el autor eligió uno distinto al que detectaría su navegador.
 */
function construirQuery(estado) {
  const params = new URLSearchParams();
  if (getLang() !== detectLang()) params.set('lang', getLang());
  if (!desglosar) params.set('split', '0');
  for (const k of KEYS) {
    if (Number(estado[k]) !== Number(DEFAULTS[k])) params.set(k, estado[k]);
  }
  return params.toString();
}

function sincronizarURL(estado) {
  const qs  = construirQuery(estado);
  history.replaceState(null, '', location.pathname + (qs ? '?' + qs : ''));
}

function urlCompleta(estado) {
  const qs = construirQuery(estado);
  return location.origin + location.pathname + (qs ? '?' + qs : '');
}

/* ───────────────────────── Resumen ───────────────────────── */

function renderSummary(s) {
  const cruce = s.anoCruce !== null
    ? `<strong>${t('s_crossing_year', { n: s.anoCruce })}</strong>`
    : t('s_crossing_none');

  const gananciaPos = s.gananciaNetaEstado >= 0;

  // Ganancia/pérdida de recaudación relativa al escenario "dejar crecer".
  const gananciaRel = s.recaudacionFinalSin > 0
    ? s.gananciaNetaEstado / s.recaudacionFinalSin
    : 0;
  const gananciaRelStr = (gananciaRel > 0 ? '+' : '') + fmtPct.format(gananciaRel);

  summary.innerHTML = `
    <div class="card highlight">
      <span class="card-label">${t('s_crossing_label')}</span>
      <span class="card-value">${cruce}</span>
      <span class="card-hint">${t('s_crossing_hint')}</span>
    </div>
    <div class="card">
      <span class="card-label">${t('s_reduction_label')}</span>
      <span class="card-value">${fmtMoney.format(s.mermaFinal)}</span>
      <span class="card-hint">${t('s_reduction_hint', { pct: fmtPct.format(s.mermaRelativa) })}</span>
    </div>
    <div class="card ${gananciaPos ? 'pos' : 'neg'}">
      <span class="card-label">${t('s_revenue_label')}</span>
      <span class="card-value">${gananciaPos ? '+' : ''}${fmtMoney.format(s.gananciaNetaEstado)} <small class="card-pct">${gananciaRelStr}</small></span>
      <span class="card-hint">${gananciaPos ? t('s_revenue_hint_pos') : t('s_revenue_hint_neg')}</span>
    </div>
  `;
}

/* ───────────────────────── Loop principal ───────────────────────── */

function recalcular() {
  const estado = leerEstadoDeForm();
  const { sinWT, conWT, summary: s } = simular(estado);

  renderPatrimonio(sinWT, conWT);
  renderRecaudacion(sinWT, conWT, s.anoCruce);
  renderComposicion(sinWT, conWT, desglosar);
  renderSummary(s);

  sincronizarURL(estado);
  actualizarTwitter(estado, s);
}

/* ───────────────────────── Idioma ───────────────────────── */

const langSelect = document.getElementById('langSelect');

for (const code of LANGS) {
  const opt = document.createElement('option');
  opt.value = code;
  opt.textContent = LANG_NAMES[code];
  langSelect.appendChild(opt);
}

/** Traduce todos los nodos con data-i18n. */
function aplicarTraducciones() {
  for (const el of document.querySelectorAll('[data-i18n]')) {
    el.textContent = t(el.dataset.i18n);
  }
  document.title = t('app_title');
  document.documentElement.lang = getLang();
}

function aplicarIdioma(lang) {
  setLocale(lang);
  localStorage.setItem('lang', getLang());
  langSelect.value = getLang();
  reconstruirFormateadores();
  aplicarTraducciones();

  // Re-aplicar el formato monetario con los separadores del nuevo locale,
  // sin perder los valores cargados.
  const estado = leerEstadoDeForm();
  for (const k of MONEY) form.elements[k].value = grupos.format(estado[k]);

  recalcular();
}

langSelect.addEventListener('change', () => aplicarIdioma(langSelect.value));

/* ───────────────────────── Compartir ───────────────────────── */

const copyBtn    = document.getElementById('copyBtn');
const shortenBtn = document.getElementById('shortenBtn');
const twitterBtn = document.getElementById('twitterBtn');
const shareMsg   = document.getElementById('shareMsg');

function flashMsg(texto) {
  shareMsg.textContent = texto;
  clearTimeout(flashMsg._t);
  flashMsg._t = setTimeout(() => (shareMsg.textContent = ''), 2500);
}

async function copiar(texto) {
  try {
    await navigator.clipboard.writeText(texto);
    flashMsg(t('msg_copied'));
  } catch {
    prompt(t('prompt_copy'), texto);   // fallback sin permiso de clipboard
  }
}

copyBtn.addEventListener('click', () => copiar(urlCompleta(leerEstadoDeForm())));

shortenBtn.addEventListener('click', async () => {
  const larga = urlCompleta(leerEstadoDeForm());
  shareMsg.textContent = t('msg_shortening');
  try {
    const r = await fetch(
      'https://is.gd/create.php?format=json&url=' + encodeURIComponent(larga)
    );
    const data = await r.json();
    if (data.shorturl) {
      await copiar(data.shorturl);
    } else {
      throw new Error(data.errormessage || 'sin respuesta');
    }
  } catch {
    flashMsg(t('msg_shorten_fail'));
    copiar(larga);
  }
});

function actualizarTwitter(estado, s) {
  const texto = s.anoCruce !== null
    ? t('tweet_with_crossing', { n: s.anoCruce })
    : t('tweet_without');
  const url = urlCompleta(estado);
  twitterBtn.href =
    'https://twitter.com/intent/tweet?text=' + encodeURIComponent(texto) +
    '&url=' + encodeURIComponent(url);
}

/* ───────────────────────── Eventos ───────────────────────── */

// Reformatear los campos monetarios al teclear. El listener del propio campo
// corre antes que el del formulario (el target dispara antes que sus
// ancestros), así el recálculo global ya lee el valor normalizado.
for (const k of MONEY) {
  form.elements[k].addEventListener('input', e => formatearMoneda(e.target));
}

form.addEventListener('input', recalcular);

splitToggle.addEventListener('change', () => {
  desglosar = splitToggle.checked;
  recalcular();
});

document.getElementById('resetBtn').addEventListener('click', () => {
  aplicarEstadoAForm(DEFAULTS);
  recalcular();
});

/* ───────────────────────── Arranque ───────────────────────── */

// Estado inicial de la vista de composición (URL: split=0 → sin desglose).
desglosar = new URLSearchParams(location.search).get('split') !== '0';
splitToggle.checked = desglosar;

// Idioma inicial: URL > preferencia guardada > navegador.
const langInicial =
  new URLSearchParams(location.search).get('lang') ||
  localStorage.getItem('lang') ||
  detectLang();

setLocale(langInicial);
reconstruirFormateadores();
aplicarEstadoAForm(leerEstadoDeURL());
aplicarIdioma(getLang());
