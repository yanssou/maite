{
const $ = id => document.getElementById(id);
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const EMAIL = 'yanis.ikhe@gmail.com';

/* ---------- Contenu ---------- */
const HEURES = [7, 9, 11, 13, 16, 19, 22, 3];
const FICHES = {
  batiment: {
    7: ['7 h 10', 'Le négoce de matériaux', 'Plaques livrées à 10 h au lieu de 8 h', 'Client prévenu, planning du jour décalé.'],
    9: ['9 h 25', 'Mme Ferrand', 'Un devis pour refaire sa salle de bain', 'Visite calée jeudi à 17 h 30. Photos demandées par SMS.'],
    11: ['11 h 40', 'Vous, depuis le camion', 'Devis dicté : 42 m² de ragréage', 'Mis au propre. Il attend votre feu vert.'],
    13: ['13 h 05', 'Vous, en photo', 'Ticket de caisse : visserie, disques', 'Classé avec les achats du chantier Bonnet.'],
    16: ['16 h 30', 'M. Lopes', 'Devis envoyé il y a 10 jours, silence', 'Relancé. Il signe, il veut commencer en mars.'],
    19: ['19 h 15', 'Chantier Bonnet', 'Terminé et réglé', 'Demande d’avis Google envoyée à la cliente.'],
    22: ['22 h 05', 'M. Kaci', 'Son chauffe-eau fuit', 'Passage calé demain à 8 h. SMS de confirmation parti.'],
    3: ['3 h 20', 'Vos factures', 'Trois ont dépassé l’échéance', 'Relances rédigées, à valider avec le café.']
  },
  cabinet: {
    7: ['7 h 40', 'M. Renaud', 'Ne peut plus venir à 9 h', 'Déplacé à mardi 14 h. Le créneau est rouvert.'],
    9: ['9 h 25', 'Mme Ferrand', 'Premier rendez-vous, demande vos tarifs', 'Tarifs donnés. Elle vient vendredi à 11 h.'],
    11: ['11 h 15', 'Dossier Marchand', 'Il manque deux pièces', 'Réclamées par email. Rappel prévu jeudi.'],
    13: ['13 h 00', 'Quatre appels', 'Pendant votre déjeuner', 'Deux rendez-vous pris, deux messages résumés.'],
    16: ['16 h 45', 'Vous, entre deux portes', 'Compte rendu dicté', 'Mis en forme. À relire avant envoi.'],
    19: ['19 h 30', 'L’agenda de demain', 'Six rendez-vous à confirmer', 'Cinq confirmés, un déplacé.'],
    22: ['22 h 10', 'Mme Haddad', 'Un courrier reçu ce soir l’inquiète', 'Rappel noté en tête de votre matinée.'],
    3: ['3 h 20', 'Vos échéances', 'La TVA tombe la semaine prochaine', 'Factures manquantes listées, rappel posé.']
  }
};
// [catégorie, [[titre, détail, métier facultatif]]]
const TACHES = [
  ['Téléphone et rendez-vous', [
    ['Répondre aux appels, 24 h/24 et 7 j/7', 'Quand vous avez les mains prises, le dimanche et en août.'],
    ['Fixer, déplacer et confirmer les rendez-vous', 'Directement dans l’agenda que vous utilisez déjà.'],
    ['Trier les urgences', 'Vous décidez de ce qui mérite de vous réveiller.'],
    ['Prévenir le client d’un retard', 'Un mot de vous, et il reçoit un message propre.', 'batiment'],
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
    t: '22 h 05, un chauffe-eau fuit', s: 'Vous avez fini votre journée. Le client, lui, a les pieds dans l’eau.',
    d: [['m', 'Bonsoir, Plomberie Morel. Je suis mAIte, l’assistant IA de l’entreprise. Je vous écoute.'],
      ['c', 'Ah, un robot. Bon. Mon chauffe-eau fuit, y en a partout.'],
      ['m', 'D’accord. Vous avez pu couper l’arrivée d’eau ?'],
      ['c', 'Oui, c’est fait. Ça goutte encore un peu.'],
      ['m', 'M. Morel peut passer demain à 8 h. Si ça repart cette nuit, rappelez et je vous le passe.'],
      ['c', 'Demain 8 h, ça me va.'],
      ['m', 'C’est noté. Vous recevez un SMS avec l’heure et le nom.']],
    m: 'Ce que vous trouvez à 7 h', r: [['Dans l’agenda', '8 h, M. Kaci, avec l’adresse et le code de l’immeuble.'], ['Dans vos messages', 'Un résumé de l’appel en trois lignes.'], ['Chez le client', 'Un SMS de confirmation, et personne d’autre à appeler.']]
  },
  cabinet: {
    t: '12 h 40, une lettre recommandée', s: 'Vous êtes à table. La personne au bout du fil tient un courrier qu’elle ne comprend pas.',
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
const insec = t => t.replace(/(\d) (?=h\b|m²|jours|minutes|\d)/g, '$1\u00a0').replace(/(\d\u00a0h) (?=\d)/g, '$1\u00a0').replace(/ (?=[?:;!])/g, '\u00a0');
function insecables(racine) {
  const w = document.createTreeWalker(racine, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) { const n = w.currentNode, t = insec(n.data); if (t !== n.data && n.parentNode.tagName !== 'SCRIPT') n.data = t; }
}

/* ---------- Le téléphone ---------- */
const CX = 280, CY = 392, ORB = 130, T = 36;
const cercle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const pos = HEURES.map((h, i) => { const a = (-90 + 45 * i) * Math.PI / 180; return [CX + ORB * Math.cos(a), CY + ORB * Math.sin(a)]; });
$('rouePath').setAttribute('d', cercle(CX, CY, 177) + pos.map(p => cercle(...p, T)).join(''));
$('roueBord').setAttribute('d', pos.map(p => cercle(...p, T)).join(''));
const lib = h => h + ' h';
$('plaque').innerHTML = HEURES.map((h, i) => `<g class="plq" data-h="${h}"><circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="${T + 3}"/><text x="${pos[i][0]}" y="${pos[i][1] + 9}">${lib(h)}</text></g>`).join('');
$('touches').innerHTML = HEURES.map((h, i) => `<g class="touche" role="button" tabindex="0" data-i="${i}" aria-label="Voir ce que mAIte fait à ${lib(h)}"><circle cx="${pos[i][0]}" cy="${pos[i][1]}" r="${T}"/></g>`).join('');

// Cordon torsadé : une spirale posée sur une courbe
{
  const P = [[528, 160], [640, 330], [560, 640], [1300, 600]];
  let d = '';
  for (let k = 0; k <= 1100; k++) {
    const t = k / 1100, u = 1 - t, b = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
    const x = P.reduce((s, p, i) => s + p[0] * b[i], 0), y = P.reduce((s, p, i) => s + p[1] * b[i], 0);
    const w = t * 2 * Math.PI * 52, r = 15 * Math.min(1, t * 25);
    d += (k ? 'L' : 'M') + (x + r * Math.cos(w)).toFixed(1) + ' ' + (y + r * Math.sin(w)).toFixed(1);
  }
  $('cordA').setAttribute('d', d); $('cordB').setAttribute('d', d);
}

const etat = { metier: 'batiment', i: 1, coches: new Set() };
const hero = document.querySelector('.hero');

function fiche() {
  const h = HEURES[etat.i], f = FICHES[etat.metier][h];
  ['sH', 'sD', 'sO', 'sF'].forEach((id, k) => $(id).textContent = insec(f[k]));
  document.querySelectorAll('.plq').forEach(p => p.classList.toggle('on', +p.dataset.h === h));
  document.querySelectorAll('.touche').forEach((p, k) => p.setAttribute('aria-pressed', k === etat.i));
  hero.classList.toggle('nuit', h === 22 || h === 3);
}

let jeton = 0;
async function composer(i) {
  const moi = ++jeton;
  etat.i = i;
  if (calme || !$('roue').animate) return fiche();
  const a = (67.5 - 22 - (-90 + 45 * i) + 720) % 360 || 360, aller = 260 + a * 1.5;
  $('roue').getAnimations().forEach(x => x.cancel());
  const tour = $('roue').animate([
    { transform: 'rotate(0)', easing: 'ease-in-out' },
    { transform: `rotate(${a}deg)`, offset: .42, easing: 'linear' },
    { transform: `rotate(${a}deg)`, offset: .48, easing: 'linear' },
    { transform: 'rotate(0)' }], { duration: aller * 2.2 });
  try { await tour.finished; } catch { return; }
  if (moi !== jeton) return;
  fiche();
  $('bouche').setAttribute('d', 'M258 414Q280 408 302 414Q300 448 280 448Q260 448 258 414Z');
  $('corps').animate([0, -2, 2, -2, 2, -1, 0].map(r => ({ transform: `rotate(${r}deg)` })), { duration: 420 });
  $('slip').animate([{ transform: 'translateY(-26px) rotate(1deg)' }, { transform: 'rotate(-1.5deg)' }], { duration: 300, easing: 'ease-out' });
  setTimeout(() => $('bouche').setAttribute('d', 'M250 416Q280 446 310 416'), 900);
}
$('touches').addEventListener('click', e => { const t = e.target.closest('.touche'); if (t) composer(+t.dataset.i); });
$('touches').addEventListener('keydown', e => { const t = e.target.closest('.touche'); if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); composer(+t.dataset.i); } });
if (!calme) hero.addEventListener('pointermove', e => {
  const r = document.querySelector('.mate').getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height * .62, n = Math.hypot(x, y) || 1, k = Math.min(1, n / 160);
  $('yeux').style.transform = `translate(${x / n * 8 * k}px,${y / n * 7 * k}px)`;
}, { passive: true });

/* ---------- Le bon à cocher ---------- */
const el = (tag, txt, cls) => { const n = document.createElement(tag); if (txt) n.textContent = txt; if (cls) n.className = cls; return n; };
function bon() {
  $('cats').replaceChildren(...TACHES.map(([nom, liste]) => {
    const c = el('div', '', 'cat'); c.append(el('h3', nom));
    liste.filter(t => !t[2] || t[2] === etat.metier).forEach(([titre, detail]) => {
      const l = el('label', '', 't'), i = el('input'), s = el('span');
      i.type = 'checkbox'; i.value = titre; i.checked = etat.coches.has(titre);
      s.append(el('b', titre), el('small', detail));
      l.append(i); l.insertAdjacentHTML('beforeend', '<svg viewBox="0 0 42 40" aria-hidden="true"><path d="M6 22L15 33L37 5"/></svg>'); l.append(s); c.append(l);
    });
    return c;
  }));
  compter();
}
const visibles = () => [...document.querySelectorAll('.t input:checked')].map(i => i.value);
function compter() {
  const v = visibles(), n = v.length;
  $('compte').textContent = !n ? 'Rien de coché pour l’instant.' : n === 1 ? '1 tâche à déléguer.' : n + ' tâches à déléguer.';
  $('recap').hidden = !n; $('recap').textContent = 'À déléguer : ' + v.join(', ') + '.';
}
$('bon').addEventListener('change', e => { etat.coches[e.target.checked ? 'add' : 'delete'](e.target.value); compter(); });
$('bon').addEventListener('submit', e => e.preventDefault());

/* ---------- L'appel ---------- */
function appel() {
  const a = APPELS[etat.metier];
  $('aT').textContent = a.t; $('aS').textContent = a.s; $('aM').textContent = a.m;
  $('aD').replaceChildren(...a.d.map(([q, txt]) => { const l = el('li', '', q); l.append(el('b', q === 'm' ? 'mAIte' : 'Au téléphone'), txt); return l; }));
  $('aR').replaceChildren(...a.r.map(([t, d]) => { const l = el('li'); l.append(el('b', t), d); return l; }));
}

/* ---------- Métier : ?pour=cabinet ouvre directement la bonne version ---------- */
function metier(m) {
  etat.metier = m; document.body.dataset.metier = m;
  const rdv = el('span', 'rendez-vous.', 'bloc');
  $('h1a').replaceChildren(...(m === 'cabinet' ? ['Vous êtes en ', rdv] : ['Vous êtes sur un toit.']));
  document.querySelector(`[name=metier][value=${m}]`).checked = true;
  fiche(); bon(); appel(); insecables(document.body);
}
document.querySelectorAll('[name=metier]').forEach(r => r.addEventListener('change', () => metier(r.value)));
metier(new URLSearchParams(location.search).get('pour') === 'cabinet' ? 'cabinet' : 'batiment');

/* ---------- Contact ---------- */
function message() {
  const v = visibles(), m = $('msg').value.trim();
  return ['Bonjour Yanis,', '', `Je suis ${$('nom').value.trim()}, ${$('act').value.trim()}.`, 'Je voudrais réserver 20 minutes pour parler de mAIte.',
    ...(m ? ['', 'Ce qui déborde : ' + m] : []), ...(v.length ? ['', 'Ce que je voudrais déléguer :', ...v.map(x => '- ' + x)] : []), '', 'Pour me joindre : ' + $('tel').value.trim()].join('\r\n');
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
