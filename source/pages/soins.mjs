/* Les soins : ouverture « grand titre puis bandeau », filtres par envie (gardés dans l'adresse), sept fiches, bande de fin. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'soins', fichier: 'soins', imagePartage: 'kobido-1168.webp' };

const jolt = (c) => html`
<figure class="jolt" data-effet="jolt" aria-label="${c.s('soins.jolt')}">
  <svg viewBox="0 0 300 400" aria-hidden="true">
    <path class="jolt-contour" d="M70 20 H230 Q246 20 246 38 V120 L212 380 Q210 392 198 392 H168 Q156 392 156 380 L150 160 L144 380 Q144 392 132 392 H102 Q90 392 88 380 L54 120 V38 Q54 20 70 20 Z"/>
    ${[0, 1, 2, 3, 4, 5].map((i) => html`<g class="jolt-chambre" style="--i:${i}"><rect x="${i < 2 ? 58 : 62 + (i - 2) * 4}" y="${330 - i * 58}" width="${i < 2 ? 184 : 176 - (i - 2) * 8}" height="48" rx="14"/></g>`)}
    <path class="jolt-jambes" d="M150 160 V392"/>
  </svg>
  <figcaption>${c.t('soins.jolt')}</figcaption>
</figure>`;

export default (c) => {
  const { soins, envies } = c.donnees.soins;
  return html`
<section class="page-ouverture ouverture-soins" id="debut">
  <div class="conteneur ouverture-soins-tete">
    <h1><span class="ligne">${c.t('soins.titre1')}</span> <span class="ligne">${c.t('soins.titre2')}</span></h1>
    <div class="ouverture-soins-cote">
      <p data-ouverture-suite>${c.t('soins.texte')}</p>
      <p class="ouverture-actions" data-ouverture-suite>
        ${c.lien('contact', { ancre: 'reserver', classe: 'bouton', texte: c.t('commun.actionEntete'), attrs: 'data-action-principale' })}
        <span class="ouverture-info" data-info-cle>${c.t('soins.info')}</span>
      </p>
    </div>
  </div>
  <div class="bande-soins" data-effet="bande-soins">
    ${c.media({ nom: 'kobido', alt: c.s('soins.altBande1'), priorite: true, classe: 'bande-photo', sizes: '(max-width: 760px) 50vw, 32vw', attrs: 'data-iris-centre' })}
    ${c.media({ nom: 'madero-coupe', alt: c.s('soins.altBande2'), priorite: true, classe: 'bande-photo', sizes: '(max-width: 760px) 50vw, 32vw' })}
    ${c.media({ nom: 'reflexo-cheville', alt: c.s('soins.altBande3'), priorite: true, classe: 'bande-photo', sizes: '(max-width: 760px) 50vw, 32vw' })}
  </div>
</section>

<section class="soins-liste fond-argile" id="liste">
  <div class="conteneur soins-grille">
    <aside class="soins-cote">
      <p class="soins-cote-titre" id="filtres-titre">${c.t('soins.filtres')}</p>
      <div class="filtres" role="group" aria-labelledby="filtres-titre" data-defile-doigt>
        ${envies.map((e, i) => html`<button type="button" class="filtre" data-envie="${e.id}" aria-pressed="${i === 0 ? 'true' : 'false'}">${e.nom}</button>`)}
      </div>
      <p class="filtres-nombre" aria-live="polite" data-nombre-modele="${c.s('soins.nombre')}">${c.t('soins.nombre', { n: soins.length })}</p>
      <nav class="soins-sommaire" aria-label="${c.s('soins.sommaire')}">
        <ol>${soins.map((s) => html`<li data-sommaire="${s.id}"><a href="#${s.id}"><span class="sommaire-nom">${s.nom}</span><span class="sommaire-detail">${s.formules[0].duree} · <span data-prix>${s.formules[0].prix}</span></span></a></li>`)}</ol>
      </nav>
    </aside>
    <div class="fiches-soins">
      ${soins.map((s, i) => html`<article class="fiche-soin${i % 2 ? ' fiche-soin--inverse' : ''}" id="${s.id}" data-envies="${s.envies.join(' ')}">
        ${s.image ? c.media({ nom: s.image, alt: s.alt, classe: 'fiche-soin-photo', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' }) : jolt(c)}
        <div class="fiche-soin-texte">
          <p class="fiche-soin-sous">${s.sous}</p>
          <h2>${s.nom}</h2>
          <p>${s.texte}</p>
          <p class="fiche-soin-zone"><strong>${c.t('soins.zone')}</strong> · ${s.zone}</p>
          <ul class="formules">
            ${s.formules.map((f) => html`<li><span class="formule-nom">${f.nom}</span><span class="formule-duree">${f.duree}</span><span class="formule-prix" data-prix>${f.prix}</span></li>`)}
          </ul>
          ${[s.carte, s.carte2].filter(Boolean).map((k) => html`<p class="fiche-soin-carte">${k.nom}&nbsp;: <strong data-prix>${k.prix}</strong> <span>au lieu de <s>${k.avant}</s></span></p>`)}
          <details class="fiche-soin-plus">
            <summary>${c.t('soins.deroule')} · ${c.t('soins.precautions')}</summary>
            <p>${s.deroule}</p>
            <p>${s.precautions || c.s('soins.precautionsVide')}</p>
          </details>
          ${c.lien('contact', { ancre: 'reserver', params: `soin=${s.id}`, classe: 'bouton', texte: html`${c.t('soins.reserver')} <span class="visuellement-cache">${s.nom}</span>` })}
        </div>
      </article>`)}
    </div>
  </div>
</section>

<section class="soins-fin" id="conseil">
  <div class="conteneur soins-fin-bande">
    <h2 data-anime="lignes">${c.t('soins.fin')}</h2>
    <p class="soins-fin-actions" data-anime>
      <a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} · ${c.site.contact.telephone}</a>
      <a class="bouton bouton--contour" href="${c.site.calendly}" target="_blank" rel="noopener">${c.t('commun.calendly')} <span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span></a>
    </p>
  </div>
</section>
`;
};
