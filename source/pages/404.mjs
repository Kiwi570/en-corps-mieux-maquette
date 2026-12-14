/* Page 404 aux couleurs du client, avec son image. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="page-ouverture introuvable" id="debut">
  ${c.media({ nom: 'grok/rouleau-lin', alt: c.s('introuvable.alt'), priorite: true, classe: 'introuvable-photo', sizes: '100vw', attrs: 'data-iris-centre data-fx="parallaxe"' })}
  <div class="introuvable-texte conteneur">
    <h1><span class="ligne">${c.t('introuvable.titre')}</span></h1>
    <p data-ouverture-suite data-info-cle>${c.t('introuvable.texte')}</p>
    <p data-ouverture-suite>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('soins', { classe: 'bouton bouton--contour' })}</p>
  </div>
</section>
`;
