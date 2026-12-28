{
const $ = id => document.getElementById(id);
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EMAIL = 'yanis.ikhe@gmail.com';
const el = (tag, txt, cls) => { const n = document.createElement(tag); if (txt) n.textContent = txt; if (cls) n.className = cls; return n; };

/* ---------- Contenu ---------- */
// [catégorie, [[titre, détail, métier facultatif]]]
const TACHES = [
  ['Téléphone et rendez-vous', [
    ['Répondre aux appels, 24 h/24 et 7 j/7', 'Quand vous avez les mains prises, le dimanche et en août.'],
    ['Fixer, déplacer et confirmer les rendez-vous', 'Directement dans l’agenda que vous utilisez déjà.'],
    ['Trier les urgences', 'Vous fixez les critères, mAIte vous transfère l’appel.'],
    ['Prévenir le client d’un retard', 'Vous le signalez, il reçoit un message.', 'batiment'],
    ['Réclamer les pièces avant le rendez-vous', 'Le client arrive avec un dossier complet.', 'cabinet']]],
  ['Devis et factures', [
    ['Mettre au propre un devis dicté', 'Vous parlez en sortant de la visite, vous validez le soir.', 'batiment'],
    ['Préparer conventions et lettres de mission', 'À partir de vos modèles, prêtes à relire.', 'cabinet'],
    ['Relancer les devis sans réponse', 'Avec votre ton, aux dates que vous fixez.'],
    ['Relancer les factures impayées', 'D’abord poliment, puis plus fermement. Vous validez.'],
    ['Passer à la facture électronique', 'Les petites entreprises devront en émettre à partir du 1er septembre 2027.']]],
  ['Compta et fiscalité', [
    ['Récupérer et classer les justificatifs', 'Une photo du ticket suffit.'],
    ['Préparer le dossier de l’expert-comptable', 'Pièces triées et trous signalés. Lui tient et valide les comptes.'],
    ['Rappeler les échéances', 'TVA, URSSAF, CFE : prévenu avant, avec ce qu’il reste à fournir.'],
    ['Suivre ce qui doit rentrer', 'Un message le lundi : payé, attendu, en retard.']]],
  ['Administratif', [
    ['Trier la boîte mail', 'Les réponses courantes sont rédigées, vous relisez et envoyez.'],
    ['Assembler les dossiers d’appel d’offres', 'Attestations, références et mémoire technique réunis au même endroit.', 'batiment'],
    ['Mettre en forme les comptes rendus', 'Vous dictez, il rédige selon votre trame.', 'cabinet'],
    ['Surveiller les dates d’expiration', 'Décennale, RGE, Qualibat, contrats.', 'batiment'],
    ['Surveiller les dates d’expiration', 'Assurance professionnelle, abonnements, baux.', 'cabinet']]],
  ['Clients', [
    ['Demander un avis Google', 'Au bon moment, une fois le chantier réglé.', 'batiment'],
    ['Répondre aux questions sur votre site', 'Horaires, accès, tarifs, documents à apporter.', 'cabinet'],
    ['Tenir les fiches clients à jour', 'Chaque appel et chaque échange au bon nom.']]]
];
const APPELS = {
  batiment: {
    t: '22 h 05, un chauffe-eau fuit', s: 'Votre journée est finie. Le client a besoin d’une réponse maintenant.',
    d: [['m', 'Bonsoir, Plomberie Morel. Je suis mAIte, l’assistant IA de l’entreprise. Je vous écoute.'],
      ['c', 'Bonsoir. Mon chauffe-eau fuit, il y a de l’eau partout.'],
      ['m', 'D’accord. Vous avez pu couper l’arrivée d’eau ?'],
      ['c', 'Oui, c’est fait. Ça goutte encore un peu.'],
      ['m', 'M. Morel peut passer demain à 8 h. Si ça repart cette nuit, rappelez et je vous le passe.'],
      ['c', 'Demain 8 h, ça me va.'],
      ['m', 'C’est noté. Vous recevez un SMS avec l’heure et le nom.']],
    m: 'Ce que vous trouvez à 7 h', r: [['Dans l’agenda', '8 h, M. Kaci, avec l’adresse et le code de l’immeuble.'], ['Dans vos messages', 'Un résumé de l’appel en trois lignes.'], ['Chez le client', 'Un SMS de confirmation, et personne d’autre à appeler.']]
  },
  cabinet: {
    t: '12 h 40, une lettre recommandée', s: 'Le cabinet est fermé pour le déjeuner. L’appel est pris quand même.',
    d: [['m', 'Bonjour, cabinet Ollivier. Je suis mAIte, l’assistant IA du cabinet. Je vous écoute.'],
      ['c', 'Bonjour, j’ai reçu un recommandé de mon ancien employeur, je voudrais voir maître Ollivier.'],
      ['m', 'Est-ce que le courrier indique une date limite ?'],
      ['c', 'Oui, le 14. Vous pensez que c’est grave ?'],
      ['m', 'Je ne donne pas de conseil juridique, maître Ollivier vous répondra. Il reste une place jeudi à 11 h, avant le 14.'],
      ['c', 'Jeudi 11 h, très bien.'],
      ['m', 'C’est noté. Je vous envoie un email pour que vous puissiez joindre le courrier.']],
    m: 'Ce que vous trouvez à 14 h', r: [['Dans l’agenda', 'Jeudi 11 h, première consultation, avec la date limite du 14.'], ['Dans vos messages', 'Un résumé de l’appel en trois lignes.'], ['Avant le rendez-vous', 'La copie du courrier, demandée et relancée si besoin.']]
  }
};


/* Espaces insécables : « 17 h 30 », « m² », ponctuation double */
const insec = t => t.replace(/(\d) (?=h\b|j\/|m²|jours|minutes|\d)/g, '$1\u00a0').replace(/(\d\u00a0h) (?=\d)/g, '$1\u00a0').replace(/ (?=[?:;!])/g, '\u00a0');
function insecables(racine) {
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode, t = insec(n.data); if (t !== n.data && n.parentNode.tagName !== 'SCRIPT') n.data = t; }
}

const RESUMES = ['24 h/24 et 7 j/7', 'Du devis à la relance', 'Le dossier prêt pour l’expert-comptable', 'La paperasse triée', 'Des clients tenus au courant'];
// Agenda : [jour 0-4, début, durée en heures, titre, détail]. Les lignes posées par mAIte ont en plus [quand, demande].
const SEMAINES = {
  batiment: {
    deja: [[0, 8, 4, 'Chantier Bonnet', '8 h à 12 h'], [1, 11, 5, 'Chantier Bonnet', '11 h à 16 h'], [2, 9, 2, 'Rendez-vous banque', '9 h'], [3, 14, 2, 'Devis Lopes', '14 h'], [4, 8, 4, 'Chantier Marchand', '8 h à 12 h']],
    mate: [[0, 15, 2, 'Mme Ferrand', '15 h, visite', 'Dimanche, 18 h 40', 'Mme Ferrand veut refaire sa salle de bain'], [2, 14, 2, 'M. Renaud', '14 h, déplacé', 'Lundi, 7 h 10', 'M. Renaud ne peut plus venir ce matin'], [1, 8, 2, 'M. Kaci', '8 h, chauffe-eau', 'Lundi, 22 h 05', 'M. Kaci a une fuite sur son chauffe-eau'], [3, 11, 2, 'Mme Haddad', '11 h, visite', 'Mardi, 12 h 40', 'Mme Haddad demande un devis de peinture'], [4, 16, 1.6, 'Relances', '16 h, à valider', 'Mercredi, 3 h 20', 'Trois factures ont dépassé l’échéance']]
  },
  cabinet: {
    deja: [[0, 9, 3, 'Dossier Marchand', '9 h à 12 h'], [1, 11, 5, 'Dossier Bonnet', '11 h à 16 h'], [2, 9, 2, 'Formation', '9 h'], [3, 14, 2, 'Réunion d’équipe', '14 h'], [4, 8, 4, 'Dossier Marchand', '8 h à 12 h']],
    mate: [[0, 15, 2, 'Mme Ferrand', '15 h, premier RDV', 'Dimanche, 18 h 40', 'Mme Ferrand cherche un premier rendez-vous'], [2, 14, 2, 'M. Renaud', '14 h, déplacé', 'Lundi, 7 h 40', 'M. Renaud ne peut plus venir ce matin'], [1, 8, 2, 'Mme Haddad', '8 h, à rappeler', 'Lundi, 22 h 10', 'Mme Haddad s’inquiète d’un courrier reçu ce soir'], [3, 11, 2, 'M. Lopes', '11 h, premier RDV', 'Mardi, 12 h 40', 'M. Lopes a reçu une lettre recommandée'], [4, 16, 1.6, 'Point TVA', '16 h, à valider', 'Mercredi, 3 h 20', 'L’échéance de TVA approche']]
  }
};

const etat = { metier: 'batiment', coches: new Set(), ouvert: 0 };
const attendre = ms => new Promise(r => setTimeout(r, ms));
const DOUX = 'cubic-bezier(.22,.8,.24,1)';

/* ---------- Titre : les mots montent l'un après l'autre ---------- */
if (!calme) {
  const mots = $('h1').textContent.split(' ');
  $('h1').setAttribute('aria-label', $('h1').textContent);
  $('h1').replaceChildren(...mots.flatMap((m, i) => { const a = el('span', '', 'mot nb'), b = el('span', m); a.ariaHidden = 'true'; b.style.setProperty('--i', i); a.append(b); return [a, ' ']; }));
}

/* ---------- Agenda ---------- */
let tourAgenda = 0;
function dire(b, t) { $('fQui').textContent = insec(b); $('fQuoi').textContent = insec(t); }
function agenda() {
  const s = SEMAINES[etat.metier], g = $('gr'), jours = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'];
  const h = el('div', '', 'h');
  [8, 10, 12, 14, 16].forEach(x => { const i = el('span', insec(x + ' h')); i.style.top = (x - 8) * 40 + 'px'; h.append(i); });
  const cols = jours.map((_, i) => el('div', '', i > 2 ? 'x' : ''));
  const bloc = (r, n) => { const e = el('p', '', n ? 'e n' : 'e'); e.style.top = (r[1] - 8) * 40 + 2 + 'px'; e.style.height = r[2] * 40 - 5 + 'px'; e.append(el('strong', r[3]), insec(r[4])); cols[r[0]].append(e); return e; };
  s.deja.forEach(r => bloc(r)); s.blocs = s.mate.map(r => bloc(r, 1));
  g.replaceChildren(el('b'), ...jours.map((j, i) => el('b', j, i > 2 ? 'x' : '')), h, ...cols);
  bilan();
}
function bilan() { $('arrivee').classList.remove('sonne'); dire('Semaine à jour.', 'Tout a été traité sans vous interrompre.'); }
async function jouerAgenda() {
  const moi = ++tourAgenda, s = SEMAINES[etat.metier], fini = () => moi !== tourAgenda;
  if (calme) return bilan();
  const visibles = s.mate.map((r, i) => [r, s.blocs[i]]).filter(([, e]) => e.offsetParent);
  visibles.forEach(([, e]) => { e.getAnimations().forEach(a => a.cancel()); e.classList.add('attend'); });
  dire('Semaine en cours.', 'mAIte prend les appels.');
  await attendre(700);
  for (const [r, e] of visibles) {
    if (fini()) return;
    dire(r[5], r[6]); $('arrivee').classList.add('sonne');
    $('arrivee').animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 450, easing: DOUX });
    await attendre(1000);
    if (fini()) return;
    $('arrivee').classList.remove('sonne');
    const a = $('arrivee').getBoundingClientRect(), b = e.getBoundingClientRect();
    e.classList.remove('attend'); e.style.zIndex = 5;
    const vol = e.animate([
      { opacity: 0, transform: `translate(${a.left - b.left}px,${a.top - b.top}px) scale(.92)` },
      { opacity: 1, offset: .25 },
      { opacity: 1, transform: 'none' }], { duration: 800, easing: 'cubic-bezier(.5,0,.15,1)' });
    await vol.finished.catch(() => {});
    e.style.zIndex = '';
    e.animate([{ boxShadow: '0 0 0 0 #14859088' }, { boxShadow: '0 0 0 12px #14859000' }], { duration: 700, easing: 'ease-out' });
    await attendre(260);
  }
  if (!fini()) { bilan(); $('arrivee').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400 }); }
}
$('rejouer').addEventListener('click', jouerAgenda);

/* ---------- Volets (services et questions) ---------- */
function basculer(b, ouvrir) { b.setAttribute('aria-expanded', ouvrir); b.nextElementSibling.inert = !ouvrir; }
const groupes = (racine, garder) => racine.addEventListener('click', e => {
  const b = e.target.closest('.pli>button'); if (!b) return;
  const o = b.getAttribute('aria-expanded') !== 'true';
  racine.querySelectorAll('.pli>button').forEach(x => { if (x !== b) basculer(x, false); });
  basculer(b, o); garder?.(o ? [...racine.querySelectorAll('.pli>button')].indexOf(b) : -1);
});
groupes($('cats'), i => etat.ouvert = i); groupes($('faq'));
document.querySelectorAll('#faq .pli>button').forEach((b, i) => basculer(b, i === 0));

function services() {
  $('cats').replaceChildren(...TACHES.map(([nom, liste], k) => {
    const c = el('div', '', 'pli'), b = el('button'), v = el('div', '', 'volet'), d = el('div'), g = el('div', '', 'taches');
    b.type = 'button'; const x = el('span', '', 'croix'); x.ariaHidden = 'true';
    b.append(el('strong', nom), el('span', RESUMES[k]), x);
    liste.filter(t => !t[2] || t[2] === etat.metier).forEach(([titre, detail]) => {
      const l = el('label', '', 't'), i = el('input'), s = el('span');
      i.type = 'checkbox'; i.value = titre; i.checked = etat.coches.has(titre);
      s.append(el('b', titre), el('small', detail)); l.append(i);
      l.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.500l4 4L18 8"/></svg>'); l.append(s); g.append(l);
    });
    d.append(g); v.append(d); c.append(b, v); basculer(b, k === etat.ouvert); return c;
  }));
  compter();
}
const visibles = () => [...document.querySelectorAll('.t input:checked')].map(i => i.value);
let contactVu = false;
function compter() {
  const v = visibles(), n = v.length;
  document.querySelectorAll('#cats .pli').forEach((p, k) => { const c = p.querySelectorAll('input:checked').length, s = p.querySelector('button>span'); s.textContent = c ? c + (c > 1 ? ' tâches cochées' : ' tâche cochée') : insec(RESUMES[k]); s.classList.toggle('plein', c > 0); });
  if (n) $('compte').textContent = n + (n > 1 ? ' tâches cochées' : ' tâche cochée');
  const la = n > 0 && !contactVu; $('barre').classList.toggle('la', la); $('barre').inert = !la;
  $('recap').hidden = !n; $('recap').textContent = 'À déléguer : ' + v.join(', ') + '.';
}
$('cats').addEventListener('change', e => { etat.coches[e.target.checked ? 'add' : 'delete'](e.target.value); compter(); });

/* ---------- L'appel, réplique par réplique ---------- */
let tourAppel = 0, appelVu = false;
$('barres').replaceChildren(...Array.from({ length: 64 }, (_, i) => { const b = el('i'); b.style.height = 18 + 78 * Math.abs(Math.sin(i * .9) * Math.cos(i * .37 + 1)) + '%'; b.className = 'lu'; return b; }));
function appel() {
  const a = APPELS[etat.metier];
  tourAppel++;
  $('aT').textContent = a.t; $('aS').textContent = a.s; $('aM').textContent = a.m;
  $('aD').replaceChildren(...a.d.map(([q, txt]) => { const l = el('li', '', q); l.append(el('b', q === 'm' ? 'mAIte' : 'Au téléphone'), el('span', txt)); return l; }));
  $('aR').replaceChildren(...a.r.map(([t, d]) => { const l = el('li'), x = el('div'); l.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7"/></svg>'; x.append(el('b', t), d); l.append(x); return l; }));
  document.querySelectorAll('.barres i').forEach(b => b.classList.add('lu'));
}
async function jouerAppel() {
  const moi = ++tourAppel, l = [...$('aD').children], r = [...$('aR').children], b = [...$('barres').children];
  if (calme) return;
  [...l, ...r].forEach(x => x.classList.add('avant')); b.forEach(x => x.classList.remove('lu'));
  const duree = l.map(x => 500 + x.lastChild.textContent.length * 17), total = duree.reduce((x, y) => x + y);
  await attendre(400);
  let passe = 0;
  for (let i = 0; i < l.length; i++) {
    if (moi !== tourAppel) return;
    l[i].classList.remove('avant');
    const de = Math.round(passe / total * b.length); passe += duree[i]; const a = Math.round(passe / total * b.length);
    for (let k = de; k < a; k++) { await attendre(duree[i] / (a - de)); if (moi !== tourAppel) return; b[k].classList.add('lu'); }
  }
  for (const x of r) { await attendre(380); if (moi !== tourAppel) return; x.classList.remove('avant'); }
}
$('reecouter').addEventListener('click', jouerAppel);

/* ---------- Métier : ?pour=cabinet ouvre directement la bonne version ---------- */
function metier(m) {
  etat.metier = m; document.querySelector(`[name=metier][value=${m}]`).checked = true;
  tourAgenda++; agenda(); services(); appel(); insecables(document.body);
}
document.querySelectorAll('[name=metier]').forEach(r => r.addEventListener('change', () => { metier(r.value); jouerAgenda(); if (appelVu) jouerAppel(); }));
metier(new URLSearchParams(location.search).get('pour') === 'cabinet' ? 'cabinet' : 'batiment');

/* ---------- Défilement ---------- */
const vu = (n, f, seuil) => { const o = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { o.disconnect(); f(); } }, { threshold: seuil }); o.observe(n); };
vu($('ag'), () => { jouerAgenda(); }, .3);
vu($('aD'), () => { appelVu = true; jouerAppel(); }, .25);
new IntersectionObserver(es => { contactVu = es[0].isIntersecting; compter(); }, { rootMargin: '0px 0px -15% 0px' }).observe($('contact'));
if (!calme) document.querySelectorAll('[data-r]').forEach(n => { if (n.getBoundingClientRect().top > innerHeight) { n.classList.add('cache'); vu(n, () => n.classList.remove('cache'), 0); } });
let prevu = false;
function defile() {
  prevu = false; $('tete').classList.toggle('bouge', scrollY > 8);
  if (calme) return;
  const r = $('et').getBoundingClientRect();
  $('et').style.setProperty('--p', Math.min(1, Math.max(0, (innerHeight * .88 - r.top) / (innerHeight * .5))).toFixed(3));
}
addEventListener('scroll', () => { if (!prevu) { prevu = true; requestAnimationFrame(defile); } }, { passive: true }); defile();

/* ---------- Contact ---------- */
function message() {
  const v = visibles(), m = $('msg').value.trim();
  return ['Bonjour Yanis,', '', `Je suis ${$('nom').value.trim()}, ${$('act').value.trim()}.`, 'Je voudrais réserver 20 minutes pour parler de mAIte.',
    ...(m ? ['', 'Ce qui me prend le plus de temps : ' + m] : []), ...(v.length ? ['', 'Ce que je voudrais déléguer :', ...v.map(x => '- ' + x)] : []), '', 'Pour me joindre : ' + $('tel').value.trim()].join('\r\n');
}
$('form').addEventListener('submit', e => {
  e.preventDefault();
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('mAIte : 20 minutes pour en parler')}&body=${encodeURIComponent(message())}`;
  $('etat').textContent = 'Votre messagerie s’ouvre, il reste à appuyer sur Envoyer. Rien ne s’ouvre ? Copiez le message et envoyez-le à ' + EMAIL + '.';
});
$('copier').addEventListener('click', async () => {
  if (!$('form').reportValidity()) return;
  try { await navigator.clipboard.writeText(message()); $('etat').textContent = 'Message copié. Collez-le dans un email à ' + EMAIL + '.'; }
  catch { $('etat').textContent = 'La copie est bloquée par votre navigateur. Écrivez directement à ' + EMAIL + '.'; }
});
}
