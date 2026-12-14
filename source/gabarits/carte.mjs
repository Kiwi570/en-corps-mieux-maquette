/* Plan simplifié de Toulouse à Lacroix-Falgarde (accueil et contact). Lieux réels : dessinés, jamais générés. */
import { html, brut } from '../../outils/gabarit.mjs';

export const carteStudio = (c, cle, effet = 'trajet', attrs = '') => html`
<div class="carte-trajet" data-effet="${effet}"${brut(attrs ? ' ' + attrs : '')}>
  <svg viewBox="0 0 400 300" aria-hidden="true">
    <path class="carte-riviere" d="M40 300 C80 250 120 230 150 200 S200 120 230 40 L250 0"/>
    <path class="carte-riviere carte-riviere--fine" d="M300 300 C290 260 270 240 240 225 S175 215 160 195"/>
    <path class="carte-route" data-fx-trait d="M236 44 C246 90 236 140 214 180 S222 232 252 246"/>
    <circle class="carte-ville" cx="236" cy="44" r="7"/>
    <circle class="carte-onde" cx="252" cy="246" r="10"/>
    <circle class="carte-studio" cx="252" cy="246" r="8"/>
  </svg>
  <span class="carte-etiquette carte-etiquette--toulouse">${c.t(`${cle}.toulouse`)}</span>
  <span class="carte-etiquette carte-etiquette--lacroix">${c.t(`${cle}.lacroix`)}</span>
  <span class="carte-etiquette carte-etiquette--garonne">${c.t(`${cle}.garonne`)}</span>
  <p class="visuellement-cache">${c.t(`${cle}.carte`)}</p>
</div>`;

