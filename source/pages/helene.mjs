/* Hélène et le studio : ouverture « nom en très grand, portrait », sa façon de travailler, ses gestes, le studio, fin. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'helene', fichier: 'helene', imagePartage: 'helene-portrait-784.webp' };

const gestes = [
  ['geste-rouleau', 'Le rouleau à cubes en bois sur la jambe'],
  ['geste-ventre', 'Modelage du ventre aux mains'],
  ['geste-moxa', 'Le bâton de moxa tenu au-dessus de la nuque'],
  ['geste-rouleau-long', 'Le long rouleau de bois sur la jambe'],
  ['moxa', 'Le moxa d\'armoise chauffe doucement un point du dos'],
];

export default (c) => html`
<section class="page-ouverture ouverture-helene" id="debut">
  <div class="ouverture-helene-texte">
    <p class="helene-sous" data-ouverture-suite>${c.t('helene.sous')}</p>
    <h1 class="helene-nom"><span class="ligne">${c.t('helene.titre')}</span></h1>
    <p data-ouverture-suite>${c.t('helene.texte')}</p>
    <p class="ouverture-actions" data-ouverture-suite>
      ${c.lien('contact', { ancre: 'reserver', classe: 'bouton', texte: c.t('helene.action'), attrs: 'data-action-principale' })}
      <span class="ouverture-info" data-info-cle>${c.t('helene.info')}</span>
    </p>
  </div>
  ${c.media({ nom: 'helene-portrait', alt: c.s('helene.alt'), cadrage: '50% 30%', priorite: true, classe: 'ouverture-helene-photo', sizes: '(max-width: 760px) 60vw, 26vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="8"' })}
</section>

<section class="helene-facon fond-argile" id="facon">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('helene.facon')}</h2>
    <div class="etapes" data-effet="etapes">
      <span class="etapes-trait" aria-hidden="true"></span>
      <ol>
        ${[1, 2, 3].map((n) => html`<li><span class="etape-num" aria-hidden="true">${n}</span><h3>${c.t(`helene.etape${n}`)}</h3><p>${c.t(`helene.etape${n}Texte`)}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="helene-gestes" id="gestes">
  <div class="conteneur helene-gestes-tete">
    <div>
      <h2 data-anime="lignes">${c.t('helene.gestesTitre')}</h2>
      <p data-anime class="helene-gestes-accroche">${c.t('helene.gestesTexte')}</p>
    </div>
    <div data-anime>
      <h3>${c.t('helene.parcoursTitre')}</h3>
      <p>${c.t('helene.parcoursTexte')}</p>
    </div>
  </div>
  <div class="gestes-piste" data-galerie data-effet="gestes" tabindex="0" role="region" aria-label="${c.s('helene.gestesTitre')}">
    ${gestes.map(([nom, alt]) => c.media({ nom, alt, classe: 'geste', sizes: '(max-width: 760px) 60vw, 22vw' }))}
  </div>
</section>

<section class="helene-studio fond-argile" id="studio">
  ${c.media({ nom: 'studio-salle', alt: c.s('helene.altStudio'), classe: 'helene-studio-photo', sizes: '(max-width: 760px) 80vw, 34vw', attrs: 'data-anime="rideau"' })}
  <div>
    <h2 data-anime="lignes">${c.t('helene.studioTitre')}</h2>
    <p data-anime>${c.t('helene.studioTexte')}</p>
    <p data-anime>${c.lien('contact', { classe: 'lien-fleche', texte: c.t('accueil.studio.lien') })}</p>
  </div>
</section>

<section class="helene-fin" id="suite">
  <div class="conteneur helene-fin-panneau">
    <div class="helene-fin-tete">
      <h2 data-anime="lignes">${c.t('helene.finTitre')}</h2>
      <p data-anime>${c.t('helene.finTexte')}</p>
    </div>
    <ul class="helene-fin-soins" data-anime="cascade">
      ${c.donnees.soins.soins.map((s) => html`<li>${c.lien('soins', { ancre: s.id, texte: html`<span class="pill-nom">${s.nom}</span><span class="pill-detail">${s.formules[0].duree} · ${s.formules[0].prix}</span>` })}</li>`)}
    </ul>
  </div>
</section>
`;
