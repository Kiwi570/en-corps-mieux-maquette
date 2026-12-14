# Rapport d’audit

Projet : `en-corps-mieux-maquette` · 14/12/2026 21:22:03 · 17 min · 6 page(s) · audit standard

## Résumé

- Statut : **22 échec(s)**
- Passe : `20261214-210448-standard` · version ?v=1
- Échecs : **22**
- À regarder : **25**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (12), souris immobile (1), vitesse (5), captures (1)

## Échecs

### zone tactile sous 44 px (1)

- **zone tactile sous 44 px** — `/` — article#palier-surface > ul.fiche-soins > li > a « Kobido 1 h · 85 € » — 272 × 42 px _(844×390 normal)_

### textes qui se chevauchent (8)

- **textes qui se chevauchent** — `/contact` — section#debut > div.carte-trajet:nth-of-type(2) > span.carte-etiquette.carte-etiquette--toulouse:nth-of-type(1) « Toulouse » — avec section#debut > div.carte-trajet:nth-of-type(2) > span.carte-etiquette.carte-etiquette--lacroix:nth-of-type(2) « Lacroix-Falgarde » _(844×390 normal)_
- **textes qui se chevauchent** — `/contact` — section#debut > div.carte-trajet:nth-of-type(2) > span.carte-etiquette.carte-etiquette--toulouse:nth-of-type(1) « Toulouse » — avec section#debut > div.carte-trajet:nth-of-type(2) > span.carte-etiquette.carte-etiquette--garonne:nth-of-type(3) « Garonne » _(844×390 normal)_
- **textes qui se chevauchent** — `/contact` — section#debut > div.carte-trajet:nth-of-type(2) > span.carte-etiquette.carte-etiquette--lacroix:nth-of-type(2) « Lacroix-Falgarde » — avec section#debut > div.carte-trajet:nth-of-type(2) > span.carte-etiquette.carte-etiquette--garonne:nth-of-type(3) « Garonne » _(844×390 normal)_
- **textes qui se chevauchent** — `/tarifs` — section#debut > div.ouverture-tarifs-texte > h1 > span.ligne « Tarifs et cartes » — avec span.pg-nombre:nth-of-type(2) > span.pg-chiffre:nth-of-type(1) > span.pg-pile > span:nth-of-type(13) « 2 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **textes qui se chevauchent** — `/tarifs` — section#debut > div.ouverture-tarifs-texte > h1 > span.ligne « Tarifs et cartes » — avec span.pg-nombre:nth-of-type(2) > span.pg-chiffre:nth-of-type(2) > span.pg-pile > span:nth-of-type(15) « 4 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **textes qui se chevauchent** — `/tarifs` — section#debut > div.ouverture-tarifs-texte > h1 > span.ligne « Tarifs et cartes » — avec span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(1) > span.pg-pile > span:nth-of-type(11) « 0 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **textes qui se chevauchent** — `/tarifs` — section#debut > div.ouverture-tarifs-texte > h1 > span.ligne « Tarifs et cartes » — avec span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(2) > span.pg-pile > span:nth-of-type(12) « 1 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **textes qui se chevauchent** — `/tarifs` — section#debut > div.ouverture-tarifs-texte > h1 > span.ligne « Tarifs et cartes » — avec span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(3) > span.pg-pile > span:nth-of-type(10) « 9 » _(390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/contact` — div.conteneur.contact-avant-grille > figure.media.contact-avant-photo > picture > img « Les mains d'Hélène travaillent la jambe, sur la se » — contact-geste (3/5, faible, 26 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### texte coupé (10)

- **texte coupé** — `/tarifs` — span.pg-nombre:nth-of-type(2) > span.pg-chiffre:nth-of-type(1) > span.pg-pile > span:nth-of-type(13) « 2 » — coupé par div.ouverture-tarifs-texte > p.prix-geant:nth-of-type(1) > span.pg-nombre:nth-of-type(2) > span.pg-chiffre:nth-of-type(1) « 0 1 2 3 4 5 6 7 8 9 0 1 2 3 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte coupé** — `/tarifs` — span.pg-nombre:nth-of-type(2) > span.pg-chiffre:nth-of-type(1) > span.pg-pile > span:nth-of-type(14) « 3 » — coupé par div.ouverture-tarifs-texte > p.prix-geant:nth-of-type(1) > span.pg-nombre:nth-of-type(2) > span.pg-chiffre:nth-of-type(1) « 0 1 2 3 4 5 6 7 8 9 0 1 2 3 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte coupé** — `/tarifs` — span.pg-nombre:nth-of-type(2) > span.pg-chiffre:nth-of-type(2) > span.pg-pile > span:nth-of-type(15) « 4 » — coupé par div.ouverture-tarifs-texte > p.prix-geant:nth-of-type(1) > span.pg-nombre:nth-of-type(2) > span.pg-chiffre:nth-of-type(2) « 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte coupé** — `/tarifs` — span.pg-nombre:nth-of-type(2) > span.pg-chiffre:nth-of-type(2) > span.pg-pile > span:nth-of-type(16) « 5 » — coupé par div.ouverture-tarifs-texte > p.prix-geant:nth-of-type(1) > span.pg-nombre:nth-of-type(2) > span.pg-chiffre:nth-of-type(2) « 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte coupé** — `/tarifs` — span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(1) > span.pg-pile > span:nth-of-type(11) « 0 » — coupé par div.ouverture-tarifs-texte > p.prix-geant:nth-of-type(1) > span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(1) « 0 1 2 3 4 5 6 7 8 9 0 1 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte coupé** — `/tarifs` — span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(1) > span.pg-pile > span:nth-of-type(12) « 1 » — coupé par div.ouverture-tarifs-texte > p.prix-geant:nth-of-type(1) > span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(1) « 0 1 2 3 4 5 6 7 8 9 0 1 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte coupé** — `/tarifs` — span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(2) > span.pg-pile > span:nth-of-type(12) « 1 » — coupé par div.ouverture-tarifs-texte > p.prix-geant:nth-of-type(1) > span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(2) « 0 1 2 3 4 5 6 7 8 9 0 1 2 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte coupé** — `/tarifs` — span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(2) > span.pg-pile > span:nth-of-type(13) « 2 » — coupé par div.ouverture-tarifs-texte > p.prix-geant:nth-of-type(1) > span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(2) « 0 1 2 3 4 5 6 7 8 9 0 1 2 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte coupé** — `/tarifs` — span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(3) > span.pg-pile > span:nth-of-type(10) « 9 » — coupé par div.ouverture-tarifs-texte > p.prix-geant:nth-of-type(1) > span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(3) « 0 1 2 3 4 5 6 7 8 9 0 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **texte coupé** — `/tarifs` — span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(3) > span.pg-pile > span:nth-of-type(11) « 0 » — coupé par div.ouverture-tarifs-texte > p.prix-geant:nth-of-type(1) > span.pg-nombre:nth-of-type(5) > span.pg-chiffre:nth-of-type(3) « 0 1 2 3 4 5 6 7 8 9 0 » _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_

### accessibilité (axe) : aria-prohibited-attr (1)

- **accessibilité (axe) : aria-prohibited-attr** — `/tarifs` — .prix-geant — Elements must only use permitted ARIA attributes _(390×844 normal, 1366×768 normal)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/helene` — section#debut.page-ouverture.ouverture-helene — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (9)

- **section sans visuel** — `/` — section#cartes « Revenir, à meilleur prix Pour une cure ou un entre » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/contact` — section#reserver « Deux façons de réserver En ligne, tout de suite Le » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#suivre « Suivre Hélène Les nouvelles du studio et les geste » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « Prendre rendez-vous Réserver en ligne (nouvel ongl » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/helene` — section#facon « Sa façon de travailler 1 L'échange Avant la premiè » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/helene` — section#suite « Le soin qui vous ressemble Parcourez les sept soin » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 768×1024 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/soins` — section#conseil « Pas sûr du soin qu'il vous faut ? Hélène vous cons » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs` — section#tableau « Les soins, un par un Kobido Séance 1 h 85 € Madéro » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/tarifs` — section#cartes « Les cartes de séances Payées en une fois, utilisée » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (6)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.coupe-cadre > div.coupe-scene:nth-of-type(1) > ol.coupe-couches > li.couche-tissus:nth-of-type(3) « Tissus profonds » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#studio > div.studio-texte > div.carte-trajet > span.carte-etiquette.carte-etiquette--lacroix:nth-of-type(2) « Lacroix-Falgarde » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#avis > figure.media.avis-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > div.carte-trajet:nth-of-type(2) > span.carte-etiquette.carte-etiquette--lacroix:nth-of-type(2) « Lacroix-Falgarde » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl, 1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/tarifs` — section#debut > figure.media.ouverture-tarifs-photo > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### typographie française (5)

- **typographie française** — `/soins` — article#kobido > div.fiche-soin-texte > p.fiche-soin-carte:nth-of-type(4) « Carte 6 séances : 460 € au lieu de 510 € » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/soins` — article#madero > div.fiche-soin-texte > p.fiche-soin-carte:nth-of-type(4) « Carte Maintien, 6 séances de 1 h : 460 € au lieu d » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/soins` — article#madero > div.fiche-soin-texte > p.fiche-soin-carte:nth-of-type(5) « Carte Maintien, 6 séances de 1 h 30 : 650 € au lie » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/soins` — article#jolt > div.fiche-soin-texte > p.fiche-soin-carte:nth-of-type(4) « Carte 10 séances : 320 € au lieu de 350 € » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/soins` — article#reflexo > div.fiche-soin-texte > p.fiche-soin-carte:nth-of-type(4) « Carte 6 séances : 350 € au lieu de 390 € » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/soins` — à 73 ms (différence 20 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/contact` — écran différent à la même position après rechargement (5.2 %), voir comparaisons/rechargement-contact-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/soins` — écran différent à la même position après rechargement (19.5 %), voir comparaisons/rechargement-soins-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/helene` — div.gestes-piste — gestes : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 6 étape(s) notée(s), 33 min de travail pour 80 min de budget, 29 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 8 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /contact, /helene, /soins, /tarifs.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2789 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2783 ms depuis le premier octet
- Ouverture /helene (1366×768) : 2779 ms depuis le premier octet
- Ouverture /soins (1366×768) : 2809 ms depuis le premier octet
- Ouverture /tarifs (1366×768) : 2799 ms depuis le premier octet
- film de l'ouverture /tarifs 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2794 ms depuis le premier octet
- Ouverture /contact (390×844) : 2788 ms depuis le premier octet
- Ouverture /helene (390×844) : 2774 ms depuis le premier octet
- film de l'ouverture /helene 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /soins (390×844) : 2777 ms depuis le premier octet
- Ouverture /tarifs (390×844) : 2815 ms depuis le premier octet
- bords de l’écran /soins 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 503 images d’intro, 25 de voile et 134 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /helene : aucune section épinglée ou plein écran.
- Tient dans l'écran /soins : aucune section épinglée ou plein écran.
- Tient dans l'écran /tarifs : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 438, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 179, tâche la plus longue 0 ms
- Fluidité /helene 1366×768 (molette) : 0 % d'images lentes sur 171, tâche la plus longue 0 ms
- Fluidité /soins 1366×768 (molette) : 0 % d'images lentes sur 294, tâche la plus longue 0 ms
- Fluidité /tarifs 1366×768 (molette) : 0 % d'images lentes sur 233, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1430, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1420, tâche la plus longue 0 ms
- Fluidité /helene 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- Fluidité /soins 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /tarifs 390×844 (doigt) : 0 % d'images lentes sur 1342, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 1366×768 : 4 section(s) sur 4 bougent au défilement
- mouvement /helene 1366×768 : 4 section(s) sur 5 bougent au défilement
- mouvement /soins 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /tarifs 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /contact 390×844 : 4 section(s) sur 4 bougent au défilement
- mouvement /helene 390×844 : 4 section(s) sur 5 bougent au défilement
- mouvement /soins 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /tarifs 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse / : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /helene : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /soins : 0.25 s de calcul au chargement (téléphone ralenti).
- Vitesse /tarifs : 0.29 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/contact,/tarifs,/helene --seulement=fichiers,mesures,mouvement
```
