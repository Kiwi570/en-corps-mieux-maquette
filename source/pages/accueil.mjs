/* Accueil d'En Corps Mieux by Ln. Plan : ouverture scindée, le moment (la coupe « De la peau au muscle »),
   Hélène, les cartes de séances, le Spring Studio, l'avis et le bon cadeau, le grand appel. */
import { html, brut } from '../../outils/gabarit.mjs';
import { carteStudio } from '../gabarits/carte.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'helene-debout-1080.webp' };

const couchesCoupe = ['peau', 'lymphe', 'tissus', 'fascia', 'muscle'];

export default (c) => {
  const S = Object.fromEntries(c.donnees.soins.soins.map((s) => [s.id, s]));
  const cartes = c.donnees.soins.soins.flatMap((s) => [s.carte, s.carte2].filter(Boolean).map((k) => ({ ...k, soin: s.nom, id: s.id })));
  return html`
<section class="ouverture-accueil" id="debut">
  <div class="ouverture-texte">
    <h1 class="titre-ouverture" data-anime="gsap"><span class="ligne">${c.t('accueil.hero.titre1')}</span> <span class="ligne">${c.t('accueil.hero.titre2')}</span></h1>
    <p class="ouverture-chapo" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="ouverture-actions" data-anime="gsap">
      ${c.lien('contact', { ancre: 'reserver', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      <span class="ouverture-info" data-info-cle>${c.t('accueil.hero.info')}</span>
    </p>
  </div>
  <div class="ouverture-visuel">
    <svg class="ondes" viewBox="-500 -500 1000 1000" aria-hidden="true" data-audit-ignorer>${[0, 1, 2, 3, 4].map((i) => html`<circle r="200" style="--i:${i}"/>`)}</svg>
    ${c.media({ nom: 'helene-debout', alt: c.s('accueil.hero.alt'), cadrage: '50% 40%', cadrageMobile: '50% 6%', priorite: true, classe: 'ouverture-photo', sizes: '(max-width: 760px) 100vw, 46vw', attrs: 'data-iris-centre data-effet="respire"' })}
  </div>
  <a class="indice-defiler" href="#profondeurs" data-anime="gsap"><span class="indice-trait" aria-hidden="true"></span>${c.t('accueil.hero.descendre')}</a>
</section>

<section class="coupe" id="profondeurs" data-moment data-scene data-entete-cache data-masque-barre aria-labelledby="coupe-titre" data-paliers="${brut(JSON.stringify(c.donnees.soins.paliers.map((p) => ({ id: p.id, pression: p.pression }))).replace(/"/g, '&quot;'))}">
  <div class="coupe-cadre" data-collant>
    <div class="coupe-scene" data-effet="coupe">
      <svg class="coupe-dessin" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <rect class="c-air" width="1000" height="1000"/>
        <path class="c-couche c-peau" d=""/>
        <path class="c-reflet" d=""/>
        <path class="c-couche c-derme" d=""/>
        <g class="c-capillaires"></g>
        <path class="c-couche c-hypo" d=""/>
        <g class="c-lobules"></g>
        <g class="c-lymphe"></g>
        <g class="c-flux"></g>
        <path class="c-couche c-fascia" d=""/>
        <path class="c-couche c-muscle" d=""/>
        <g class="c-fibres"></g>
        <g class="c-points"></g>
        <ellipse class="c-ombre" rx="70" ry="10"/>
        <circle class="c-onde" r="58"/>
        <g class="c-doigt"><g transform="rotate(-16)">
          <path class="c-doigt-peau" d="M-40,-900 L-40,-44 C-40,-6 -20,8 0,8 C20,8 40,-6 40,-44 L40,-900 Z"/>
          <path class="c-doigt-ongle" d="M6,-118 C6,-130 34,-130 34,-118 L34,-46 C34,-30 6,-30 6,-46 Z"/>
          <path class="c-doigt-pli" d="M-34,-190 Q0,-178 34,-190"/>
          <path class="c-doigt-pli" d="M-32,-206 Q0,-196 32,-206"/>
        </g></g>
      </svg>
      <ol class="coupe-couches" aria-hidden="true">
        ${couchesCoupe.map((k, i) => html`<li class="couche-${k}" data-couche="${i}">${c.t(`accueil.coupe.couches.${k}`)}</li>`)}
      </ol>
      <div class="coupe-jauge" aria-hidden="true"><span class="coupe-jauge-titre">${c.t('accueil.coupe.pression')}</span><span class="coupe-jauge-barre"><span></span></span></div>
    </div>
    <div class="coupe-texte">
      <div class="coupe-tete">
        <h2 id="coupe-titre">${c.t('accueil.coupe.titre')}</h2>
        <p class="masque-ecran-bas">${c.t('accueil.coupe.texte')}</p>
      </div>
      <div class="coupe-paliers" role="group" aria-label="${c.s('accueil.coupe.aller')}">
        ${c.donnees.soins.paliers.map((p, i) => html`<button type="button" class="coupe-pastille" data-aller="${i}" aria-label="${c.s('accueil.coupe.palier', { n: i + 1 })} : ${p.nom}"><span aria-hidden="true">${i + 1}</span></button>`)}
      </div>
      <div class="coupe-fiches">
        ${c.donnees.soins.paliers.map((p, i) => html`<article class="coupe-fiche fond-argile" data-palier="${i}" id="palier-${p.id}" style="--i:${i}">
          ${c.media({ nom: p.image, alt: p.alt, classe: 'fiche-photo', sizes: '(max-width: 760px) 64px, 34vw' })}
          <div class="fiche-corps">
            <p class="fiche-num">${c.t('accueil.coupe.palier', { n: i + 1 })}</p>
            <h3>${p.nom}</h3>
            <p class="fiche-phrase">${p.phrase}</p>
            <ul class="fiche-soins">
              ${p.soins.map((id) => html`<li><a href="${c.url('soins', id)}" data-libelle="${c.libelle('soins')}"><span class="fiche-nom">${S[id].nom}<small>${S[id].sous}</small></span><span class="fiche-detail">${S[id].formules[0].duree} · <span data-prix>${S[id].formules[0].prix}</span></span></a></li>`)}
            </ul>
            ${p.rituel ? html`<p class="fiche-rituel">${c.t('accueil.coupe.rituel')}</p>` : ''}
            <p class="fiche-bas">${c.lien('contact', { ancre: 'reserver', params: `soin=${p.soins[0]}`, classe: 'bouton', texte: c.t('accueil.coupe.reserver') })}</p>
          </div>
        </article>`)}
      </div>
    </div>
  </div>
</section>

<section class="helene-accueil fond-argile" id="helene">
  ${c.media({ nom: 'helene-portrait', alt: c.s('accueil.helene.alt'), cadrage: '50% 30%', classe: 'helene-photo', sizes: '(max-width: 760px) 70vw, 30vw', attrs: 'data-anime="rideau"' })}
  <div class="helene-texte">
    <h2 data-anime="lignes">${c.t('accueil.helene.titre')}</h2>
    <p data-anime>${c.t('accueil.helene.texte')}</p>
    <p data-anime>${c.t('accueil.helene.texte2')}</p>
    <div class="helene-reperes" data-anime="cascade">
      <p><span class="repere-chiffre"><span data-compteur="20">20</span>&nbsp;ans</span><span class="repere-texte">${c.t('accueil.helene.annees')}</span></p>
      <p><span class="repere-chiffre repere-chiffre--mot">CAP</span><span class="repere-texte">${c.t('accueil.helene.cap')}</span></p>
    </div>
    <svg class="signature" viewBox="0 0 320 110" role="img" aria-label="${c.s('accueil.helene.signature')}" data-effet="signature"><text x="6" y="82">${c.t('accueil.helene.signature')}</text></svg>
    <p>${c.lien('helene', { classe: 'lien-fleche', texte: c.t('accueil.helene.lien') })}</p>
  </div>
</section>

<section class="cartes-accueil" id="cartes">
  <div class="conteneur">
    <div class="section-tete">
      <h2 data-anime="lignes">${c.t('accueil.cartes.titre')}</h2>
      <p data-anime>${c.t('accueil.cartes.texte')}</p>
    </div>
    <div class="cartes-defile" data-defile-doigt aria-label="${c.s('accueil.cartes.titre')}">
    <ul class="cartes-liste" data-anime="cascade">
      ${cartes.map((k) => html`<li class="carte-seances" data-survol="incline">
        <p class="carte-soin">${k.soin}</p>
        <p class="carte-nom">${k.nom}</p>
        <p class="carte-prix" data-prix>${k.prix}</p>
        <p class="carte-avant">${c.t('accueil.cartes.avant')} <s>${k.avant}</s></p>
        <p class="carte-economie" data-effet="economie"><span class="economie-montant">−&nbsp;<span data-compteur="${k.economie}">${k.economie}</span>&nbsp;€</span> <span class="economie-mot">${c.t('accueil.cartes.economie')}</span></p>
      </li>`)}
    </ul>
    </div>
    <p class="glisser" aria-hidden="true">${c.t('commun.glisser')}</p>
    <p class="section-lien">${c.lien('tarifs', { classe: 'lien-fleche', texte: c.t('accueil.cartes.lien') })}</p>
  </div>
</section>

<section class="studio-accueil fond-argile" id="studio">
  <div class="studio-texte">
    <h2 data-anime="lignes">${c.t('accueil.studio.titre')}</h2>
    <p data-anime>${c.t('accueil.studio.texte')}</p>
    ${carteStudio(c, 'accueil.studio')}
    <p>${c.lien('contact', { classe: 'lien-fleche', texte: c.t('accueil.studio.lien') })}</p>
  </div>
  ${c.media({ nom: 'studio-salle', alt: c.s('accueil.studio.alt'), classe: 'studio-photo', sizes: '(max-width: 760px) 90vw, 38vw', attrs: 'data-fx="parallaxe"' })}
</section>

<section class="avis-accueil" id="avis">
  ${c.media({ nom: 'grok/linge-armoise', alt: '', classe: 'avis-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" aria-hidden="true"' })}
  <div class="avis-grille conteneur">
    <figure class="avis-carte fond-argile">
      <h2 class="avis-titre">${c.t('accueil.avis.titre')}</h2>
      <blockquote><p data-anime="mots">${c.t('accueil.avis.citation')}</p></blockquote>
      <figcaption>${c.t('accueil.avis.auteur')}</figcaption>
      <p class="avis-resume">${c.t('accueil.avis.texte')}</p>
    </figure>
    <div class="cadeau-carte fond-olive-nuit">
      <div class="enveloppe" data-effet="enveloppe">
        <div class="enveloppe-dos" aria-hidden="true"></div>
        ${c.media({ nom: 'bon-cadeau', alt: c.s('accueil.cadeau.alt'), classe: 'enveloppe-bon', sizes: '(max-width: 760px) 80vw, 360px', ratio: '2 / 1' })}
        <div class="enveloppe-devant" aria-hidden="true"></div>
      </div>
      <h3>${c.t('accueil.cadeau.titre')}</h3>
      <p>${c.t('accueil.cadeau.texte')}</p>
      ${c.lien('contact', { ancre: 'reserver', params: 'soin=cadeau', classe: 'bouton', texte: c.t('accueil.cadeau.action') })}
    </div>
  </div>
</section>

<section class="fin-accueil" id="reserver-accueil">
  <div class="fin-texte">
    <h2 data-anime="lignes">${c.t('accueil.fin.titre')}</h2>
    <p data-anime>${c.t('accueil.fin.texte')}</p>
    <p class="fin-actions" data-anime>
      <a class="bouton" href="${c.site.calendly}" target="_blank" rel="noopener" data-survol="magnetique">${c.t('commun.calendly')} <span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span></a>
      <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a>
    </p>
  </div>
  ${c.media({ nom: 'reflexo-pied', alt: c.s('accueil.fin.alt'), classe: 'fin-photo', sizes: '(max-width: 760px) 90vw, 44vw', attrs: 'data-fx="zoom"' })}
</section>
`;
};
