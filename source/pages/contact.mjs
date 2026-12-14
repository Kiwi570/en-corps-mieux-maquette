/* Contact et réservation : ouverture scindée avec le plan dessiné, deux façons de réserver, avant la séance, suivre Hélène. */
import { html } from '../../outils/gabarit.mjs';
import { carteStudio } from '../gabarits/carte.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'studio-salle-640.webp' };

export default (c) => {
  const { soins } = c.donnees.soins;
  return html`
<section class="page-ouverture ouverture-contact" id="debut">
  <div class="ouverture-contact-texte">
    <h1><span class="ligne">${c.t('contact.titre')}</span></h1>
    <p data-ouverture-suite>${c.t('contact.texte')}</p>
    <p class="ouverture-actions" data-ouverture-suite>
      <a class="bouton" href="${c.site.calendly}" target="_blank" rel="noopener" data-action-principale>${c.t('contact.action')} <span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span></a>
      <a class="ouverture-info" href="tel:${c.site.contact.telephoneLien}" data-info-cle>${c.site.contact.telephone}</a>
    </p>
    <dl class="coordonnees" data-ouverture-suite>
      <div><dt>${c.t('contact.adresse')}</dt><dd>${c.site.contact.adresse}</dd></div>
      <div><dt>${c.t('contact.email')}</dt><dd><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></dd></div>
    </dl>
  </div>
  ${carteStudio(c, 'accueil.studio', 'carte-contact', 'data-iris-centre')}
</section>

<section class="contact-reserver fond-argile" id="reserver">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('contact.reserverTitre')}</h2>
    <div class="reserver-grille">
      <div class="reserver-calendly fond-olive-nuit" data-anime>
        <h3>${c.t('contact.calendlyTitre')}</h3>
        <p>${c.t('contact.calendlyTexte')}</p>
        <p><a class="bouton" href="${c.site.calendly}" target="_blank" rel="noopener">${c.t('contact.action')} <span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span></a></p>
        <p><a href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} · ${c.site.contact.telephone}</a></p>
      </div>
      <div class="reserver-form" data-anime>
        <h3>${c.t('contact.formTitre')}</h3>
        <p>${c.t('contact.formTexte')}</p>
        <form data-formulaire class="formulaire" action="#" novalidate>
          <div class="champ"><label for="f-nom">${c.t('contact.nom')}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
          <div class="champ"><label for="f-email">${c.t('contact.email2')}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="f-tel">${c.t('contact.tel')}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
          <div class="champ"><label for="f-soin">${c.t('contact.soin')}</label>
            <select id="f-soin" name="soin">
              ${soins.map((s) => html`<option value="${s.id}">${s.nom}</option>`)}
              <option value="cadeau">${c.t('contact.cadeau')}</option>
              <option value="autre" selected>${c.t('contact.soinAutre')}</option>
            </select></div>
          <div class="champ"><label for="f-message">${c.t('contact.message')}</label><textarea id="f-message" name="message" rows="4" required></textarea></div>
          <p class="mention-donnees">${c.t('contact.donnees')}</p>
          <button type="submit" class="bouton">${c.t('contact.envoyer')}</button>
          <p data-message-envoi role="status" tabindex="-1" hidden></p>
        </form>
      </div>
    </div>
  </div>
</section>

<section class="contact-avant" id="avant">
  <div class="conteneur contact-avant-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contact.avantTitre')}</h2>
      <ol class="avant-liste" data-anime="cascade">
        ${[1, 2, 3, 4].map((n) => html`<li>${c.t(`contact.avant${n}`)}</li>`)}
      </ol>
    </div>
    ${c.media({ nom: 'contact-geste', alt: c.s('contact.alt'), classe: 'contact-avant-photo', sizes: '(max-width: 760px) 88vw, 36vw', attrs: 'data-fx="parallaxe"' })}
  </div>
</section>

<section class="contact-suivre fond-argile" id="suivre">
  <div class="conteneur contact-suivre-bande">
    <div>
      <h2 data-anime="lignes">${c.t('contact.suivre')}</h2>
      <p data-anime>${c.t('contact.suivreTexte')}</p>
    </div>
    <p class="contact-reseaux" data-anime>
      <a class="bouton" href="${c.site.instagram}" target="_blank" rel="noopener">Instagram <span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span></a>
      <a class="bouton bouton--contour" href="${c.site.facebook}" target="_blank" rel="noopener">Facebook <span class="visuellement-cache">${c.t('commun.nouvelOnglet')}</span></a>
    </p>
  </div>
</section>
`;
};
