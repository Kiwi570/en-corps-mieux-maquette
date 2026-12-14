# En Corps Mieux by Ln · maquette

Maquette du site d'Hélène, praticienne en massages bien-être et réflexologie au Spring Studio de Lacroix-Falgarde.
Adresse de la maquette : https://en-corps-mieux-maquette.vercel.app (non indexée par Google).

Pages : accueil (avec la coupe « De la peau au muscle »), Les soins, Tarifs et cartes, Hélène, Contact, 404.
Site statique : HTML, CSS et JavaScript, prêt pour Vercel (aucune étape de construction).

## Modifier la maquette

- Textes : `donnees/textes/fr.json` ; soins, prix, paliers de la coupe : `donnees/soins.json` ; coordonnées : `donnees/site.json`.
- Puis `node outils/generer.mjs` : les pages HTML sont réécrites. Ne jamais modifier un `.html` à la main.
- Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/rapport.md`).

## Fiche récapitulative : ce que la cliente doit fournir

**Obligatoire avant la mise en ligne définitive (à compléter)**
- Mentions légales : nom ou raison sociale, statut, SIRET, adresse, téléphone, e-mail, directeur de la publication : à compléter.
- Politique de confidentialité (formulaire de contact, Calendly) : à compléter.
- Conditions générales de vente (le site actuel en a une page) : à reprendre ou à compléter.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (à vérifier le jour de la mise en ligne).
- Assurance responsabilité civile professionnelle, si elle souhaite l'afficher : à compléter.
- Crédits des illustrations générées par IA (mention « Illustration générée » à garder sur le site final) : `grok/linge-armoise` (accueil, fond de l'avis), `grok/huile-lin` (Tarifs, ouverture), `grok/rouleau-lin` (404).

**Retiré ou remplacé faute d'information**
- Horaires et jours de présence : absents du site actuel, aucun horaire n'est affiché (« Sur rendez-vous, au Spring Studio »). Les donner si elle veut un « ouvert maintenant ».
- Conditions de réservation, d'annulation et de paiement : non affichées.
- Avis : un seul avis, sans nom, cité en partie (« … Hélène a des mains en or … ») et résumé. Fournir le texte complet, le prénom et l'accord de la cliente, et d'autres avis réels (Google, par exemple).
- Page Kobido : illisible lors du relevé. Texte repris de la page Prestations ; précautions du Kobido à fournir.
- Formations suivies (noms, années) : seul le CAP Esthétique est nommé.
- Montant ou formules du bon cadeau : non indiqués (« sur simple demande »).
- Accès : parking, transports, accès PMR, étage : à fournir pour la page Contact.
- Photos : les photos de la séance au Spring Studio sont belles mais recompressées par Wix (« compression visible ») ; fournir les fichiers originaux, en pleine définition, pour les afficher en plus grand. Aucune vraie photo de la pressothérapie JOLT (les visuels du site sont ceux de la marque, avec une autre personne) : une photo d'Hélène ou d'une cliente dans le pantalon JOLT remplacerait le dessin.

**Promesses de santé du site actuel, volontairement non reprises** (soin de bien-être, aucune promesse thérapeutique) : « prévention des varices », « élimination des toxines », « renforce l'immunité », « rééquilibrage du système hormonal », shiatsu « remède radical » contre l'anxiété, « il n'existe pas d'effets négatifs en réflexologie », stimulation du collagène. La maquette garde les sensations (détente, légèreté, relâchement) et la phrase de la praticienne : le soin ne remplace pas un suivi médical.

**Incohérences relevées sur le site actuel** : les liens « Qui suis-je ? » et « Contact » renvoient à l'accueil ; le nom d'Hélène n'apparaît pas sur les pages des soins ; le bon cadeau écrit « @en_corps_mieux_by_In » (I majuscule) au lieu de « by_ln » ; aucun prix sur les pages des soins.

## À la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé (le brancher à un vrai service), la mention « Maquette de démonstration », les mentions « à compléter » du pied de page une fois les pages légales écrites.
- Garder : la mention « Illustration générée » sur les trois images créées par IA.
- Le bouton « Réserver en ligne » mène déjà au vrai Calendly d'Hélène (calendly.com/encorpsmieuxbyln).
