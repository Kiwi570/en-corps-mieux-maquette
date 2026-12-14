/* Plan simplifié de Toulouse à Lacroix-Falgarde (accueil et contact). Lieux réels : dessinés, jamais générés. */
import { html, brut } from '../../outils/gabarit.mjs';

export const carteStudio = (c, cle, effet = 'trajet', attrs = '') => html`
<div class="carte-trajet" data-effet="${effet}"${brut(attrs ? ' ' + attrs : '')}>
  <svg viewBox="0 0 400 300" aria-hidden="true">
    <g class="carte-relief"><path d="M-20 120 C60 90 110 140 170 118 S300 70 420 104"/><path d="M-20 170 C50 150 120 196 190 170 S320 130 420 160"/><path d="M-20 222 C70 200 130 250 210 226 S330 196 420 214"/><path d="M-20 270 C80 254 150 296 230 274 S340 250 420 266"/><path d="M-20 66 C70 40 140 84 200 60 S320 20 420 48"/></g>
    <path class="carte-ville-zone" d="M196 18 C222 2 270 6 284 30 C298 54 280 82 252 86 C222 90 190 78 184 56 C180 40 184 26 196 18 Z"/>
    <g class="carte-routes"><path d="M236 44 L120 0"/><path d="M236 44 L400 20"/><path d="M236 44 L330 0"/><path d="M252 246 L400 262"/><path d="M252 246 L220 300"/><path d="M214 180 L60 160"/></g>
    <path class="carte-riviere" d="M40 300 C80 250 120 230 150 200 S200 120 230 40 L250 0"/>
    <path class="carte-riviere-reflet" d="M40 300 C80 250 120 230 150 200 S200 120 230 40 L250 0"/>
    <path class="carte-riviere carte-riviere--fine" d="M300 300 C290 260 270 240 240 225 S175 215 160 195"/>
    <path class="carte-route" d="M236 44 C246 90 236 140 214 180 S222 232 252 246"/>
    <circle class="carte-ville" cx="236" cy="44" r="7"/>
    <circle class="carte-onde" cx="252" cy="246" r="10"/>
    <circle class="carte-studio" cx="252" cy="246" r="8"/>
  </svg>
  <span class="carte-etiquette carte-etiquette--toulouse">${c.t(`${cle}.toulouse`)}</span>
  <span class="carte-etiquette carte-etiquette--lacroix">${c.t(`${cle}.lacroix`)}</span>
  <span class="carte-etiquette carte-etiquette--garonne">${c.t(`${cle}.garonne`)}</span>
  <p class="visuellement-cache">${c.t(`${cle}.carte`)}</p>
</div>`;

