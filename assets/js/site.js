/* En Corps Mieux by Ln : effets propres au projet. Chaque effet porte data-effet="nom-du-plan".
   Le moment de l'accueil est la coupe « De la peau au muscle » (coupe()). */
import { demarrer, boucle, etat, versObjet, quand, suivre as suivreGouttiere, lacher } from './socle/index.js?v=1';

const gsap = window.gsap;
const ST = () => window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = 'http://www.w3.org/2000/svg';
const lisse = (a, b, f) => a + (b - a) * f;
const douce = (f) => f * f * (3 - 2 * f);
const borne = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
/* Effets des pages intérieures, appelés par preparer(). */
const pages = [];
const final = () => etat.arrivee === 'retour' || document.documentElement.classList.contains('secours');

/* Déclencheur « une seule fois » sur une section : un drapeau dans onEnter (jamais once: true). */
function aLEntree(section, fn, start = 'top 72%') {
  if (!section || !ST()) return;
  let fait = false;
  ST().create({ trigger: section, start, onEnter: () => { if (!fait) { fait = true; fn(); } } });
}

/* ---------- LE MOMENT : la coupe de la peau au muscle ---------- */
function coupe() {
  const section = $('.coupe');
  if (!section) return;
  const svg = $('.coupe-dessin', section);
  const paliers = JSON.parse(section.dataset.paliers || '[]');
  const fiches = $$('.coupe-fiche', section);
  const libelles = $$('.coupe-couches li', section);
  const couches = ['.c-peau', '.c-derme', '.c-hypo', '.c-fascia', '.c-muscle'].map((s) => $(s, svg));
  const BASE = [200, 250, 392, 612, 634], K = [1, .9, .74, .56, .52];
  const X = Array.from({ length: 41 }, (_, i) => i * 25);
  const g = (x, cx, w) => Math.exp(-(((x - cx) / w) ** 2));

  /* Décor fixe : lobules de graisse, vaisseaux lymphatiques, fibres du muscle, points du shiatsu. */
  const lob = $('.c-lobules', svg), lym = $('.c-lymphe', svg), fib = $('.c-fibres', svg), pts = $('.c-points', svg);
  const lobules = [];
  for (let r = 0; r < 3; r++) for (let x = 30 + (r % 2) * 44; x < 1000; x += 88) {
    const c = document.createElementNS(NS, 'ellipse'), v = (x * 7 + r * 13) % 11;
    c.setAttribute('cx', x + (v - 5) * 3); c.setAttribute('cy', 436 + r * 60 + (v % 4) * 4); c.setAttribute('rx', 30 + v); c.setAttribute('ry', 19 + (v % 5));
    lob.appendChild(c); lobules.push({ c, x, k: lisse(.8, .66, r / 2) });
  }
  const traits = (groupe, liste) => liste.map((t) => { const p = document.createElementNS(NS, 'path'); groupe.appendChild(p); return { p, ...t }; });
  const vaisseaux = traits(lym, [{ y: 300, a: 16, ph: 0, k: .86 }, { y: 352, a: 12, ph: 2, k: .8 }]);
  const noeuds = [180, 520, 840].map((x) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 17); lym.appendChild(c); return { c, x }; });
  const fibres = traits(fib, Array.from({ length: 8 }, (_, i) => ({ y: 668 + i * 44, a: 6, ph: i, k: lisse(.5, .3, i / 7) })));
  const meridien = document.createElementNS(NS, 'path'); pts.appendChild(meridien);
  const POINTS = [340, 500, 660];
  const points = POINTS.map((x) => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 12); pts.appendChild(c); return { c, x }; });
  const doigt = $('.c-doigt', svg), onde = $('.c-onde', svg);

  let dernier = '';
  function dessiner(p, cx, actif, montrePoints) {
    const D = 240 * p, w = 150 + 70 * p;
    const dip = (x, k) => D * k * g(x, cx, w);
    couches.forEach((el, i) => {
      const d = 'M' + X.map((x) => `${x},${(BASE[i] + dip(x, K[i])).toFixed(1)}`).join(' L') + ' L1000,1000 L0,1000 Z';
      el.setAttribute('d', d);
    });
    lobules.forEach((l) => l.c.setAttribute('transform', `translate(0 ${dip(l.x, l.k).toFixed(1)})`));
    const ondule = (t) => 'M' + X.map((x) => `${x},${(t.y + t.a * Math.sin(x / 62 + t.ph) + dip(x, t.k)).toFixed(1)}`).join(' L');
    vaisseaux.forEach((t) => t.p.setAttribute('d', ondule(t)));
    noeuds.forEach((n) => { n.c.setAttribute('cx', n.x); n.c.setAttribute('cy', (300 + 16 * Math.sin(n.x / 62) + dip(n.x, .86)).toFixed(1)); });
    fibres.forEach((t) => t.p.setAttribute('d', ondule(t)));
    const surface = (x) => BASE[0] + dip(x, 1);
    meridien.setAttribute('d', 'M' + X.filter((x) => x >= 220 && x <= 780).map((x) => `${x},${(surface(x) + 18).toFixed(1)}`).join(' L'));
    points.forEach((q) => { q.c.setAttribute('cx', q.x); q.c.setAttribute('cy', (surface(q.x) + 18).toFixed(1)); });
    pts.style.opacity = montrePoints ? 1 : 0;
    doigt.setAttribute('transform', `translate(${cx.toFixed(1)} ${(surface(cx) - 44).toFixed(1)})`);
    section.style.setProperty('--pression', p.toFixed(3));
    const cle = actif + '';
    if (cle !== dernier) {
      dernier = cle;
      fiches.forEach((f, i) => f.classList.toggle('actif', i === actif));
      paliers.forEach((pal) => section.classList.remove(`palier-${pal.id}`));
      if (paliers[actif]) section.classList.add(`palier-${paliers[actif].id}`);
      const couche = [0, 1, 2, 4, 0][actif];
      libelles.forEach((li, i) => li.classList.toggle('actif', i === couche));
    }
  }

  /* Progression : cinq paliers ; dans chacun, 30 % de marche puis 70 % d'arrêt. */
  const P = paliers.map((x) => x.pression);
  function suivre(prog) {
    const n = P.length, s = borne(prog) * n, k = Math.min(n - 1, Math.floor(s)), f = s - k;
    const avant = k === 0 ? .04 : P[k - 1];
    let p = f < .3 ? lisse(avant, P[k], douce(f / .3)) : P[k], cx = 500;
    if (k === n - 1) {
      const u = borne((f - .2) / .8);
      cx = lisse(500, 340, douce(borne(f / .2))) + (u > 0 ? (lisse(340, 660, u) - 340) : 0);
      p = f < .2 ? lisse(avant, .08, douce(f / .2)) : .08 + .18 * Math.abs(Math.sin(u * Math.PI * 3));
    }
    dessiner(p, cx, k, k === n - 1);
  }
  suivre(0);

  if (ST() && !final()) {
    ST().create({ trigger: section, start: 'top top', end: 'bottom bottom', onUpdate: (st) => suivre(st.progress), onRefresh: (st) => suivre(st.progress) });
  } else {
    fiches.forEach((f) => f.classList.add('actif'));
  }
  /* L'onde autour du doigt respire tant que la coupe est à l'écran. */
  boucle(onde, (dt, t) => {
    const u = (t % 1.8) / 1.8;
    onde.setAttribute('r', (42 + u * 46).toFixed(1));
    onde.style.opacity = (0.6 * (1 - u)).toFixed(2);
  });
}

/* ---------- Petites animations de l'accueil ---------- */
function respire() {
  const img = $('.ouverture-photo img');
  if (!img) return;
  boucle(img, (dt, t) => {
    const s = 1.045 + .03 * Math.sin(t * .55), y = 1.4 * Math.sin(t * .4);
    img.style.transform = `scale(${s.toFixed(4)}) translateY(${y.toFixed(2)}%)`;
  });
}
function signature() {
  const s = $('.signature');
  if (!s) return;
  if (final()) { s.classList.add('ecrite'); return; }
  aLEntree(s.closest('section'), () => s.classList.add('ecrite'), 'top 45%');
}
function economie() {
  if (!gsap || final()) return;
  $$('.cartes-accueil, .tarifs-cartes').forEach((section) => {
    const badges = $$('.carte-economie', section);
    gsap.set(badges, { scale: .4, rotate: -10 });
    aLEntree(section, () => gsap.fromTo(badges, { scale: .4, rotate: -10 }, { scale: 1, rotate: 0, duration: .7, ease: 'back.out(2.2)', stagger: .12, delay: .5 }), 'top 60%');
  });
}
function trajet() {
  $$('.carte-trajet').forEach((carte) => {
    const route = $('.carte-route', carte), onde = $('.carte-onde', carte);
    if (route && gsap && !final()) {
      const L = route.getTotalLength();
      route.style.strokeDasharray = `${L}`;
      route.style.strokeDashoffset = `${L}`;
      const tracer = () => gsap.to(route, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' });
      if (carte.closest('.page-ouverture')) quand('pret', () => setTimeout(tracer, 200));
      else aLEntree(carte.closest('section'), tracer, 'top 65%');
    }
    if (onde) boucle(onde, (dt, t) => {
      const u = (t % 2) / 2;
      onde.setAttribute('r', (10 + u * 26).toFixed(1));
      onde.style.opacity = (1 - u).toFixed(2);
    });
  });
}
function enveloppe() {
  const env = $('.enveloppe');
  if (!env || !gsap) return;
  const bon = $('.enveloppe-bon', env);
  if (final()) return;
  gsap.set(bon, { yPercent: 70 });
  aLEntree(env.closest('section'), () => gsap.fromTo(bon, { yPercent: 70 }, { yPercent: -22, duration: 1.2, ease: 'power3.out', delay: .3 }), 'top 55%');
}

/* ---------- Intro : le logo se trace, puis devient la photo d'ouverture ---------- */
function introPage(tl, t0) {
  const lignes = $$('.titre-ouverture .ligne, .page-ouverture .ligne');
  const suite = $$('.ouverture-chapo, .ouverture-actions, .page-ouverture [data-ouverture-suite]');
  if (lignes.length) tl.fromTo(lignes, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: .8, stagger: .1, ease: 'power3.out' }, t0);
  if (suite.length) tl.fromTo(suite, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: .6, stagger: .08 }, t0 + .15);
  if ($('.prix-geant')) tl.call(rouler, null, t0 + .2);
  tl.call(() => document.documentElement.classList.add('ouverture-jouee'), null, t0 + 1);
}

/* ---------- Pages intérieures ---------- */
/* Soins : filtres par envie, gardés dans l'adresse (?envie=legerete). */
pages.push(function filtres() {
  const boutons = $$('button[data-envie]');
  if (!boutons.length) return;
  const fiches = $$('.fiche-soin'), nombre = $('.filtres-nombre'), modele = nombre?.dataset.nombreModele || '{n} soins';
  const appliquer = (envie, anime = true) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.envie === envie)));
    let n = 0;
    fiches.forEach((f) => {
      const garde = envie === 'tous' || f.dataset.envies.split(' ').includes(envie);
      if (garde) n++;
      const etait = !f.classList.contains('filtre-masque');
      f.classList.toggle('filtre-masque', !garde);
      if (garde && !etait && anime) { f.classList.add('filtre-entre'); requestAnimationFrame(() => requestAnimationFrame(() => f.classList.remove('filtre-entre'))); }
    });
    if (nombre) nombre.textContent = modele.replace('{n}', n);
    const u = new URL(location.href);
    if (envie === 'tous') u.searchParams.delete('envie'); else u.searchParams.set('envie', envie);
    history.replaceState(history.state, '', u);
    ST()?.refresh();
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.envie)));
  const depart = new URLSearchParams(location.search).get('envie');
  if (depart && boutons.some((b) => b.dataset.envie === depart)) appliquer(depart, false);
});
/* Soins : la bande de trois photos s'écarte au défilement. */
pages.push(function bandeSoins() {
  const bande = $('.bande-soins');
  if (!bande || !gsap || !ST() || final()) return;
  const [a, b, c] = $$('.bande-photo', bande);
  const tl = gsap.timeline({ scrollTrigger: { trigger: bande, start: 'top 80%', end: 'bottom top', scrub: .6 } });
  tl.fromTo(a, { x: 0, rotate: 0 }, { x: '-6%', rotate: -2, ease: 'none' }, 0)
    .fromTo(b, { y: 0 }, { y: '-10%', ease: 'none' }, 0)
    .fromTo(c, { x: 0, rotate: 0 }, { x: '6%', rotate: 2, ease: 'none' }, 0);
});
/* Soins : les chambres du pantalon JOLT se gonflent l'une après l'autre, des pieds vers les hanches. */
pages.push(function jolt() {
  const fig = $('.jolt');
  if (!fig) return;
  const chambres = $$('.jolt-chambre', fig);
  boucle(fig, (dt, t) => chambres.forEach((ch, i) => {
    const phase = ((t * .8 - i * .28) % 2.4 + 2.4) % 2.4;
    const g = phase < 1 ? Math.sin(phase * Math.PI) : 0;
    ch.style.setProperty('--gonfle', (.55 + .45 * g).toFixed(3));
  }));
});
/* Tarifs : les chiffres défilent jusqu'au bon prix, une fois l'ouverture jouée. */
const piles = [];
pages.push(function prixGeant() {
  if (final()) return;
  $$('.pg-nombre').forEach((n) => {
    const chiffres = String(n.dataset.final).split('');
    n.textContent = '';
    chiffres.forEach((ch, i) => {
      const boite = document.createElement('span'); boite.className = 'pg-chiffre'; boite.setAttribute('data-audit-ignorer', '');
      const pile = document.createElement('span'); pile.className = 'pg-pile';
      for (let k = 0; k <= 10 + +ch; k++) { const s = document.createElement('span'); s.textContent = String(k % 10); pile.appendChild(s); }
      boite.appendChild(pile); n.appendChild(boite); piles.push({ pile, fin: 10 + +ch, i, n });
    });
  });
});
function rouler() {
  if (!gsap) return;
  piles.forEach(({ pile, fin, i }) => gsap.fromTo(pile, { y: 0 }, { y: `-${fin}em`, duration: 1.6 + i * .25, ease: 'power3.out' }));
  /* Une fois arrêtés, les chiffres redeviennent un texte simple. */
  [...new Set(piles.map((p) => p.n))].forEach((n) => {
    const nb = String(n.dataset.final).length;
    setTimeout(() => { n.textContent = n.dataset.final; }, (1.6 + (nb - 1) * .25) * 1000 + 300);
  });
}
/* Tarifs : le bon cadeau en grand, dans une fenêtre. */
pages.push(function visionneuse() {
  const dlg = $('[data-visionneuse]'), ouvrir = $('[data-ouvrir-bon]');
  if (!dlg || !ouvrir || typeof dlg.showModal !== 'function') return;
  ouvrir.addEventListener('click', () => { dlg.showModal(); suivreGouttiere(dlg); });
  const fermer = () => { dlg.close(); };
  $('[data-fermer-bon]', dlg)?.addEventListener('click', fermer);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) fermer(); });
  dlg.addEventListener('close', () => lacher(dlg));
});
/* Hélène : les étapes montent au défilement, le trait les relie. */
pages.push(function etapes() {
  const bloc = $('.etapes');
  if (!bloc || !gsap || !ST() || final()) return;
  const liste = $('ol', bloc), trait = $('.etapes-trait', bloc);
  liste.dataset.effet = 'etapes';
  const vertical = matchMedia('(max-width: 760px)').matches;
  gsap.timeline({ scrollTrigger: { trigger: bloc.closest('section'), start: 'top 85%', end: 'bottom 45%', scrub: .6 } })
    .fromTo(liste, { y: 60 }, { y: -10, ease: 'none' }, 0)
    .fromTo(trait, vertical ? { scaleY: 0 } : { scaleX: 0 }, vertical ? { scaleY: 1, ease: 'none' } : { scaleX: 1, ease: 'none' }, 0);
});
/* Hélène : la rangée des gestes glisse au défilement (ordinateur), au doigt sur téléphone. */
pages.push(function gestes() {
  const piste = $('.gestes-piste');
  if (!piste || !gsap || !ST() || final() || matchMedia('(max-width: 760px)').matches) return;
  gsap.fromTo(piste, { x: () => innerWidth * .08 }, { x: () => -Math.max(0, piste.scrollWidth - innerWidth) - innerWidth * .04, ease: 'none',
    scrollTrigger: { trigger: piste.closest('section'), start: 'top bottom', end: 'bottom top', scrub: .5, invalidateOnRefresh: true } });
});

demarrer({
  preparer() {
    coupe();
    respire();
    signature();
    economie();
    trajet();
    enveloppe();
    pages.forEach((f) => f());
  },
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    tl.fromTo('.ouverture-tracage', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut' }, 0)
      .fromTo('.ouverture-plume', { attr: { width: 0 } }, { attr: { width: 1710 }, duration: .75, ease: 'power1.inOut' }, .45)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: .4 }, .8)
      .to('.ouverture-ligne', { opacity: 0, duration: .25 }, 1.15);
    versObjet(tl, { a: 1.1 });
    introPage(tl, 1.65);
    return tl;
  },
  etatFinal() {
    document.documentElement.classList.add('ouverture-jouee');
    piles.forEach(({ n }) => { n.textContent = n.dataset.final; });
    if (gsap) gsap.set('.titre-ouverture .ligne, .ouverture-chapo, .ouverture-actions, .page-ouverture .ligne, .page-ouverture [data-ouverture-suite]', { clearProps: 'transform,opacity' });
  },
  arrivee() {
    if (!gsap) return;
    const tl = gsap.timeline({ defaults: { ease: 'power2.out' } });
    introPage(tl, .1);
  },
});

