/* En Corps Mieux by Ln : effets propres au projet. Chaque effet porte data-effet="nom-du-plan".
   Le moment de l'accueil est la coupe « De la peau au muscle » (coupe()). */
import { demarrer, boucle, etat, versObjet, quand, suivre as suivreGouttiere, lacher } from './socle/index.js?v=2';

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
  const pastilles = $$('.coupe-pastille', section);
  const couches = ['.c-peau', '.c-derme', '.c-hypo', '.c-fascia', '.c-muscle'].map((s) => $(s, svg));
  const BASE = [200, 250, 392, 612, 634], K = [1, .9, .74, .56, .52];
  const X = Array.from({ length: 41 }, (_, i) => i * 25);
  const g = (x, cx, w) => Math.exp(-(((x - cx) / w) ** 2));
  const hasard = (n) => { const v = Math.sin(n * 127.1) * 43758.5453; return v - Math.floor(v); };
  const el = (nom, parent, attrs = {}) => { const e = document.createElementNS(NS, nom); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };

  /* Décor : lobules de graisse irréguliers, capillaires, vaisseaux lymphatiques, fibres, points du shiatsu. */
  const lob = $('.c-lobules', svg), lym = $('.c-lymphe', svg), fib = $('.c-fibres', svg), pts = $('.c-points', svg);
  const cap = $('.c-capillaires', svg), flux = $('.c-flux', svg), reflet = $('.c-reflet', svg);
  const lobules = [];
  for (let r = 0, n = 0; r < 5; r++) for (let x = 8 + (r % 2) * 27; x < 1010; x += 54 + hasard(r * 31) * 10, n++) {
    const y = 414 + r * 38 + (hasard(n) - .5) * 12, rx = 15 + hasard(n + 7) * 13, ry = rx * (.6 + hasard(n + 3) * .25);
    const e = el('ellipse', lob, { cx: (x + (hasard(n + 11) - .5) * 16).toFixed(1), cy: y.toFixed(1), rx: rx.toFixed(1), ry: ry.toFixed(1), transform: '' });
    lobules.push({ c: e, x, k: lisse(.8, .62, r / 4) });
  }
  const traits = (groupe, liste) => liste.map((t) => ({ p: el('path', groupe), ...t }));
  const capillaires = traits(cap, [{ y: 282, a: 9, ph: 1, k: .9, f: 38 }, { y: 318, a: 7, ph: 3.5, k: .88, f: 30 }, { y: 356, a: 8, ph: 5, k: .86, f: 44 }]);
  const vaisseaux = traits(lym, [{ y: 300, a: 16, ph: 0, k: .86, f: 62 }, { y: 352, a: 12, ph: 2, k: .8, f: 62 }]);
  const noeuds = [180, 520, 840].map((x) => ({ c: el('circle', lym, { r: 17 }), x }));
  const fibres = traits(fib, Array.from({ length: 8 }, (_, i) => ({ y: 668 + i * 44, a: 6, ph: i, k: lisse(.5, .3, i / 7), f: 62 })));
  const meridien = el('path', pts);
  const points = [340, 500, 660].map((x) => ({ c: el('circle', pts, { r: 12 }), x }));
  const gouttes = Array.from({ length: 16 }, (_, i) => ({ c: el('circle', flux, { r: 5 }), v: vaisseaux[i % 2], x0: (i * 137) % 1000, vit: 60 + (i % 4) * 14 }));
  const doigt = $('.c-doigt', svg), onde = $('.c-onde', svg), ombre = $('.c-ombre', svg);

  const cs = { p: .04, cx: 500, w: 150, k: 0 };
  const dip = (x, k) => 240 * cs.p * k * g(x, cs.cx, cs.w);
  const yTrait = (t, x) => t.y + t.a * Math.sin(x / t.f + t.ph) + dip(x, t.k);
  const ondule = (t) => 'M' + X.map((x) => `${x},${yTrait(t, x).toFixed(1)}`).join(' L');
  const surface = (x) => BASE[0] + dip(x, 1);

  let dernier = -1;
  function dessiner(p, cx, actif, montrePoints) {
    cs.p = p; cs.cx = cx; cs.w = 150 + 70 * p; cs.k = actif;
    couches.forEach((c, i) => c.setAttribute('d', 'M' + X.map((x) => `${x},${(BASE[i] + dip(x, K[i])).toFixed(1)}`).join(' L') + ' L1000,1000 L0,1000 Z'));
    reflet.setAttribute('d', 'M' + X.map((x) => `${x},${(surface(x) + 7).toFixed(1)}`).join(' L'));
    lobules.forEach((l) => l.c.setAttribute('transform', `translate(0 ${dip(l.x, l.k).toFixed(1)})`));
    capillaires.forEach((t) => t.p.setAttribute('d', ondule(t)));
    vaisseaux.forEach((t) => t.p.setAttribute('d', ondule(t)));
    noeuds.forEach((n) => { n.c.setAttribute('cx', n.x); n.c.setAttribute('cy', yTrait(vaisseaux[0], n.x).toFixed(1)); });
    fibres.forEach((t) => t.p.setAttribute('d', ondule(t)));
    meridien.setAttribute('d', 'M' + X.filter((x) => x >= 220 && x <= 780).map((x) => `${x},${(surface(x) + 18).toFixed(1)}`).join(' L'));
    points.forEach((q) => { q.c.setAttribute('cx', q.x); q.c.setAttribute('cy', (surface(q.x) + 18).toFixed(1)); });
    pts.style.opacity = montrePoints ? 1 : 0;
    const ys = surface(cx);
    doigt.setAttribute('transform', `translate(${cx.toFixed(1)} ${(ys - 2).toFixed(1)})`);
    onde.setAttribute('cx', cx.toFixed(1)); onde.setAttribute('cy', ys.toFixed(1));
    ombre.setAttribute('cx', cx.toFixed(1)); ombre.setAttribute('cy', (ys + 4).toFixed(1));
    ombre.style.opacity = (.25 + p * .5).toFixed(2);
    section.style.setProperty('--pression', p.toFixed(3));
    if (actif !== dernier) {
      dernier = actif;
      fiches.forEach((f, i) => f.classList.toggle('actif', i === actif));
      pastilles.forEach((b, i) => { b.classList.toggle('actif', i === actif); b.setAttribute('aria-current', i === actif ? 'step' : 'false'); });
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

  let st = null;
  if (ST() && !final()) {
    st = ST().create({ trigger: section, start: 'top top', end: 'bottom bottom', onUpdate: (t) => suivre(t.progress), onRefresh: (t) => suivre(t.progress) });
  } else {
    fiches.forEach((f) => f.classList.add('actif'));
  }
  /* Les pastilles amènent au palier choisi (au milieu de son arrêt). */
  pastilles.forEach((b, i) => b.addEventListener('click', () => {
    if (!st) return;
    const y = st.start + (st.end - st.start) * ((i + .6) / P.length);
    window.scrollTo({ top: y, behavior: 'smooth' });
  }));
  /* La lymphe circule toute seule, plus vite au palier de la lymphe ; l'onde respire autour du doigt. */
  boucle(svg, (dt, t) => {
    const vite = cs.k === 1 ? 2.6 : 1;
    gouttes.forEach((d) => {
      const x = ((d.x0 + t * d.vit * vite) % 1040) - 20;
      d.c.setAttribute('cx', x.toFixed(1));
      d.c.setAttribute('cy', yTrait(d.v, x).toFixed(1));
    });
    const u = (t % 1.8) / 1.8;
    onde.setAttribute('r', (46 + u * 50).toFixed(1));
    onde.style.opacity = (0.6 * (1 - u)).toFixed(2);
  });
}

/* ---------- Petites animations de l'accueil ---------- */
/* Rangées qui glissent au doigt : atteignables au clavier seulement quand elles débordent. */
function defileDoigt() {
  const zones = $$('[data-defile-doigt]');
  const regler = () => zones.forEach((z) => {
    const deborde = z.scrollWidth > z.clientWidth + 2;
    if (deborde) { z.setAttribute('tabindex', '0'); z.setAttribute('role', 'region'); }
    else { z.removeAttribute('tabindex'); z.removeAttribute('role'); }
  });
  regler();
  addEventListener('resize', regler, { passive: true });
}
function ondes() {
  const svg = $('.ondes');
  if (!svg) return;
  const cercles = $$('circle', svg);
  boucle(svg, (dt, t) => cercles.forEach((c, i) => {
    const u = ((t * .14 + i / cercles.length) % 1);
    c.setAttribute('r', (200 + u * 300).toFixed(1));
    c.style.opacity = (Math.sin(u * Math.PI) * .75).toFixed(3);
  }));
  const trait = $('.indice-trait');
  if (trait) boucle(trait, (dt, t) => { const u = (t % 2.2) / 2.2; trait.style.transform = `scaleY(${Math.sin(u * Math.PI).toFixed(3)})`; trait.style.transformOrigin = u < .5 ? '50% 0' : '50% 100%'; });
}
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
  const entrees = Object.fromEntries($$('[data-sommaire]').map((li) => [li.dataset.sommaire, li]));
  const appliquer = (envie, anime = true) => {
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.envie === envie)));
    let n = 0;
    fiches.forEach((f) => {
      const garde = envie === 'tous' || f.dataset.envies.split(' ').includes(envie);
      if (garde) n++;
      const etait = !f.classList.contains('filtre-masque');
      f.classList.toggle('filtre-masque', !garde);
      if (entrees[f.id]) entrees[f.id].hidden = !garde;
      if (garde && !etait && anime) { f.classList.add('filtre-entre'); requestAnimationFrame(() => requestAnimationFrame(() => f.classList.remove('filtre-entre'))); }
    });
    if (nombre) nombre.textContent = modele.replace('{n}', n);
    const u = new URL(location.href);
    if (envie === 'tous') u.searchParams.delete('envie'); else u.searchParams.set('envie', envie);
    history.replaceState(history.state, '', u);
    ST()?.refresh();
  };
  boutons.forEach((b) => b.addEventListener('click', () => appliquer(b.dataset.envie)));
  /* Le sommaire suit la lecture. */
  const liens = Object.fromEntries(Object.entries(entrees).map(([id, li]) => [id, $('a', li)]));
  const io = new IntersectionObserver((vus) => vus.forEach((v) => {
    if (!v.isIntersecting) return;
    Object.values(liens).forEach((a) => a.removeAttribute('aria-current'));
    liens[v.target.id]?.setAttribute('aria-current', 'true');
  }), { rootMargin: '-45% 0px -50% 0px' });
  fiches.forEach((f) => io.observe(f));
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
    ondes();
    respire();
    defileDoigt();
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
    versObjet(tl, { a: 1.0 });
    introPage(tl, 1.4);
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

