/* Tarifs et cartes : ouverture « prix en très grand », tableau par soin, cartes de séances, bon cadeau, carte de fin. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'tarifs', fichier: 'tarifs', imagePartage: 'reflexo-pied-1168.webp' };

export default (c) => {
  const { soins } = c.donnees.soins;
  const cartes = soins.flatMap((s) => [s.carte, s.carte2].filter(Boolean).map((k) => ({ ...k, soin: s.nom })));
  return html`
<section class="page-ouverture ouverture-tarifs" id="debut">
  <div class="ouverture-tarifs-texte">
    <h1><span class="ligne">${c.t('tarifs.titre')}</span></h1>
    <p class="prix-geant" data-effet="prix-geant">
      <span class="visuellement-cache">${c.t('tarifs.de')} 35 € ${c.t('tarifs.a')} 120 €</span>
      <span class="pg-mot" aria-hidden="true">${c.t('tarifs.de')}</span>
      <span class="pg-nombre" data-final="35" aria-hidden="true">35</span><span class="pg-euro" aria-hidden="true">€</span>
      <span class="pg-fleche" aria-hidden="true">→</span>
      <span class="pg-nombre" data-final="120" aria-hidden="true">120</span><span class="pg-euro" aria-hidden="true">€</span>
    </p>
    <p data-ouverture-suite>${c.t('tarifs.texte')}</p>
    <p class="ouverture-actions" data-ouverture-suite>
      ${c.lien('contact', { ancre: 'reserver', classe: 'bouton', texte: c.t('commun.actionEntete'), attrs: 'data-action-principale' })}
      <span class="ouverture-info" data-info-cle>${c.t('tarifs.info')}</span>
    </p>
  </div>
  ${c.media({ nom: 'grok/huile-lin', alt: c.s('tarifs.altHuile'), priorite: true, classe: 'ouverture-tarifs-photo', sizes: '(max-width: 760px) 70vw, 34vw', attrs: 'data-iris-centre' })}
</section>

<section class="tarifs-tableau fond-argile" id="tableau">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('tarifs.tableau')}</h2>
    <div class="tarifs-liste" data-anime="cascade">
      ${soins.map((s) => html`<div class="tarif-soin">
        <div class="tarif-tete">
          ${s.image ? c.media({ nom: s.image, alt: '', classe: 'tarif-vignette', sizes: '64px', ratio: '1 / 1' }) : html`<span class="tarif-vignette tarif-vignette--jolt" aria-hidden="true"><i></i><i></i><i></i></span>`}
          <h3>${c.lien('soins', { ancre: s.id, texte: s.nom })}</h3>
        </div>
        <ul>${s.formules.map((f) => html`<li><span class="formule-nom">${f.nom}</span><span class="formule-duree">${f.duree}</span><span class="formule-prix" data-prix>${f.prix}</span></li>`)}</ul>
      </div>`)}
    </div>
  </div>
</section>

<section class="tarifs-cartes" id="cartes">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('tarifs.cartes')}</h2>
      <p data-anime>${c.t('tarifs.cartesTexte')}</p>
    </div>
    <ul class="cartes-liste" data-anime="cascade">
      ${cartes.map((k) => html`<li class="carte-seances">
        <p class="carte-soin">${k.soin}</p>
        <p class="carte-nom">${k.nom}</p>
        <p class="carte-prix" data-prix>${k.prix}</p>
        <p class="carte-avant">${c.t('accueil.cartes.avant')} <s>${k.avant}</s></p>
        <p class="carte-economie" data-effet="economie"><span class="economie-montant">−&nbsp;<span data-compteur="${k.economie}">${k.economie}</span>&nbsp;€</span> <span class="economie-mot">${c.t('accueil.cartes.economie')}</span></p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="tarifs-cadeau fond-argile" id="cadeau">
  <div class="conteneur tarifs-cadeau-grille">
    <button type="button" class="cadeau-vignette" data-ouvrir-bon aria-haspopup="dialog">
      ${c.media({ nom: 'bon-cadeau', alt: c.s('accueil.cadeau.alt'), classe: 'cadeau-image', sizes: '(max-width: 760px) 88vw, 480px', ratio: '2 / 1', attrs: 'data-anime="rideau"' })}
      <span class="cadeau-agrandir">${c.t('tarifs.cadeauAgrandir')}</span>
    </button>
    <div>
      <h2 data-anime="lignes">${c.t('tarifs.cadeauTitre')}</h2>
      <p data-anime>${c.t('tarifs.cadeauTexte')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'reserver', params: 'soin=cadeau', classe: 'bouton', texte: c.t('tarifs.cadeauAction') })}</p>
    </div>
  </div>
  <dialog class="visionneuse" data-visionneuse data-recouvrement aria-label="${c.s('accueil.cadeau.alt')}">
    <button type="button" class="visionneuse-fermer" data-fermer-bon>${c.t('commun.fermer')}</button>
    <img src="/assets/images/bon-cadeau-1280.webp" alt="${c.s('accueil.cadeau.alt')}" width="1280" height="640" loading="lazy">
  </dialog>
</section>

<section class="tarifs-fin" id="offrir">
  <div class="conteneur tarifs-fin-carte">
    ${c.media({ nom: 'reflexo-pied', alt: c.s('tarifs.altPied'), classe: 'tarifs-fin-photo', sizes: '(max-width: 760px) 88vw, 30vw', attrs: 'data-fx="zoom"' })}
    <div>
      <h2 data-anime="lignes">${c.t('tarifs.finTitre')}</h2>
      <p data-anime>${c.t('tarifs.finTexte')}</p>
      <p data-anime><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} · ${c.site.contact.telephone}</a></p>
    </div>
  </div>
</section>
`;
};
