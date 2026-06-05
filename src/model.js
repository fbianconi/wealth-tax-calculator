/**
 * simular(inputs) → { sinWT, conWT, summary }
 *
 * sinWT / conWT son arrays de longitud (n+1), índice = año (0..n).
 * Cada elemento del array:
 *   {
 *     year,
 *     balance,                 // patrimonio (real, deflactado si infl > 0)
 *     balanceNominal,
 *     rendimientoAnual,
 *     impuestoRendimiento,     // impuesto al rendimiento del año
 *     wealthTax,               // wealth tax del año
 *     impRendAcum,             // impuesto al rendimiento acumulado
 *     wtAcum,                  // wealth tax acumulado
 *     recaudacionAcum,         // impRendAcum + wtAcum (real)
 *     recaudacionAcumNominal,
 *   }
 *
 * summary: ver más abajo.
 */
export function simular({ p0, c, r, n, wt, ex, gt, infl = 0 }) {
  const rD   = r    / 100;
  const gtD  = gt   / 100;
  const wtD  = wt   / 100;
  const infD = infl / 100;

  function serieEscenario(aplicarWT) {
    const serie = [];
    let balance     = p0;
    let impRendAcum = 0;
    let wtAcum      = 0;

    serie.push({
      year: 0,
      balance,
      balanceNominal:         balance,
      rendimientoAnual:       0,
      impuestoRendimiento:    0,
      wealthTax:              0,
      impRendAcum:            0,
      wtAcum:                 0,
      recaudacionAcum:        0,
      recaudacionAcumNominal: 0,
    });

    for (let i = 1; i <= n; i++) {
      const rendimientoAnual    = balance * rD;
      const impuestoRendimiento = rendimientoAnual * gtD;
      const neto                = rendimientoAnual - impuestoRendimiento;
      balance += neto + c;

      const wealthTax = aplicarWT ? Math.max(0, balance - ex) * wtD : 0;
      balance -= wealthTax;

      impRendAcum += impuestoRendimiento;
      wtAcum      += wealthTax;
      const recaudacionAcum = impRendAcum + wtAcum;

      // deflactar a valores reales si hay inflación
      const factor = infD > 0 ? Math.pow(1 + infD, i) : 1;

      serie.push({
        year: i,
        balance:                balance / factor,
        balanceNominal:         balance,
        rendimientoAnual:       rendimientoAnual / factor,
        impuestoRendimiento:    impuestoRendimiento / factor,
        wealthTax:              wealthTax / factor,
        impRendAcum:            impRendAcum / factor,
        wtAcum:                 wtAcum / factor,
        recaudacionAcum:        recaudacionAcum / factor,
        recaudacionAcumNominal: recaudacionAcum,
      });
    }
    return serie;
  }

  const sinWT = serieEscenario(false);
  const conWT = serieEscenario(true);

  // Año de cruce: primer año donde la recaudación acumulada Con WT cae por
  // debajo de la Sin WT. A partir de ahí, NO haber cobrado wealth tax habría
  // dejado una base más grande que tributa más por rendimiento => más recaudación.
  let anoCruce = null;
  for (let i = 1; i <= n; i++) {
    if (conWT[i].recaudacionAcum < sinWT[i].recaudacionAcum) {
      anoCruce = i;
      break;
    }
  }

  const summary = {
    mermaFinal:          sinWT[n].balance - conWT[n].balance,
    mermaRelativa:       sinWT[n].balance > 0
                           ? (sinWT[n].balance - conWT[n].balance) / sinWT[n].balance
                           : 0,
    anoCruce,
    recaudacionFinalSin: sinWT[n].recaudacionAcum,
    recaudacionFinalCon: conWT[n].recaudacionAcum,
    // > 0: el wealth tax recaudó más en total. < 0: recaudó menos que dejar crecer.
    gananciaNetaEstado:  conWT[n].recaudacionAcum - sinWT[n].recaudacionAcum,
  };

  return { sinWT, conWT, summary };
}

/** Valores por defecto para los inputs del formulario */
export const DEFAULTS = {
  p0:   100_000,
  c:    5_000,
  r:    8,
  n:    30,
  wt:   1.25,
  ex:   100_000,
  gt:   15,
  infl: 3,
};
