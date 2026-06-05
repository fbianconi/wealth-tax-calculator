# Calculadora de Wealth Tax

Simulador de interés compuesto que compara dos escenarios sobre un mismo patrimonio:

- **Sin wealth tax** — el capital crece pagando solo impuesto al rendimiento.
- **Con wealth tax** — además se grava anualmente la riqueza que excede un mínimo no imponible.

Muestra, a lo largo del tiempo, el patrimonio del individuo y la recaudación acumulada del Estado en ambos casos, y detecta el **año de cruce**: el punto a partir del cual dejar crecer la base imponible recauda *más* que cobrar el wealth tax (porque una base más grande tributa más por rendimiento).

## Uso

Es 100 % estático (HTML + JS, Chart.js por CDN). Para verlo localmente necesitás servirlo por HTTP (los módulos ES no cargan con `file://`):

```bash
npx serve .
# o
python -m http.server
```

Luego abrí `http://localhost:8000` (o el puerto que indique).

## Compartir

El estado completo vive en el query string (`?p0=...&r=...`), así que cualquier configuración es un enlace. Los botones permiten:

- **Copiar enlace** — copia la URL con el estado actual.
- **Acortar URL** — usa [is.gd](https://is.gd) para un enlace corto.
- **Compartir en X** — abre el intent de Twitter/X con texto y enlace.

Solo se incluyen en la URL los parámetros que difieren de los valores por defecto, para que quede lo más corta posible.

## Deploy a GitHub Pages

No requiere build. Subí el repo y activá Pages apuntando a la raíz de la rama `main`.

## Archivos

| Archivo            | Rol                                                          |
| ------------------ | ----------------------------------------------------------- |
| `index.html`       | Estructura, formulario y carga de Chart.js.                 |
| `styles.css`       | Estilos.                                                     |
| `src/model.js`     | `simular()` — la simulación y el cálculo del año de cruce.   |
| `src/charts.js`    | Los tres gráficos (patrimonio, recaudación, composición).   |
| `src/main.js`      | Une todo: estado ↔ URL, resumen y compartir.                |

## Modelo

Para cada año `i` de `1..n`:

1. `rendimiento = balance · r`
2. `impuestoRendimiento = rendimiento · gt`
3. `balance += (rendimiento − impuestoRendimiento) + aporteAnual`
4. Si aplica wealth tax: `wealthTax = max(0, balance − mínimo) · wt`, y `balance −= wealthTax`
5. Con inflación > 0, los valores se deflactan a moneda real del año 0.

Es un modelo simplificado con fines ilustrativos.
