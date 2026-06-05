/**
 * i18n minimalista. t(key, params) devuelve la cadena del idioma actual,
 * con interpolación de {placeholders}. setLocale() cambia el idioma activo.
 */

export const LANGS = ['en', 'es', 'fr', 'it'];

export const LANG_NAMES = {
  en: 'English',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
};

const LOCALES = { en: 'en-US', es: 'es-AR', fr: 'fr-FR', it: 'it-IT' };

const STRINGS = {
  en: {
    app_title:            'Wealth Tax Calculator',
    subtitle:             'When does taxing wealth raise less than letting it grow?',
    lang_label:           'Language',

    legend_wealth:        'Wealth',
    f_initial:            'Initial wealth',
    f_contribution:       'Annual contribution',
    f_return:             'Annual return',
    f_horizon:            'Horizon',
    u_years:              'years',
    legend_taxes:         'Taxes',
    f_income_tax:         'Tax on returns',
    f_wealth_tax:         'Wealth tax rate',
    f_exemption:          'Tax-free threshold',
    f_inflation:          'Inflation',
    f_inflation_hint:     '(0 = nominal values)',
    btn_reset:            'Reset',

    chart_wealth_title:       "Individual's wealth",
    chart_revenue_title:      "State's cumulative revenue",
    chart_composition_title:  'Where did the wealth go?',
    chart_composition_hint:   '(at the final year)',
    toggle_split:             'Break down by tax type',

    ds_total_state:       'Total collected by the State',
    ds_without_wt:        'Without wealth tax',
    ds_with_wt:           'With wealth tax',
    ds_rev_without_wt:    'Revenue without the tax',
    ds_rev_with_wt:       'Revenue with the tax',
    ds_final_wealth:      "Individual's final wealth",
    ds_income_tax_acc:    'Cumulative tax on returns',
    ds_wealth_tax_acc:    'Cumulative wealth tax',
    year:                 'Year {i}',
    crossing_line:        'Crossing year: {n}',

    s_crossing_label:     'Crossing point',
    s_crossing_year:      'Year {n}',
    s_crossing_none:      "Doesn't occur within the horizon",
    s_crossing_hint:      'From here on, letting the base grow raises more than the wealth tax.',
    s_reduction_label:    'Wealth reduction',
    s_reduction_hint:     '{pct} less for the individual at the final year.',
    s_revenue_label:      'Revenue: tax vs. letting it grow',
    s_revenue_hint_pos:   'The wealth tax raises more in total.',
    s_revenue_hint_neg:   'The wealth tax raises less than not applying it.',

    btn_copy:             '🔗 Copy link',
    btn_shorten:          'Shorten URL',
    btn_twitter:          'Share on X',
    msg_copied:           'Copied!',
    msg_shortening:       'Shortening…',
    msg_shorten_fail:     "Couldn't shorten; copied the full URL.",
    prompt_copy:          'Copy the link:',
    tweet_with_crossing:  'With these parameters, taxing wealth raises less than letting it grow from year {n} on. Try it:',
    tweet_without:        'I simulated the effect of a wealth tax on wealth and revenue. Try your own numbers:',

    footer_text:          "Simplified model for illustrative purposes. The wealth tax applies to wealth above the tax-free threshold, after adding each year's net return and contribution.",
  },

  es: {
    app_title:            'Calculadora de Impuesto al Patrimonio',
    subtitle:             '¿En qué momento gravar la riqueza recauda menos que dejarla crecer?',
    lang_label:           'Idioma',

    legend_wealth:        'Patrimonio',
    f_initial:            'Patrimonio inicial',
    f_contribution:       'Aporte anual',
    f_return:             'Rendimiento anual',
    f_horizon:            'Horizonte',
    u_years:              'años',
    legend_taxes:         'Impuestos',
    f_income_tax:         'Impuesto al rendimiento',
    f_wealth_tax:         'Tasa de impuesto al patrimonio',
    f_exemption:          'Mínimo no imponible',
    f_inflation:          'Inflación',
    f_inflation_hint:     '(0 = valores nominales)',
    btn_reset:            'Restablecer',

    chart_wealth_title:       'Patrimonio del individuo',
    chart_revenue_title:      'Recaudación acumulada del Estado',
    chart_composition_title:  '¿A dónde fue la riqueza?',
    chart_composition_hint:   '(al año final)',
    toggle_split:             'Desglosar por tipo de impuesto',

    ds_total_state:       'Total recaudado por el Estado',
    ds_without_wt:        'Sin impuesto al patrimonio',
    ds_with_wt:           'Con impuesto al patrimonio',
    ds_rev_without_wt:    'Recaudación sin impuesto',
    ds_rev_with_wt:       'Recaudación con impuesto',
    ds_final_wealth:      'Patrimonio final del individuo',
    ds_income_tax_acc:    'Imp. al rendimiento acumulado',
    ds_wealth_tax_acc:    'Impuesto al patrimonio acumulado',
    year:                 'Año {i}',
    crossing_line:        'Año de cruce: {n}',

    s_crossing_label:     'Punto de cruce',
    s_crossing_year:      'Año {n}',
    s_crossing_none:      'No ocurre en el horizonte',
    s_crossing_hint:      'A partir de aquí, dejar crecer la base recauda más que el impuesto al patrimonio.',
    s_reduction_label:    'Merma del patrimonio',
    s_reduction_hint:     '{pct} menos para el individuo al año final.',
    s_revenue_label:      'Recaudación: impuesto vs. dejar crecer',
    s_revenue_hint_pos:   'El impuesto al patrimonio recauda más en total.',
    s_revenue_hint_neg:   'El impuesto al patrimonio recauda menos que no haberlo aplicado.',

    btn_copy:             '🔗 Copiar enlace',
    btn_shorten:          'Acortar URL',
    btn_twitter:          'Compartir en X',
    msg_copied:           '¡Copiado!',
    msg_shortening:       'Acortando…',
    msg_shorten_fail:     'No se pudo acortar; copié la URL completa.',
    prompt_copy:          'Copiá el enlace:',
    tweet_with_crossing:  'Con estos parámetros, gravar la riqueza recauda menos que dejarla crecer a partir del año {n}. Probalo:',
    tweet_without:        'Simulé el efecto de un impuesto al patrimonio sobre la riqueza y la recaudación. Probá tus números:',

    footer_text:          'Modelo simplificado con fines ilustrativos. El impuesto al patrimonio se aplica sobre la riqueza que excede el mínimo no imponible, después de sumar el rendimiento neto y el aporte de cada año.',
  },

  fr: {
    app_title:            "Calculateur d'Impôt sur la Fortune",
    subtitle:             'À partir de quand taxer la fortune rapporte-t-il moins que la laisser croître ?',
    lang_label:           'Langue',

    legend_wealth:        'Patrimoine',
    f_initial:            'Patrimoine initial',
    f_contribution:       'Apport annuel',
    f_return:             'Rendement annuel',
    f_horizon:            'Horizon',
    u_years:              'ans',
    legend_taxes:         'Impôts',
    f_income_tax:         'Impôt sur le rendement',
    f_wealth_tax:         "Taux d'impôt sur la fortune",
    f_exemption:          "Seuil d'exonération",
    f_inflation:          'Inflation',
    f_inflation_hint:     '(0 = valeurs nominales)',
    btn_reset:            'Réinitialiser',

    chart_wealth_title:       "Patrimoine de l'individu",
    chart_revenue_title:      "Recettes cumulées de l'État",
    chart_composition_title:  'Où est passée la richesse ?',
    chart_composition_hint:   '(à l\'année finale)',
    toggle_split:             "Détailler par type d'impôt",

    ds_total_state:       "Total perçu par l'État",
    ds_without_wt:        'Sans impôt sur la fortune',
    ds_with_wt:           'Avec impôt sur la fortune',
    ds_rev_without_wt:    "Recettes sans l'impôt",
    ds_rev_with_wt:       "Recettes avec l'impôt",
    ds_final_wealth:      "Patrimoine final de l'individu",
    ds_income_tax_acc:    'Impôt sur le rendement cumulé',
    ds_wealth_tax_acc:    'Impôt sur la fortune cumulé',
    year:                 'Année {i}',
    crossing_line:        'Année de croisement : {n}',

    s_crossing_label:     'Point de croisement',
    s_crossing_year:      'Année {n}',
    s_crossing_none:      "Ne se produit pas dans l'horizon",
    s_crossing_hint:      "À partir d'ici, laisser croître la base rapporte plus que l'impôt sur la fortune.",
    s_reduction_label:    'Réduction du patrimoine',
    s_reduction_hint:     "{pct} de moins pour l'individu à l'année finale.",
    s_revenue_label:      'Recettes : impôt vs. laisser croître',
    s_revenue_hint_pos:   "L'impôt sur la fortune rapporte plus au total.",
    s_revenue_hint_neg:   "L'impôt sur la fortune rapporte moins que de ne pas l'appliquer.",

    btn_copy:             '🔗 Copier le lien',
    btn_shorten:          "Raccourcir l'URL",
    btn_twitter:          'Partager sur X',
    msg_copied:           'Copié !',
    msg_shortening:       'Raccourcissement…',
    msg_shorten_fail:     'Impossible de raccourcir ; URL complète copiée.',
    prompt_copy:          'Copiez le lien :',
    tweet_with_crossing:  "Avec ces paramètres, taxer la fortune rapporte moins que la laisser croître à partir de l'année {n}. Essayez :",
    tweet_without:        "J'ai simulé l'effet d'un impôt sur la fortune sur la richesse et les recettes. Essayez vos chiffres :",

    footer_text:          "Modèle simplifié à but illustratif. L'impôt sur la fortune s'applique à la richesse dépassant le seuil d'exonération, après ajout du rendement net et de l'apport de chaque année.",
  },

  it: {
    app_title:            'Calcolatore di Imposta Patrimoniale',
    subtitle:             'Quando tassare la ricchezza rende meno che lasciarla crescere?',
    lang_label:           'Lingua',

    legend_wealth:        'Patrimonio',
    f_initial:            'Patrimonio iniziale',
    f_contribution:       'Contributo annuo',
    f_return:             'Rendimento annuo',
    f_horizon:            'Orizzonte',
    u_years:              'anni',
    legend_taxes:         'Imposte',
    f_income_tax:         'Imposta sul rendimento',
    f_wealth_tax:         'Aliquota imposta patrimoniale',
    f_exemption:          'Minimo esente',
    f_inflation:          'Inflazione',
    f_inflation_hint:     '(0 = valori nominali)',
    btn_reset:            'Reimposta',

    chart_wealth_title:       "Patrimonio dell'individuo",
    chart_revenue_title:      'Gettito cumulato dello Stato',
    chart_composition_title:  'Dove è finita la ricchezza?',
    chart_composition_hint:   "(all'anno finale)",
    toggle_split:             'Suddividi per tipo di imposta',

    ds_total_state:       'Totale riscosso dallo Stato',
    ds_without_wt:        'Senza imposta patrimoniale',
    ds_with_wt:           'Con imposta patrimoniale',
    ds_rev_without_wt:    'Gettito senza imposta',
    ds_rev_with_wt:       'Gettito con imposta',
    ds_final_wealth:      "Patrimonio finale dell'individuo",
    ds_income_tax_acc:    'Imposta sul rendimento cumulata',
    ds_wealth_tax_acc:    'Imposta patrimoniale cumulata',
    year:                 'Anno {i}',
    crossing_line:        'Anno di pareggio: {n}',

    s_crossing_label:     'Punto di pareggio',
    s_crossing_year:      'Anno {n}',
    s_crossing_none:      "Non si verifica nell'orizzonte",
    s_crossing_hint:      'Da qui in poi, lasciar crescere la base rende più dell\'imposta patrimoniale.',
    s_reduction_label:    'Riduzione del patrimonio',
    s_reduction_hint:     "{pct} in meno per l'individuo all'anno finale.",
    s_revenue_label:      'Gettito: imposta vs. lasciar crescere',
    s_revenue_hint_pos:   "L'imposta patrimoniale rende di più in totale.",
    s_revenue_hint_neg:   "L'imposta patrimoniale rende meno che non applicarla.",

    btn_copy:             '🔗 Copia link',
    btn_shorten:          'Accorcia URL',
    btn_twitter:          'Condividi su X',
    msg_copied:           'Copiato!',
    msg_shortening:       'Accorciamento…',
    msg_shorten_fail:     "Impossibile accorciare; copiato l'URL completo.",
    prompt_copy:          'Copia il link:',
    tweet_with_crossing:  "Con questi parametri, tassare la ricchezza rende meno che lasciarla crescere dall'anno {n}. Provalo:",
    tweet_without:        "Ho simulato l'effetto di un'imposta patrimoniale su ricchezza e gettito. Prova i tuoi numeri:",

    footer_text:          "Modello semplificato a scopo illustrativo. L'imposta patrimoniale si applica alla ricchezza che supera il minimo esente, dopo aver aggiunto il rendimento netto e il contributo di ogni anno.",
  },
};

let current = 'es';

/** Devuelve un idioma soportado a partir del navegador, o 'en' por defecto. */
export function detectLang() {
  const nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return LANGS.includes(nav) ? nav : 'en';
}

export function setLocale(lang) {
  current = STRINGS[lang] ? lang : 'en';
  return current;
}

export function getLang() {
  return current;
}

export function getLocale(lang = current) {
  return LOCALES[lang] || 'en-US';
}

export function t(key, params) {
  const dict = STRINGS[current] || STRINGS.en;
  let s = dict[key] ?? STRINGS.en[key] ?? key;
  if (params) {
    for (const [k, v] of Object.entries(params)) {
      s = s.replaceAll('{' + k + '}', v);
    }
  }
  return s;
}
