/* Cadran — démo interactive. Toutes les données sont fictives. */
const CONFIG = { cabinet: 'Cabinet Démo', ville: 'Toulouse', user: 'Camille Roux', prenom: 'Camille', role: 'Expert-comptable associée', initials: 'CR', tauxHoraire: 85 };
const TODAY = new Date(2026, 11, 21); // date figée pour la démo
const TEAM = { CR: 'Camille Roux', YB: 'Yanis Benali', LM: 'Léa Martin', HP: 'Hugo Petit' };

/* ---------- Données ---------- */
const CLIENTS = [
  { id: 'lumi', nom: 'Boulangerie Lumière', forme: 'SARL', act: 'Boulangerie-pâtisserie', tva: 'Mensuelle', tvaDay: 19, resp: 'YB', etape: 1, avc: 38, hon: 4200, temps: 41, manq: 6, risque: 'Simplifiée', ldm: 'Signée', sal: 7, ca: 612000, rates: [.70, .20, .10], ef: { pdp: true, recep: true, annuaire: true, fourn: 72, taille: 'PME' }, revue: '2026-03-12' },
  { id: 'mist', nom: 'Garage Mistral Auto', forme: 'SAS', act: 'Réparation automobile', tva: 'Mensuelle', tvaDay: 23, resp: 'LM', etape: 2, avc: 61, hon: 5600, temps: 52, manq: 0, risque: 'Standard', ldm: 'Signée', sal: 5, ca: 840000, rates: [0, 0, 1], ef: { pdp: true, recep: true, annuaire: false, fourn: 54, taille: 'PME' }, revue: '2026-01-20' },
  { id: 'brik', nom: 'SCI Brique Rose', forme: 'SCI (IS)', act: 'Location immobilière', tva: 'CA12', resp: 'CR', etape: 2, avc: 70, hon: 1800, temps: 26, manq: 1, risque: 'Renforcée', ldm: 'Signée', sal: 0, ca: 96000, rates: [0, 0, 1], ef: { pdp: false, recep: false, annuaire: false, fourn: 20, taille: 'Micro' }, revue: '2025-11-04' },
  { id: 'okra', nom: 'Studio Okra', forme: 'EURL', act: 'Design graphique', tva: 'CA12', resp: 'LM', etape: 3, avc: 82, hon: 2100, temps: 14, manq: 0, risque: 'Simplifiée', ldm: 'À renouveler', sal: 0, ca: 118000, rates: [0, 0, 1], ef: { pdp: true, recep: true, annuaire: true, fourn: 95, taille: 'Micro' }, revue: '2026-06-02' },
  { id: 'autan', nom: 'Transports Autan', forme: 'SAS', act: 'Transport routier', tva: 'Mensuelle', tvaDay: 24, resp: 'YB', etape: 1, avc: 44, hon: 7800, temps: 96, manq: 3, risque: 'Standard', ldm: 'Signée', sal: 23, ca: 2350000, rates: [0, 0, 1], ef: { pdp: false, recep: true, annuaire: false, fourn: 38, taille: 'PME' }, revue: '2026-02-14' },
  { id: 'canal', nom: 'Pharmacie du Canal', forme: 'SELARL', act: 'Officine', tva: 'Mensuelle', tvaDay: 19, resp: 'CR', etape: 2, avc: 58, hon: 6900, temps: 63, manq: 0, risque: 'Standard', ldm: 'Signée', sal: 9, ca: 1980000, rates: [.15, .25, .60], ef: { pdp: true, recep: true, annuaire: true, fourn: 88, taille: 'PME' }, revue: '2026-04-30' },
  { id: 'vidal', nom: 'Dr Inès Vidal', forme: 'BNC', act: 'Médecin généraliste', tva: 'Exonérée', resp: 'LM', etape: 0, avc: 12, hon: 1400, temps: 9, manq: 4, risque: 'Simplifiée', ldm: 'Envoyée', sal: 1, ca: 164000, rates: [0, 0, 0], ef: { pdp: false, recep: true, annuaire: true, fourn: 60, taille: 'Micro' }, revue: '2026-09-10' },
  { id: 'jard', nom: 'Les Jardins de Garonne', forme: 'SARL', act: 'Paysagiste', tva: 'Mensuelle', tvaDay: 19, resp: 'YB', etape: 2, avc: 66, hon: 3900, temps: 47, manq: 2, risque: 'Simplifiée', ldm: 'Signée', sal: 6, ca: 520000, rates: [0, .35, .65], ef: { pdp: true, recep: false, annuaire: false, fourn: 41, taille: 'PME' }, revue: '2026-05-18' },
  { id: 'safr', nom: 'Épicerie Safran', forme: 'SAS', act: 'Épicerie fine', tva: 'Mensuelle', tvaDay: 24, resp: 'LM', etape: 1, avc: 35, hon: 3300, temps: 44, manq: 5, risque: 'Standard', ldm: 'Signée', sal: 3, ca: 410000, rates: [.80, 0, .20], ef: { pdp: false, recep: false, annuaire: false, fourn: 25, taille: 'TPE' }, revue: '2026-01-08' },
  { id: 'bois', nom: 'Atelier Bois & Fil', forme: 'EI', act: 'Menuiserie', tva: 'CA12', resp: 'YB', etape: 3, avc: 79, hon: 1600, temps: 12, manq: 0, risque: 'Simplifiée', ldm: 'Signée', sal: 0, ca: 132000, rates: [0, .4, .6], ef: { pdp: true, recep: true, annuaire: true, fourn: 80, taille: 'Micro' }, revue: '2026-07-22' },
  { id: 'pont', nom: 'Clinique vétérinaire des Ponts', forme: 'SELAS', act: 'Vétérinaire', tva: 'Mensuelle', tvaDay: 19, resp: 'CR', etape: 2, avc: 63, hon: 6200, temps: 58, manq: 0, risque: 'Simplifiée', ldm: 'Signée', sal: 11, ca: 1240000, rates: [0, 0, 1], ef: { pdp: true, recep: true, annuaire: true, fourn: 91, taille: 'PME' }, revue: '2026-08-03' },
  { id: 'cmpt', nom: "Le Comptoir d'Oc", forme: 'SARL', act: 'Restauration', tva: 'Mensuelle', tvaDay: 18, resp: 'LM', etape: 0, avc: 22, hon: 4500, temps: 71, manq: 9, risque: 'Renforcée', ldm: 'À renouveler', sal: 8, ca: 690000, rates: [0, .92, .08], ef: { pdp: false, recep: false, annuaire: false, fourn: 15, taille: 'PME' }, revue: '2025-10-15' },
];
const ETAPES = ['Collecte', 'Saisie', 'Révision', 'Bilan', 'Liasse', 'AG'];
const byId = id => CLIENTS.find(c => c.id === id);

// Échéancier fiscal et social généré depuis les dossiers
const ECH = [];
(function buildEch() {
  const add = (date, c, oblig, type, statut) => ECH.push({ id: ECH.length + 1, date, client: c.id, oblig, type, statut, resp: c.resp });
  const isIS = c => ['SARL', 'SAS', 'SELARL', 'SELAS', 'EURL', 'SCI (IS)'].includes(c.forme);
  CLIENTS.forEach(c => {
    add('2026-12-15', c, 'CFE 2026 — solde', 'Fiscal', 'Déposé');
    if (c.tva === 'Mensuelle') {
      let st = 'Déposé';
      if (c.id === 'mist') st = 'À faire';
      if (c.id === 'autan') st = 'Prêt';
      if (c.id === 'cmpt') st = 'En retard';
      add(`2026-12-${c.tvaDay}`, c, 'TVA CA3 — novembre', 'Fiscal', st);
      add(`2027-01-${c.tvaDay}`, c, 'TVA CA3 — décembre', 'Fiscal', 'À faire');
      add(`2027-02-${c.tvaDay}`, c, 'TVA CA3 — janvier', 'Fiscal', 'À faire');
    }
    if (c.tva === 'CA12') { add('2026-12-15', c, 'Acompte TVA CA12 — décembre', 'Fiscal', 'Déposé'); add('2027-05-05', c, 'TVA CA12 — exercice 2026', 'Fiscal', 'À faire'); }
    if (c.sal > 0) {
      add('2026-12-15', c, 'DSN — novembre', 'Social', 'Déposé');
      add('2027-01-15', c, 'DSN — décembre', 'Social', 'À faire');
      add('2027-02-15', c, 'DSN — janvier', 'Social', 'À faire');
    }
    if (isIS(c)) { add('2026-12-15', c, 'Acompte IS n°4', 'Fiscal', 'Déposé'); add('2027-03-15', c, 'Acompte IS n°1', 'Fiscal', 'À faire'); add('2027-05-19', c, 'Liasse fiscale 2065', 'Fiscal', 'À faire'); }
    if (c.forme === 'BNC') add('2027-05-19', c, 'Déclaration 2035', 'Fiscal', 'À faire');
    if (c.forme === 'EI') add('2027-05-19', c, 'Liasse BIC 2031', 'Fiscal', 'À faire');
  });
  ECH.sort((a, b) => a.date.localeCompare(b.date));
})();

const PIECES = [
  { id: 1, client: 'lumi', four: 'Moulins de Garonne', date: '2026-12-17', ht: 1840.00, taux: .055, compte: '601100', lib: 'Achats farines', statut: 'À valider', conf: 98 },
  { id: 2, client: 'mist', four: 'Pièces Auto Sud', date: '2026-12-18', ht: 2316.50, taux: .2, compte: '607000', lib: 'Achats pièces détachées', statut: 'À valider', conf: 96 },
  { id: 3, client: 'cmpt', four: 'Métro Toulouse', date: '2026-12-18', ht: 963.20, taux: .055, compte: '601000', lib: 'Achats denrées', statut: 'À valider', conf: 91 },
  { id: 4, client: 'autan', four: 'Station Total Lespinasse', date: '2026-12-19', ht: 1288.40, taux: .2, compte: '606100', lib: 'Carburant', statut: 'À valider', conf: 87 },
  { id: 5, client: 'canal', four: 'Répartiteur Occitan', date: '2026-12-16', ht: 18422.00, taux: .021, compte: '607000', lib: 'Achats médicaments', statut: 'Comptabilisée', conf: 99 },
  { id: 6, client: 'jard', four: 'Pépinières du Lauragais', date: '2026-12-15', ht: 742.00, taux: .1, compte: '602200', lib: 'Fournitures végétaux', statut: 'Comptabilisée', conf: 97 },
  { id: 7, client: 'mist', four: 'Pièces Auto Sud', date: '2026-12-18', ht: 2316.50, taux: .2, compte: '607000', lib: 'Achats pièces détachées', statut: 'Doublon ?', conf: 99 },
  { id: 8, client: 'okra', four: 'Adobe Ireland', date: '2026-12-14', ht: 71.99, taux: .2, compte: '651000', lib: 'Abonnement logiciel', statut: 'Comptabilisée', conf: 95 },
];
const NEW_PIECES = [
  { client: 'safr', four: 'Thés & Épices du Monde', ht: 1124.00, taux: .055, compte: '607000', lib: 'Achats marchandises', conf: 94 },
  { client: 'pont', four: 'Centravet Sud', ht: 3480.60, taux: .2, compte: '607000', lib: 'Achats médicaments vétérinaires', conf: 97 },
  { client: 'bois', four: 'Scierie de la Montagne Noire', ht: 2190.00, taux: .2, compte: '601000', lib: 'Achats bois', conf: 93 },
  { client: 'lumi', four: 'EDF Entreprises', ht: 612.40, taux: .2, compte: '606100', lib: 'Électricité', conf: 99 },
];

const DEMANDES = [
  { id: 1, client: 'lumi', objet: 'Relevés bancaires de novembre', envoye: '2026-12-08', relances: 2, statut: 'En attente' },
  { id: 2, client: 'cmpt', objet: 'Z de caisse octobre et novembre', envoye: '2026-12-02', relances: 3, statut: 'En retard' },
  { id: 3, client: 'safr', objet: 'Factures fournisseurs manquantes (5)', envoye: '2026-12-10', relances: 1, statut: 'En attente' },
  { id: 4, client: 'vidal', objet: 'Relevé SNIIRAM 2026', envoye: '2026-12-11', relances: 1, statut: 'En attente' },
  { id: 5, client: 'autan', objet: 'Variables de paie décembre', envoye: '2026-12-15', relances: 0, statut: 'En attente' },
  { id: 6, client: 'mist', objet: 'Inventaire du stock au 31/12', envoye: '2026-12-16', relances: 0, statut: 'Planifiée' },
  { id: 7, client: 'jard', objet: 'Contrat de crédit-bail camion', envoye: '2026-12-01', relances: 1, statut: 'Reçue' },
  { id: 8, client: 'brik', objet: 'Justificatif virement 1 240 €', envoye: '2026-12-09', relances: 2, statut: 'En attente' },
];
const MODELES = ['Relevés bancaires du mois', 'Factures fournisseurs manquantes', 'Variables de paie', 'Inventaire du stock au 31/12', 'Justificatif d\'une opération bancaire', 'Pièce d\'identité du dirigeant (LCB-FT)'];
const CHAT = [
  { me: false, t: 'Bonjour, je vous ai déposé les factures de décembre sur le portail. Il manque encore celle d\'EDF, je la reçois la semaine prochaine.', h: '09:14' },
  { me: true, t: 'Merci Mme Rey, tout est bien arrivé : 23 pièces, déjà pré-comptabilisées. Pour EDF, Cadran vous relancera automatiquement le 28.', h: '09:20' },
  { me: false, t: 'Parfait. Et pour les relevés de novembre, je dois les télécharger où ?', h: '09:22' },
];

const NOTIFS = [
  ['TVA', 'Le Comptoir d\'Oc : CA3 de novembre en retard (échéance 18/12).', 'bad'],
  ['Banque', '1 284 opérations rapprochées cette nuit sur 12 dossiers.', 'info'],
  ['Portail', 'Les Jardins de Garonne a déposé le contrat de crédit-bail.', 'ok'],
  ['LCB-FT', 'SCI Brique Rose : revue de vigilance renforcée dépassée.', 'warn'],
];

/* ---------- Utilitaires ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
const EUR = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR' });
const EUR0 = new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
const eur = n => EUR.format(n), eur0 = n => EUR0.format(n);
const nf = n => Math.round(n).toLocaleString('fr-FR');
const D = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
const MOIS_L = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const fd = s => { const d = D(s); return `${String(d.getDate()).padStart(2, '0')} ${MOIS[d.getMonth()]}`; };
const fdl = s => { const d = D(s); return `${d.getDate()} ${MOIS_L[d.getMonth()]} ${d.getFullYear()}`; };
const days = s => Math.round((D(s) - TODAY) / 864e5);
const cname = id => esc(byId(id).nom);
const pill = (t, k = '') => `<span class="pill ${k}">${esc(t)}</span>`;
const statutKind = s => ({ 'Déposé': 'ok', 'Prêt': 'info', 'À faire': '', 'En retard': 'bad', 'Comptabilisée': 'ok', 'À valider': 'info', 'Doublon ?': 'warn', 'Rapproché': 'ok', 'Proposé': 'info', 'À traiter': 'warn', 'Reçue': 'ok', 'En attente': 'warn', 'Planifiée': '', 'Signée': 'ok', 'À renouveler': 'warn', 'Envoyée': 'info', 'Simplifiée': 'ok', 'Standard': 'info', 'Renforcée': 'bad' }[s] ?? '');
const sp = s => pill(s, statutKind(s));
function rng(seed) { let s = 0; for (const ch of seed) s = (s * 31 + ch.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const clientOptions = (sel, filter = () => true) => CLIENTS.filter(filter).map(c => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${esc(c.nom)}</option>`).join('');
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 2800); }

function lineChart({ series, labels, w = 640, h = 230, fmt = v => nf(v), zero = false }) {
  const pad = { l: 56, r: 12, t: 14, b: 28 };
  const all = series.flatMap(s => s.data);
  let min = Math.min(...all), max = Math.max(...all);
  if (zero) min = Math.min(0, min);
  const span = (max - min) || 1; min -= span * .08; max += span * .08;
  const x = i => pad.l + i * (w - pad.l - pad.r) / (labels.length - 1);
  const y = v => pad.t + (1 - (v - min) / (max - min)) * (h - pad.t - pad.b);
  let g = '';
  for (let k = 0; k <= 3; k++) { const v = min + (max - min) * k / 3; g += `<line x1="${pad.l}" x2="${w - pad.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line-2)" stroke-dasharray="3 4"/><text x="${pad.l - 8}" y="${y(v) + 3}" text-anchor="end">${esc(fmt(v))}</text>`; }
  if (min < 0 && max > 0) g += `<line x1="${pad.l}" x2="${w - pad.r}" y1="${y(0)}" y2="${y(0)}" stroke="var(--bad)" stroke-dasharray="2 4" opacity=".6"/>`;
  labels.forEach((l, i) => { if (labels.length <= 12 || i % 2 === 0) g += `<text x="${x(i)}" y="${h - 8}" text-anchor="middle">${esc(l)}</text>`; });
  const paths = series.map(s => {
    const pts = s.data.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
    const last = s.data.length - 1;
    const area = s.dash ? '' : `<polygon points="${x(0).toFixed(1)},${h - pad.b} ${pts} ${x(last).toFixed(1)},${h - pad.b}" fill="url(#areaG)"/>`;
    return area + `<polyline fill="none" stroke="${s.color}" stroke-width="${s.width || 1.8}" ${s.dash ? `stroke-dasharray="${s.dash}"` : ''} stroke-linejoin="round" stroke-linecap="round" points="${pts}" class="${s.dash ? '' : 'draw'}"/>` + (s.dash ? '' : `<circle cx="${x(last)}" cy="${y(s.data[last])}" r="3.5" fill="${s.color}"/>`);
  }).join('');
  return `<svg class="chart" viewBox="0 0 ${w} ${h}" role="img"><defs><linearGradient id="areaG" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#33bbff" stop-opacity=".22"/><stop offset="1" stop-color="#33bbff" stop-opacity="0"/></linearGradient></defs>${g}${paths}</svg>`;
}
function ring(p, color = 'var(--cyan)', size = 150, label = '') {
  const r = size / 2 - 8, c = 2 * Math.PI * r;
  return `<svg class="ring" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="${p} %"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="var(--track)" stroke-width="6"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="${color}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}" transform="rotate(-90 ${size / 2} ${size / 2})" style="transition:stroke-dashoffset 1.6s var(--ease)"/><text x="50%" y="50%" text-anchor="middle" dy=".1em" style="font-family:var(--serif);font-size:${size / 4}px;fill:var(--text)">${p} %</text>${label ? `<text x="50%" y="66%" text-anchor="middle" style="font-family:var(--mono);font-size:9px;letter-spacing:.12em;fill:var(--muted)">${esc(label)}</text>` : ''}</svg>`;
}
const head = (label, title, p = '', actions = '') => `<div class="vhead"><div><span class="label">${label}</span><h1>${title}</h1>${p ? `<p>${p}</p>` : ''}</div>${actions ? `<div class="actions">${actions}</div>` : ''}</div>`;

/* ---------- Calculs métier ---------- */
function tvaCalc(c) {
  const r = rng(c.id + 'tva');
  const ventesTTCmois = c.ca / 12 * (.9 + r() * .2);
  const t = [.055, .10, .20];
  const lignes = t.map((taux, i) => { const base = ventesTTCmois * c.rates[i] / (1 + taux); return { taux, base, tva: base * taux }; }).filter(l => l.base > 0);
  const collectee = lignes.reduce((s, l) => s + l.tva, 0);
  const dedABS = collectee * (.32 + r() * .2);
  const dedImmo = r() > .6 ? 400 + r() * 2600 : 0;
  const credit = c.id === 'jard' ? 1180 : 0;
  const net = collectee - dedABS - dedImmo - credit;
  return { lignes, collectee, dedABS, dedImmo, credit, net };
}
function renta(c) { const valeur = c.temps * CONFIG.tauxHoraire; return { valeur, ratio: Math.round(c.hon * (TODAY.getMonth() + 1) / 12 / valeur * 100) }; }
function anomalies(c) {
  const A = {
    brik: [['bad', '471000 — Compte d\'attente non soldé', '1 240,00 € depuis le 09/09 : virement non identifié.'], ['warn', 'Loyers encaissés / bail', 'Écart de 310,00 € entre le bail et les encaissements de novembre.']],
    cmpt: [['bad', '530000 — Caisse créditrice', 'Solde créditeur de 418,20 € au 14/11 : Z de caisse manquants.'], ['warn', 'TVA collectée / CA', 'Écart de 612,00 € entre CA déclaré et CA comptabilisé (oct.).'], ['warn', 'Pourboires', '12 encaissements CB non ventilés.']],
    mist: [['warn', '401PIEC — Fournisseur débiteur', 'Pièces Auto Sud : −860,00 € (avoir non imputé).'], ['info', 'Doublon probable', 'Facture Pièces Auto Sud du 18/12 reçue deux fois.']],
    lumi: [['warn', 'Relevés bancaires', 'Novembre non reçu : 41 opérations non justifiées.']],
    autan: [['warn', 'Immobilisations', 'Facture camion 86 400 € HT comptabilisée en charges.'], ['info', 'Carburant', 'Remboursement TICPE à préparer (T4).']],
    safr: [['warn', 'Stocks', 'Variation de stock non saisie depuis l\'ouverture.']],
  };
  return A[c.id] || [['info', 'Aucune anomalie bloquante', 'Contrôles automatiques passés (TVA, lettrage, comptes d\'attente).']];
}
function bankLines(c) {
  const r = rng(c.id + 'bank');
  const T = [['PRLV URSSAF', -1, 900, 4200, '431000 · Urssaf', 99], ['VIR SEPA CLIENT', 1, 400, 6800, '411 · Facture client', 96], ['CB TOTALENERGIES', -1, 40, 140, '606100 · Carburant', 94], ['PRLV ORANGE PRO', -1, 39, 89, '626000 · Télécom', 99], ['PRLV DGFIP TVA', -1, 800, 7200, '445510 · TVA à décaisser', 99], ['REMISE CB', 1, 600, 4200, '511500 · Remise CB', 97], ['CB AMAZON EU', -1, 18, 260, '606400 · Fournitures', 81], ['VIR M. DUPONT', 1, 150, 1500, '', 0], ['PRLV LOYER', -1, 900, 2600, '613200 · Loyer', 98], ['CB RESTAURANT', -1, 24, 96, '625700 · Réception', 72], ['FRAIS BANCAIRES', -1, 12, 46, '627000 · Frais bancaires', 99], ['VIR INSTANTANE', -1, 120, 2400, '', 0]];
  return T.map((t, i) => {
    const m = +(t[2] + r() * (t[3] - t[2])).toFixed(2) * t[1];
    const conf = t[5] ? Math.max(60, t[5] - Math.round(r() * 6)) : 0;
    return { id: i, date: `2026-12-${String(1 + Math.floor(i * 1.6 + r())).padStart(2, '0')}`, lib: t[0], m, prop: t[4], conf, statut: conf ? (conf >= 90 ? 'Proposé' : 'Proposé') : 'À traiter' };
  });
}

/* ---------- Navigation ---------- */
const I = {
  cockpit: '<path d="M3 13a7 7 0 1 1 14 0"/><path d="M10 13l4-4"/>', ech: '<rect x="3" y="4" width="14" height="13" rx="2"/><path d="M3 8h14M7 2v4M13 2v4"/>', dossiers: '<path d="M3 6h5l2 2h7v8H3z"/>',
  pieces: '<path d="M5 2h7l4 4v12H5z"/><path d="M12 2v4h4"/>', banque: '<path d="M2 8l8-5 8 5M4 8v7M8 8v7M12 8v7M16 8v7M2 17h16"/>', revision: '<circle cx="9" cy="9" r="5.5"/><path d="M13 13l4 4"/>',
  tva: '<path d="M4 16L16 4"/><circle cx="6" cy="6" r="2"/><circle cx="14" cy="14" r="2"/>', paie: '<rect x="3" y="5" width="14" height="10" rx="2"/><circle cx="10" cy="10" r="2"/>', portail: '<path d="M3 5h14v9H8l-4 3v-3H3z"/>',
  efacture: '<path d="M5 2h10v16l-2.5-1.5L10 18l-2.5-1.5L5 18z"/><path d="M8 7h4M8 10h4"/>', honoraires: '<circle cx="10" cy="10" r="7"/><path d="M10 6v4l3 2"/>', lcb: '<path d="M10 2l7 3v5c0 4-3 7-7 8-4-1-7-4-7-8V5z"/>', prev: '<path d="M3 15l4-5 3 3 7-8"/>',
};
const ROUTES = [
  ['Pilotage', [['cockpit', 'Cockpit'], ['ech', 'Échéancier'], ['prev', 'Prévisionnel']]],
  ['Production', [['pieces', 'Pièces & OCR'], ['banque', 'Banque'], ['revision', 'Révision'], ['tva', 'TVA'], ['paie', 'Paie & DSN']]],
  ['Clients', [['dossiers', 'Dossiers'], ['portail', 'Portail client'], ['efacture', 'Facture électronique']]],
  ['Cabinet', [['honoraires', 'Temps & honoraires'], ['lcb', 'LCB-FT']]],
];
function badgeFor(k) {
  if (k === 'pieces') return PIECES.filter(p => p.statut !== 'Comptabilisée').length;
  if (k === 'ech') return ECH.filter(e => e.statut !== 'Déposé' && days(e.date) <= 3).length;
  if (k === 'portail') return DEMANDES.filter(d => d.statut === 'En retard' || d.statut === 'En attente').length;
  return 0;
}
function renderNav(cur) {
  $('#nav').innerHTML = ROUTES.map(([g, items]) => `<span class="label">${g}</span>` + items.map(([k, l]) => { const n = badgeFor(k); return `<a href="#/${k}" class="${k === cur ? 'on' : ''}" ${k === cur ? 'aria-current="page"' : ''}><svg viewBox="0 0 20 20">${I[k]}</svg>${l}${n ? `<span class="n">${n}</span>` : ''}</a>`; }).join('')).join('');
}

/* ---------- Vues ---------- */
const V = {};
const urgences = () => ECH.filter(e => e.statut !== 'Déposé' && days(e.date) <= 3);

V.cockpit = () => {
  const u = urgences();
  const tvaTodo = ECH.filter(e => e.oblig.startsWith('TVA') && e.statut !== 'Déposé' && days(e.date) <= 40).length;
  const relances = DEMANDES.filter(d => d.statut !== 'Reçue').length;
  const week = ECH.filter(e => e.statut !== 'Déposé' && days(e.date) <= 30).slice(0, 6);
  const alerts = CLIENTS.flatMap(c => anomalies(c).filter(a => a[0] !== 'info').map(a => ({ c, a }))).slice(0, 5);
  const hon = [41, 38, 52, 47, 44, 58, 39, 31, 55, 61, 57, 66].map(v => v * 1000), honN1 = [36, 35, 44, 42, 40, 49, 37, 29, 47, 52, 50, 55].map(v => v * 1000);
  const ready = Math.round(CLIENTS.reduce((s, c) => s + efScore(c), 0) / CLIENTS.length);
  const charge = Object.entries(TEAM).map(([k, n]) => { const h = { CR: 31, YB: 38, LM: 36, HP: 22 }[k]; return { n, h, cap: k === 'HP' ? 24 : 35 }; });
  return head(`Lundi 21 décembre 2026 · ${esc(CONFIG.cabinet)}`, `<em>Bonjour</em> ${esc(CONFIG.prenom)}, ${u.length} urgence${u.length > 1 ? 's' : ''} ce matin.`, 'Cadran a travaillé cette nuit : pièces lues, banque rapprochée, relances envoyées. Voici ce qui demande votre regard.', `<a class="btn btn-ghost" href="#/ech">Échéancier</a><a class="btn btn-primary" href="#/pieces">Valider les pièces</a>`) + `
  <div class="grid g4">
    <a class="ktile t-iris" href="#/pieces"><span class="mono">Pièces reçues · 24 h</span><b class="num">312</b><small>dont 287 pré-comptabilisées automatiquement</small></a>
    <a class="ktile t-cyan" href="#/banque"><span class="mono">Rapprochement bancaire</span><b class="num">96 %</b><small>1 284 opérations traitées cette nuit</small></a>
    <a class="ktile t-silver" href="#/tva"><span class="mono">Déclarations TVA</span><b class="num">${tvaTodo}</b><small>à préparer d'ici le 24 janvier</small></a>
    <a class="ktile t-orchid" href="#/portail"><span class="mono">Relances clients</span><b class="num">${relances}</b><small>demandes de pièces en cours</small></a>
  </div>
  <div class="grid g-21 mt">
    <div class="card"><div class="card-h"><h3>Échéances à <em>venir</em></h3><a class="btn btn-ghost btn-sm" href="#/ech">Tout voir</a></div>
      ${week.map(e => { const d = days(e.date); return `<div class="list-row"><div class="datebox"><b>${D(e.date).getDate()}</b><span>${MOIS[D(e.date).getMonth()]}</span></div><div class="grow"><b>${esc(e.oblig)}</b><small>${cname(e.client)} · ${TEAM[e.resp]}</small></div>${e.statut === 'En retard' ? pill(`Retard ${-d} j`, 'bad') : d <= 3 ? pill(`J-${d}`, 'warn') : sp(e.statut)}</div>`; }).join('')}
    </div>
    <div class="card"><div class="card-h"><h3>Alertes de <em>révision</em></h3><a class="btn btn-ghost btn-sm" href="#/revision">Réviser</a></div>
      ${alerts.map(({ c, a }) => `<div class="list-row"><div class="grow"><b>${esc(a[1])}</b><small>${esc(c.nom)} — ${esc(a[2])}</small></div>${pill(a[0] === 'bad' ? 'Bloquant' : 'À voir', a[0])}</div>`).join('')}
    </div>
  </div>
  <div class="grid g-21 mt">
    <div class="card"><div class="card-h"><h3>Honoraires <em>encaissés</em></h3><div class="legend"><span><i style="background:var(--cyan)"></i>2026</span><span><i style="background:var(--steel)"></i>2025</span></div></div>
      ${lineChart({ series: [{ data: honN1, color: 'var(--steel)', dash: '4 5', width: 1.2 }, { data: hon, color: 'var(--cyan)' }], labels: MOIS, fmt: v => nf(v / 1000) + ' k€' })}
      <div class="grid g3 mt"><div><span class="label">Cumul 2026</span><div class="serif" style="font-size:34px;color:var(--text)">${eur0(hon.reduce((a, b) => a + b))}</div></div><div><span class="label">Évolution</span><div class="serif" style="font-size:34px;color:var(--ok)">+${Math.round((hon.reduce((a, b) => a + b) / honN1.reduce((a, b) => a + b) - 1) * 100)} %</div></div><div><span class="label">À facturer</span><div class="serif" style="font-size:34px;color:var(--text)">${eur0(18450)}</div></div></div>
    </div>
    <div class="card"><div class="card-h"><h3>Charge de l'<em>équipe</em></h3><span class="label">Cette semaine</span></div>
      ${charge.map(t => `<div class="list-row"><span class="av" style="background:var(--track);color:var(--text)">${t.n.split(' ').map(x => x[0]).join('')}</span><div class="grow"><b>${esc(t.n)}</b><div class="prog ${t.h / t.cap > 1 ? 'iris' : ''}" style="margin-top:6px"><i style="width:${Math.min(100, t.h / t.cap * 100)}%"></i></div></div><span class="amt">${t.h} / ${t.cap} h</span></div>`).join('')}
      <div class="list-row" style="border:0"><div class="grow"><b>Réforme facture électronique</b><small>Préparation moyenne du portefeuille</small></div><a href="#/efacture">${ring(ready, 'var(--orchid)', 84)}</a></div>
    </div>
  </div>
  <div class="card mt"><div class="card-h"><h3>Bilans 2026 : <em>avancement</em></h3><a class="btn btn-ghost btn-sm" href="#/dossiers">Dossiers</a></div>
    <div class="tw"><table><thead><tr><th>Dossier</th><th>Étape</th><th>Avancement</th><th class="hide-m">Responsable</th><th class="r">Pièces manquantes</th></tr></thead><tbody>
    ${[...CLIENTS].sort((a, b) => a.avc - b.avc).slice(0, 6).map(c => `<tr class="click" data-client="${c.id}"><td><b>${esc(c.nom)}</b><span class="sub">${esc(c.forme)} · clôture 31/12</span></td><td>${ETAPES[c.etape]}</td><td style="min-width:120px"><div class="prog"><i style="width:${c.avc}%"></i></div><span class="sub">${c.avc} %</span></td><td class="hide-m">${TEAM[c.resp]}</td><td class="r">${c.manq ? pill(c.manq + ' pièce' + (c.manq > 1 ? 's' : ''), 'warn') : pill('Complet', 'ok')}</td></tr>`).join('')}
    </tbody></table></div>
  </div>`;
};

V.ech = (st = { m: '2026-12', type: 'Tous', mine: false }) => {
  V.ech.st = st;
  const months = [['2026-12', 'Décembre 2026'], ['2027-01', 'Janvier 2027'], ['2027-02', 'Février 2027'], ['later', 'Mars – mai 2027']];
  const rows = ECH.filter(e => (st.m === 'later' ? e.date >= '2027-03' : e.date.startsWith(st.m)) && (st.type === 'Tous' || e.type === st.type) && (!st.mine || e.resp === 'CR'));
  const groups = {}; rows.forEach(e => (groups[e.date] ||= []).push(e));
  const todo = rows.filter(e => e.statut !== 'Déposé').length;
  return head('Pilotage', 'Échéancier <em>fiscal</em> et social', 'Toutes les obligations du portefeuille, calculées depuis le régime de chaque dossier. Cochez une ligne quand la déclaration est déposée.') + `
  <div class="toolbar"><div class="tabs" id="echM">${months.map(([k, l]) => `<button data-m="${k}" class="${st.m === k ? 'on' : ''}">${l}</button>`).join('')}</div>
  <div class="tabs" id="echT">${['Tous', 'Fiscal', 'Social'].map(t => `<button data-t="${t}" class="${st.type === t ? 'on' : ''}">${t}</button>`).join('')}</div>
  <label style="display:flex;gap:10px;align-items:center;font-size:13px"><span class="switch"><input type="checkbox" id="echMine" ${st.mine ? 'checked' : ''}><span></span></span>Mes dossiers</label>
  <span class="right label">${todo} à traiter · ${rows.length} au total</span></div>
  <div class="card">${Object.keys(groups).length ? Object.entries(groups).map(([d, es]) => `<div style="display:grid;grid-template-columns:64px minmax(0,1fr);gap:16px;padding:16px 0;border-bottom:1px solid var(--line)"><div class="datebox"><b>${D(d).getDate()}</b><span>${MOIS[D(d).getMonth()]}</span></div><div>${es.map(e => { const dd = days(e.date); return `<div class="list-row" style="padding:8px 0"><input type="checkbox" data-ech="${e.id}" ${e.statut === 'Déposé' ? 'checked' : ''} aria-label="Marquer comme déposé" style="width:18px;height:18px;accent-color:var(--cyan)"><div class="grow"><b>${esc(e.oblig)}</b><small>${cname(e.client)} · ${TEAM[e.resp]} · ${e.type}</small></div>${e.statut === 'Déposé' ? sp('Déposé') : e.statut === 'En retard' || dd < 0 ? pill('En retard', 'bad') : dd <= 3 ? pill('J-' + dd, 'warn') : sp(e.statut)}</div>`; }).join('')}</div></div>`).join('') : '<div class="empty">Aucune échéance pour ce filtre.</div>'}</div>`;
};
V.ech.bind = () => {
  const st = V.ech.st;
  $$('#echM button').forEach(b => b.onclick = () => show('ech', { ...st, m: b.dataset.m }));
  $$('#echT button').forEach(b => b.onclick = () => show('ech', { ...st, type: b.dataset.t }));
  $('#echMine').onchange = e => show('ech', { ...st, mine: e.target.checked });
  $$('[data-ech]').forEach(cb => cb.onchange = () => { const e = ECH.find(x => x.id == cb.dataset.ech); e.statut = cb.checked ? 'Déposé' : 'À faire'; toast(cb.checked ? `${e.oblig} — ${byId(e.client).nom} : marqué déposé` : 'Remis à faire'); show('ech', st); });
};

V.dossiers = (st = { q: '', resp: '' }) => {
  V.dossiers.st = st;
  const q = st.q.toLowerCase();
  const rows = CLIENTS.filter(c => (!q || (c.nom + c.act + c.forme).toLowerCase().includes(q)) && (!st.resp || c.resp === st.resp));
  return head('Clients', `<em>${CLIENTS.length}</em> dossiers, une seule vue`, 'Forme, régime, avancement du bilan, pièces manquantes, honoraires et vigilance : cliquez un dossier pour ouvrir sa fiche.', `<button class="btn btn-primary" id="newClient">Nouveau dossier</button>`) + `
  <div class="toolbar"><input class="input" id="dq" placeholder="Rechercher un dossier, une activité…" value="${esc(st.q)}" aria-label="Rechercher"><select class="input" id="dr" style="max-width:200px" aria-label="Responsable"><option value="">Tous les responsables</option>${Object.entries(TEAM).map(([k, n]) => `<option value="${k}" ${st.resp === k ? 'selected' : ''}>${n}</option>`).join('')}</select><span class="right label">${rows.length} dossier${rows.length > 1 ? 's' : ''}</span></div>
  <div class="card"><div class="tw"><table><thead><tr><th>Dossier</th><th class="hide-m">Régime TVA</th><th>Bilan 2026</th><th class="hide-m">Responsable</th><th class="r">Honoraires</th><th class="r hide-m">Vigilance</th></tr></thead><tbody>
  ${rows.map(c => `<tr class="click" data-client="${c.id}"><td><b>${esc(c.nom)}</b><span class="sub">${esc(c.forme)} · ${esc(c.act)}</span></td><td class="hide-m">${c.tva}</td><td style="min-width:130px"><div class="prog"><i style="width:${c.avc}%"></i></div><span class="sub">${ETAPES[c.etape]} · ${c.avc} %</span></td><td class="hide-m">${TEAM[c.resp]}</td><td class="r amt">${eur0(c.hon)}</td><td class="r hide-m">${sp(c.risque)}</td></tr>`).join('') || '<tr><td colspan="6" class="empty">Aucun dossier.</td></tr>'}
  </tbody></table></div></div>`;
};
V.dossiers.bind = () => {
  const st = V.dossiers.st;
  const dq = $('#dq'); dq.oninput = () => { show('dossiers', { ...st, q: dq.value }, true); const n = $('#dq'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); };
  $('#dr').onchange = e => show('dossiers', { ...st, resp: e.target.value });
  $('#newClient').onclick = () => toast('Création de dossier : reprise automatique depuis le SIREN (démo).');
};
function openClient(id) {
  const c = byId(id); const t = tvaCalc(c); const r = renta(c);
  openDrawer(`<span class="label">${esc(c.forme)} · ${esc(c.act)}</span><h2>${esc(c.nom)}</h2><span class="muted" style="font-size:13px">SIREN fictif 000 000 ${String(CLIENTS.indexOf(c) + 101)} · ${CONFIG.ville}</span>
  <div class="steps">${ETAPES.map((e, i) => `<div class="${i < c.etape ? 'done' : i === c.etape ? 'cur' : ''}"><i></i><span>${e}</span></div>`).join('')}</div>
  <div class="kv"><div><span>Responsable</span><b>${TEAM[c.resp]}</b></div><div><span>Clôture</span><b>31/12/2026</b></div><div><span>Régime TVA</span><b>${c.tva}</b></div><div><span>Salariés</span><b>${c.sal}</b></div><div><span>Chiffre d'affaires</span><b>${eur0(c.ca)}</b></div><div><span>Honoraires annuels</span><b>${eur0(c.hon)}</b></div><div><span>Lettre de mission</span><b>${c.ldm}</b></div><div><span>Vigilance LCB-FT</span><b>${c.risque}</b></div></div>
  <div class="card" style="padding:18px"><span class="label">Points d'attention</span>${anomalies(c).map(a => `<div class="list-row"><div class="grow"><b>${esc(a[1])}</b><small>${esc(a[2])}</small></div>${pill(a[0] === 'bad' ? 'Bloquant' : a[0] === 'warn' ? 'À voir' : 'OK', a[0] === 'info' ? 'ok' : a[0])}</div>`).join('')}
  ${c.manq ? `<div class="list-row"><div class="grow"><b>${c.manq} pièce${c.manq > 1 ? 's' : ''} manquante${c.manq > 1 ? 's' : ''}</b><small>Relance automatique active sur le portail</small></div>${pill('Collecte', 'warn')}</div>` : ''}</div>
  <div class="grid g2 mt"><div class="card" style="padding:18px"><span class="label">TVA nette du mois</span><div class="serif" style="font-size:36px;color:var(--text)">${c.tva === 'Exonérée' ? '—' : eur0(t.net)}</div></div><div class="card" style="padding:18px"><span class="label">Rentabilité dossier</span><div class="serif" style="font-size:36px;color:${r.ratio >= 100 ? 'var(--ok)' : 'var(--bad)'}">${r.ratio} %</div></div></div>
  <div class="actions mt2"><button class="btn btn-primary" data-act="req" data-id="${c.id}">Demander les pièces</button><a class="btn btn-ghost" href="#/revision?c=${c.id}">Réviser</a><a class="btn btn-ghost" href="#/prev?c=${c.id}">Prévisionnel</a></div>`);
  $('[data-act="req"]').onclick = () => { DEMANDES.unshift({ id: Date.now(), client: c.id, objet: 'Pièces manquantes (' + (c.manq || 1) + ')', envoye: '2026-12-21', relances: 0, statut: 'En attente' }); closeDrawer(); toast(`Demande envoyée à ${c.nom} via le portail (démo).`); renderNav(cur); };
}

V.pieces = (st = { sel: 1 }) => {
  V.pieces.st = st;
  const p = PIECES.find(x => x.id === st.sel) || PIECES[0];
  const tva = +(p.ht * p.taux).toFixed(2), ttc = +(p.ht + tva).toFixed(2);
  const four = '401' + p.four.replace(/[^A-Za-z]/g, '').slice(0, 4).toUpperCase();
  const queue = PIECES.filter(x => x.statut !== 'Comptabilisée').length;
  return head('Production', 'Les pièces se rangent <em>seules</em>', 'Déposées par mail, photo ou portail : Cadran lit la facture, propose l\'écriture et apprend de chaque correction.', `<button class="btn btn-ghost" id="simul">Simuler un dépôt</button><button class="btn btn-primary" id="valAll">Valider les sûres (≥ 95 %)</button>`) + `
  <div class="grid g-12">
    <div>
      <label class="drop" id="drop"><input type="file" id="file" accept="image/*,application/pdf" hidden><span class="serif">Déposez une facture</span><span class="label" style="display:block;margin-top:8px">PDF, photo · lecture automatique</span></label>
      <div class="card mt"><div class="card-h"><h3>File <em>d'attente</em></h3><span class="label">${queue} à valider</span></div>
      ${PIECES.map(x => `<div class="list-row click" data-piece="${x.id}" style="cursor:pointer;${x.id === p.id ? 'background:var(--raised);margin:0 -12px;padding:12px;border-radius:10px' : ''}"><div class="grow"><b>${esc(x.four)}</b><small>${cname(x.client)} · ${fd(x.date)} · <span class="amt" style="font-size:12px">${eur(x.ht * (1 + x.taux))}</span></small></div>${sp(x.statut)}</div>`).join('')}</div>
    </div>
    <div class="card">
      <div class="card-h"><h3>${esc(p.four)}</h3>${sp(p.statut)}</div>
      <div class="grid g2">
        <div class="invoice" id="inv">${p.fresh ? '<div class="scan"></div>' : ''}<h5>${esc(p.four)}</h5><div style="color:#777">Facture n° <span class="hl">F${String(p.id * 7919).slice(0, 5)}</span> · <span class="hl">${fd(p.date)} 2026</span></div><div style="margin-top:12px;color:#555">Client : ${cname(p.client)}<br>${CONFIG.ville}</div>
          <table><thead><tr><th>Désignation</th><th class="r">Montant</th></tr></thead><tbody><tr><td>${esc(p.lib)}</td><td class="r">${eur(p.ht)}</td></tr><tr><td>Total HT</td><td class="r"><span class="hl">${eur(p.ht)}</span></td></tr><tr><td>TVA ${(p.taux * 100).toLocaleString('fr-FR')} %</td><td class="r"><span class="hl">${eur(tva)}</span></td></tr><tr><td><b style="color:#111">Total TTC</b></td><td class="r"><b style="color:#111"><span class="hl">${eur(ttc)}</span></b></td></tr></tbody></table></div>
        <div>
          <span class="label">Lecture automatique · confiance ${p.conf} %</span>
          <div class="prog mt" style="margin-bottom:16px"><i style="width:${p.conf}%"></i></div>
          <div class="kv" style="grid-template-columns:1fr"><div><span>Fournisseur</span><b>${esc(p.four)}</b></div><div><span>Date</span><b>${fdl(p.date)}</b></div><div><span>Catégorie proposée</span><b>${p.compte} · ${esc(p.lib)}</b></div></div>
          ${p.statut === 'Doublon ?' ? `<div class="list-row"><div class="grow"><b>Doublon probable</b><small>Même fournisseur, même montant, même date que la pièce n°2.</small></div>${pill('Vérifier', 'warn')}</div>` : ''}
        </div>
      </div>
      <span class="label" style="display:block;margin:22px 0 8px">Écriture proposée · journal AC</span>
      <div class="tw"><table class="ecr"><thead><tr><th>Compte</th><th>Libellé</th><th class="r">Débit</th><th class="r">Crédit</th></tr></thead><tbody>
        <tr><td>${p.compte}</td><td>${esc(p.lib)}</td><td class="r amt">${eur(p.ht)}</td><td></td></tr>
        <tr><td>445660</td><td>TVA déductible ${(p.taux * 100).toLocaleString('fr-FR')} %</td><td class="r amt">${eur(tva)}</td><td></td></tr>
        <tr><td>${four}</td><td>${esc(p.four)}</td><td></td><td class="r amt">${eur(ttc)}</td></tr>
      </tbody></table></div>
      <div class="actions mt2">${p.statut === 'Comptabilisée' ? pill('Écriture passée au journal', 'ok') : p.statut === 'Doublon ?' ? `<button class="btn btn-primary" data-pa="del">Écarter le doublon</button><button class="btn btn-ghost" data-pa="ok">C'est une autre facture</button>` : `<button class="btn btn-primary" data-pa="ok">Valider l'écriture</button><button class="btn btn-ghost" data-pa="edit">Corriger le compte</button>`}</div>
    </div>
  </div>`;
};
V.pieces.bind = () => {
  const st = V.pieces.st;
  $$('[data-piece]').forEach(r => r.onclick = () => show('pieces', { sel: +r.dataset.piece }));
  const p = PIECES.find(x => x.id === st.sel) || PIECES[0]; delete p.fresh;
  const next = () => (PIECES.find(x => x.statut === 'À valider') || p).id;
  $$('[data-pa]').forEach(b => b.onclick = () => {
    const a = b.dataset.pa;
    if (a === 'ok') { p.statut = 'Comptabilisée'; toast(`Écriture validée · ${p.four}. Cadran retiendra ce compte pour ce fournisseur.`); show('pieces', { sel: next() }); }
    if (a === 'del') { PIECES.splice(PIECES.indexOf(p), 1); toast('Doublon écarté.'); show('pieces', { sel: next() }); }
    if (a === 'edit') { p.compte = p.compte === '607000' ? '606300' : '607000'; p.lib = p.compte === '606300' ? 'Petit équipement' : 'Achats marchandises'; toast('Compte modifié : règle mémorisée pour ce fournisseur.'); show('pieces', st); }
  });
  $('#valAll').onclick = () => { let n = 0; PIECES.forEach(x => { if (x.statut === 'À valider' && x.conf >= 95) { x.statut = 'Comptabilisée'; n++; } }); toast(`${n} écriture${n > 1 ? 's' : ''} validée${n > 1 ? 's' : ''} en un clic.`); show('pieces', { sel: next() }); };
  const add = (name) => { const t = NEW_PIECES.shift() || { client: 'okra', four: name || 'Fournisseur', ht: 120, taux: .2, compte: '606400', lib: 'Fournitures', conf: 90 }; const np = { ...t, id: Math.max(...PIECES.map(x => x.id)) + 1, date: '2026-12-21', statut: 'À valider', fresh: true }; PIECES.unshift(np); toast(`Facture lue en 1,4 s : ${np.four}, ${eur(np.ht * (1 + np.taux))}.`); show('pieces', { sel: np.id }); };
  $('#simul').onclick = () => add();
  const drop = $('#drop');
  $('#file').onchange = e => e.target.files[0] && add(e.target.files[0].name.replace(/\.[^.]+$/, ''));
  ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
  ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
  drop.addEventListener('drop', e => add(e.dataTransfer.files[0]?.name.replace(/\.[^.]+$/, '')));
};

const BANK = {};
V.banque = (st = { c: 'lumi' }) => {
  V.banque.st = st;
  const c = byId(st.c); const L = BANK[c.id] ||= bankLines(c);
  const done = L.filter(l => l.statut === 'Rapproché').length;
  const pct = Math.round(done / L.length * 100);
  const solde = 18240.55 + L.reduce((s, l) => s + l.m, 0);
  return head('Production', 'La banque se rapproche <em>la nuit</em>', 'Flux bancaires reçus chaque matin. Cadran propose la contrepartie et un score de confiance ; vous validez d\'un clic, il apprend vos règles.', `<select class="input" id="bc" aria-label="Dossier" style="min-width:220px">${clientOptions(c.id)}</select><button class="btn btn-primary" id="bAll">Valider ≥ 90 %</button>`) + `
  <div class="grid g4"><div class="ktile t-cyan"><span class="mono">Rapproché</span><b class="num">${pct} %</b><small>${done} / ${L.length} opérations</small></div><div class="ktile t-silver"><span class="mono">Solde bancaire</span><b class="num" style="font-size:44px">${eur0(solde)}</b><small>Compte courant · 12/12</small></div><div class="card" style="display:flex;flex-direction:column;justify-content:space-between"><span class="label">À traiter</span><div class="serif" style="font-size:56px;color:var(--text);line-height:1">${L.filter(l => l.statut === 'À traiter').length}</div><small class="muted">sans contrepartie trouvée</small></div><div class="card" style="display:flex;flex-direction:column;justify-content:space-between"><span class="label">Règles apprises</span><div class="serif" style="font-size:56px;color:var(--text);line-height:1">${27 + done}</div><small class="muted">appliquées automatiquement</small></div></div>
  <div class="card mt"><div class="tw"><table><thead><tr><th>Date</th><th>Libellé bancaire</th><th class="r">Montant</th><th>Contrepartie proposée</th><th class="r">Statut</th></tr></thead><tbody>
  ${L.map(l => `<tr><td class="amt">${fd(l.date)}</td><td><b>${esc(l.lib)}</b></td><td class="r amt" style="color:${l.m > 0 ? 'var(--ok)' : 'var(--text)'}">${l.m > 0 ? '+' : ''}${eur(l.m)}</td><td>${l.prop ? `${esc(l.prop)}<span class="sub">confiance ${l.conf} %</span>` : `<select class="input" data-aff="${l.id}" style="min-height:36px;padding:6px 10px;max-width:240px" aria-label="Affecter"><option value="">Affecter…</option><option>455000 · Compte courant associé</option><option>628800 · Charges diverses</option><option>471000 · Compte d'attente</option><option>411 · Client à identifier</option></select>`}</td><td class="r">${l.statut === 'Rapproché' ? sp('Rapproché') : l.prop ? `<button class="btn btn-ghost btn-sm" data-ok="${l.id}">Valider</button>` : sp('À traiter')}</td></tr>`).join('')}
  </tbody></table></div></div>`;
};
V.banque.bind = () => {
  const st = V.banque.st, L = BANK[st.c];
  $('#bc').onchange = e => show('banque', { c: e.target.value });
  $('#bAll').onclick = () => { let n = 0; L.forEach(l => { if (l.prop && l.conf >= 90 && l.statut !== 'Rapproché') { l.statut = 'Rapproché'; n++; } }); toast(`${n} opération${n > 1 ? 's' : ''} rapprochée${n > 1 ? 's' : ''}.`); show('banque', st); };
  $$('[data-ok]').forEach(b => b.onclick = () => { L[b.dataset.ok].statut = 'Rapproché'; show('banque', st); });
  $$('[data-aff]').forEach(s => s.onchange = () => { if (!s.value) return; const l = L[s.dataset.aff]; l.prop = s.value; l.conf = 100; l.statut = 'Rapproché'; toast(`Règle créée : « ${l.lib} » ira désormais en ${s.value.split(' ')[0]}.`); show('banque', st); });
};

const CYCLES = ['Trésorerie', 'Clients', 'Fournisseurs', 'Stocks', 'Immobilisations', 'Social', 'Fiscal', 'Capitaux'];
const REV = {};
V.revision = (st = { c: 'cmpt' }) => {
  V.revision.st = st;
  const c = byId(st.c); const R = REV[c.id] ||= { cycles: CYCLES.map((_, i) => i < Math.round(c.avc / 100 * CYCLES.length)), just: [] };
  const an = anomalies(c);
  const r = rng(c.id + 'bal'); const ca = c.ca;
  const bal = [['101000', 'Capital', 0, 10000], ['164000', 'Emprunts', 0, ca * .09], ['218300', 'Matériel de bureau et informatique', ca * .04, 0], ['401000', 'Fournisseurs', 0, ca * (.05 + r() * .03)], ['411000', 'Clients', ca * (.03 + r() * .05), 0], ['445510', 'TVA à décaisser', 0, ca * .012], ['512000', 'Banque', ca * (.04 + r() * .04), 0], ['601000', 'Achats', ca * (.28 + r() * .1), 0], ['641000', 'Rémunérations du personnel', c.sal * 26500, 0], ['645000', 'Charges sociales', c.sal * 9800, 0], ['706000', 'Prestations / ventes', 0, ca]];
  const done = R.cycles.filter(Boolean).length;
  return head('Production', 'Révision <em>assistée</em>', 'Les contrôles tournent en continu sur la balance : comptes d\'attente, soldes anormaux, cohérence TVA, doublons. Vous ne révisez que ce qui compte.', `<select class="input" id="rc" aria-label="Dossier" style="min-width:220px">${clientOptions(c.id)}</select>`) + `
  <div class="grid g-12">
    <div class="card"><div class="card-h"><h3>Cycles</h3><span class="label">${done} / ${CYCLES.length}</span></div><div class="prog" style="margin-bottom:14px"><i style="width:${done / CYCLES.length * 100}%"></i></div>
      ${CYCLES.map((cy, i) => `<label class="list-row" style="cursor:pointer"><input type="checkbox" data-cy="${i}" ${R.cycles[i] ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--cyan)"><div class="grow"><b>${cy}</b></div>${R.cycles[i] ? pill('Revu', 'ok') : pill('À revoir', '')}</label>`).join('')}
    </div>
    <div>
      <div class="card"><div class="card-h"><h3>Anomalies <em>détectées</em></h3><span class="label">${esc(c.nom)}</span></div>
        ${an.map((a, i) => { const j = R.just.includes(i); return `<div class="list-row"><div class="grow"><b>${esc(a[1])}</b><small>${esc(a[2])}</small></div>${a[0] === 'info' ? pill('OK', 'ok') : j ? pill('Justifié', 'ok') : `<button class="btn btn-ghost btn-sm" data-just="${i}">Justifier</button>`}</div>`; }).join('')}
      </div>
      <div class="card mt"><div class="card-h"><h3>Balance <em>générale</em></h3><button class="btn btn-ghost btn-sm" id="fec">Exporter le FEC</button></div>
        <div class="tw"><table><thead><tr><th>Compte</th><th>Intitulé</th><th class="r">Débit</th><th class="r">Crédit</th></tr></thead><tbody>
        ${bal.filter(b => b[2] || b[3]).map(b => `<tr><td class="amt">${b[0]}</td><td>${b[1]}</td><td class="r amt">${b[2] ? eur(b[2]) : ''}</td><td class="r amt">${b[3] ? eur(b[3]) : ''}</td></tr>`).join('')}
        </tbody></table></div></div>
    </div>
  </div>`;
};
V.revision.bind = () => {
  const st = V.revision.st, R = REV[st.c];
  $('#rc').onchange = e => show('revision', { c: e.target.value });
  $$('[data-cy]').forEach(cb => cb.onchange = () => { R.cycles[cb.dataset.cy] = cb.checked; show('revision', st); });
  $$('[data-just]').forEach(b => b.onclick = () => { R.just.push(+b.dataset.just); toast('Justification jointe au dossier de travail.'); show('revision', st); });
  $('#fec').onclick = () => toast('FEC conforme à l\'article A47 A-1 généré (démo).');
};

const TVA_ST = {};
V.tva = (st = { c: 'mist' }) => {
  V.tva.st = st;
  const mens = CLIENTS.filter(c => c.tva === 'Mensuelle');
  const c = byId(st.c); const t = tvaCalc(c);
  const statut = cl => TVA_ST[cl.id] || (ECH.find(e => e.client === cl.id && e.oblig === 'TVA CA3 — novembre') || {}).statut || 'À faire';
  return head('Production', 'La TVA se prépare <em>d\'elle-même</em>', 'Chaque CA3 est pré-remplie depuis la comptabilité et contrôlée (CA déclaré, taux, crédits reportés) avant télédéclaration.', `<select class="input" id="tc" aria-label="Dossier" style="min-width:220px">${clientOptions(c.id, x => x.tva === 'Mensuelle')}</select>`) + `
  <div class="grid g-21">
    <div class="card"><div class="card-h"><h3>CA3 · <em>novembre</em> 2026</h3>${sp(statut(c))}</div>
      <div class="tw"><table><thead><tr><th>Ligne</th><th class="r">Base HT</th><th class="r">TVA</th></tr></thead><tbody>
      ${t.lignes.map(l => `<tr><td>Opérations imposables à ${(l.taux * 100).toLocaleString('fr-FR')} %</td><td class="r amt">${eur(l.base)}</td><td class="r amt">${eur(l.tva)}</td></tr>`).join('')}
      <tr><td><b>TVA brute collectée</b></td><td></td><td class="r amt"><b>${eur(t.collectee)}</b></td></tr>
      <tr><td>TVA déductible sur biens et services</td><td></td><td class="r amt">− ${eur(t.dedABS)}</td></tr>
      ${t.dedImmo ? `<tr><td>TVA déductible sur immobilisations</td><td></td><td class="r amt">− ${eur(t.dedImmo)}</td></tr>` : ''}
      ${t.credit ? `<tr><td>Crédit de TVA reporté</td><td></td><td class="r amt">− ${eur(t.credit)}</td></tr>` : ''}
      </tbody></table></div>
      <div style="display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap;margin-top:22px;padding-top:22px;border-top:1px solid var(--line)"><div><span class="label">${t.net >= 0 ? 'TVA nette à payer' : 'Crédit de TVA'}</span><div class="serif" style="font-size:60px;line-height:.95;color:var(--text)">${eur(Math.abs(t.net))}</div></div>
      ${statut(c) === 'Déposé' ? pill('Télédéclarée · accusé reçu', 'ok') : `<button class="btn btn-primary" id="tSend">Télédéclarer (EDI-TVA)</button>`}</div>
    </div>
    <div class="card"><div class="card-h"><h3>Contrôles</h3></div>
      ${[['CA déclaré = CA comptabilisé', c.id === 'cmpt' ? 'bad' : 'ok', c.id === 'cmpt' ? 'Écart 612,00 €' : 'Écart 0,00 €'], ['Taux cohérents avec l\'activité', 'ok', esc(c.act)], ['Crédit antérieur reporté', 'ok', t.credit ? eur(t.credit) : 'Aucun'], ['Autoliquidation / intracom', 'ok', 'Aucune opération'], ['Rapprochement 44566 / factures', c.id === 'autan' ? 'warn' : 'ok', c.id === 'autan' ? 'Camion à reclasser en immobilisation' : 'Concordant']].map(k => `<div class="list-row"><div class="grow"><b>${k[0]}</b><small>${k[2]}</small></div>${pill(k[1] === 'ok' ? 'OK' : k[1] === 'bad' ? 'Écart' : 'À voir', k[1])}</div>`).join('')}
    </div>
  </div>
  <div class="card mt"><div class="card-h"><h3>Campagne TVA · <em>novembre</em></h3><span class="label">${mens.filter(x => statut(x) === 'Déposé').length} / ${mens.length} déposées</span></div>
    <div class="tw"><table><thead><tr><th>Dossier</th><th class="hide-m">Échéance</th><th class="r">Net</th><th class="r">Statut</th></tr></thead><tbody>
    ${mens.map(x => { const tx = tvaCalc(x); return `<tr class="click" data-tc="${x.id}"><td><b>${esc(x.nom)}</b><span class="sub">${TEAM[x.resp]}</span></td><td class="hide-m amt">${x.tvaDay} déc.</td><td class="r amt">${eur(tx.net)}</td><td class="r">${sp(statut(x))}</td></tr>`; }).join('')}
    </tbody></table></div></div>`;
};
V.tva.bind = () => {
  const st = V.tva.st;
  $('#tc').onchange = e => show('tva', { c: e.target.value });
  $$('[data-tc]').forEach(r => r.onclick = () => { show('tva', { c: r.dataset.tc }); scrollTo({ top: 0, behavior: 'smooth' }); });
  const b = $('#tSend'); if (b) b.onclick = () => { b.disabled = true; b.textContent = 'Transmission…'; setTimeout(() => { TVA_ST[st.c] = 'Déposé'; const e = ECH.find(x => x.client === st.c && x.oblig === 'TVA CA3 — novembre'); if (e) e.statut = 'Déposé'; toast('CA3 transmise (démo) : accusé de réception enregistré.'); renderNav(cur); show('tva', st); }, 1100); };
};

const PAIE = {};
V.paie = () => {
  const emp = CLIENTS.filter(c => c.sal > 0);
  emp.forEach(c => PAIE[c.id] ||= { vars: !['autan', 'cmpt'].includes(c.id), bull: 0, dsn: 'À faire' });
  const total = emp.reduce((s, c) => s + c.sal, 0), faits = emp.reduce((s, c) => s + PAIE[c.id].bull, 0);
  return head('Production', 'Paie & <em>DSN</em>', 'Variables collectées sur le portail, bulletins générés, DSN suivie. Décembre 2026 : DSN à déposer le 15 janvier (le 5 pour les entreprises de 50 salariés et plus).', `<button class="btn btn-primary" id="pGen">Générer les bulletins prêts</button>`) + `
  <div class="grid g4"><div class="ktile t-peri"><span class="mono">Salariés gérés</span><b class="num">${total}</b><small>${emp.length} dossiers employeurs</small></div><div class="ktile t-silver"><span class="mono">Bulletins décembre</span><b class="num">${faits}</b><small>sur ${total} à produire</small></div><div class="card" style="display:flex;flex-direction:column;justify-content:space-between"><span class="label">Variables manquantes</span><div class="serif" style="font-size:56px;color:var(--text);line-height:1">${emp.filter(c => !PAIE[c.id].vars).length}</div><small class="muted">dossiers relancés</small></div><div class="card" style="display:flex;flex-direction:column;justify-content:space-between"><span class="label">Prochaine DSN</span><div class="serif" style="font-size:44px;color:var(--text);line-height:1">15 janv.</div><small class="muted">décembre 2026</small></div></div>
  <div class="card mt"><div class="tw"><table><thead><tr><th>Employeur</th><th class="r">Salariés</th><th>Variables</th><th>Bulletins</th><th class="r">DSN</th></tr></thead><tbody>
  ${emp.map(c => { const p = PAIE[c.id]; return `<tr><td><b>${esc(c.nom)}</b><span class="sub">${TEAM.HP}</span></td><td class="r amt">${c.sal}</td><td>${p.vars ? pill('Reçues', 'ok') : `<button class="btn btn-ghost btn-sm" data-var="${c.id}">Relancer</button>`}</td><td style="min-width:120px"><div class="prog"><i style="width:${p.bull / c.sal * 100}%"></i></div><span class="sub">${p.bull} / ${c.sal}</span></td><td class="r">${sp(p.dsn === 'Déposé' ? 'Déposé' : p.bull === c.sal ? 'Prêt' : 'À faire')}</td></tr>`; }).join('')}
  </tbody></table></div></div>`;
};
V.paie.bind = () => {
  $('#pGen').onclick = () => { let n = 0; CLIENTS.filter(c => c.sal > 0 && PAIE[c.id].vars && PAIE[c.id].bull < c.sal).forEach(c => { n += c.sal - PAIE[c.id].bull; PAIE[c.id].bull = c.sal; }); toast(n ? `${n} bulletins générés et déposés dans les coffres-forts salariés (démo).` : 'Tous les bulletins prêts sont déjà générés.'); show('paie'); };
  $$('[data-var]').forEach(b => b.onclick = () => { PAIE[b.dataset.var].vars = true; toast(`Variables reçues de ${byId(b.dataset.var).nom} (simulation).`); show('paie'); });
};

V.portail = () => {
  return head('Clients', 'Vos clients <em>répondent</em> enfin', 'Une demande précise, un lien, des relances automatiques. Le client dépose depuis son téléphone ; la pièce arrive directement dans la file d\'attente.') + `
  <div class="grid g-21">
    <div class="card"><div class="card-h"><h3>Demandes <em>en cours</em></h3><span class="label">${DEMANDES.filter(d => d.statut !== 'Reçue').length} ouvertes</span></div>
      <div class="tw"><table><thead><tr><th>Client · demande</th><th class="hide-m">Envoyée</th><th class="r">Relances</th><th class="r">Statut</th></tr></thead><tbody>
      ${DEMANDES.map(d => `<tr><td><b>${esc(d.objet)}</b><span class="sub">${cname(d.client)}</span></td><td class="hide-m amt">${fd(d.envoye)}</td><td class="r amt">${d.relances}</td><td class="r">${d.statut === 'Reçue' ? sp('Reçue') : `<button class="btn btn-ghost btn-sm" data-rel="${d.id}">${d.statut === 'En retard' ? 'Appeler' : 'Relancer'}</button>`}</td></tr>`).join('')}
      </tbody></table></div>
    </div>
    <div class="card"><div class="card-h"><h3>Nouvelle <em>demande</em></h3></div>
      <div class="field"><label class="label" for="nc">Client</label><select class="input" id="nc">${clientOptions('lumi')}</select></div>
      <div class="field mt"><label class="label" for="nm">Modèle</label><select class="input" id="nm">${MODELES.map(m => `<option>${esc(m)}</option>`).join('')}</select></div>
      <div class="field mt"><label class="label" for="nt">Message</label><textarea class="input" id="nt" rows="3">Bonjour, pourriez-vous déposer ces documents sur votre espace ? Merci.</textarea></div>
      <div class="list-row mt"><div class="grow"><b>Relances automatiques</b><small>J+3, J+7 puis J+14 par mail et SMS</small></div><span class="switch"><input type="checkbox" checked aria-label="Relances automatiques"><span></span></span></div>
      <button class="btn btn-primary mt" id="nSend" style="width:100%;justify-content:center">Envoyer la demande</button>
    </div>
  </div>
  <div class="card mt" style="max-width:760px"><div class="card-h"><h3>Messagerie · <em>Boulangerie Lumière</em></h3><span class="label">Mme Rey, gérante</span></div>
    <div class="chat" id="chat">${CHAT.map(m => `<div class="msg ${m.me ? 'me' : 'ai'}">${esc(m.t)}<div style="font-size:10px;opacity:.6;margin-top:4px;font-family:var(--mono)">${m.h}</div></div>`).join('')}</div>
    <form class="ask mt" id="chatF" style="max-width:none"><input id="chatI" placeholder="Répondre à Mme Rey…" aria-label="Message"><button aria-label="Envoyer">→</button></form>
  </div>`;
};
V.portail.bind = () => {
  $$('[data-rel]').forEach(b => b.onclick = () => { const d = DEMANDES.find(x => x.id == b.dataset.rel); d.relances++; toast(`Relance envoyée à ${byId(d.client).nom} (démo).`); show('portail'); });
  $('#nSend').onclick = () => { DEMANDES.unshift({ id: Date.now(), client: $('#nc').value, objet: $('#nm').value, envoye: '2026-12-21', relances: 0, statut: 'En attente' }); toast('Demande envoyée sur le portail du client (démo).'); renderNav(cur); show('portail'); };
  $('#chatF').onsubmit = e => { e.preventDefault(); const v = $('#chatI').value.trim(); if (!v) return; CHAT.push({ me: true, t: v, h: '10:02' }); show('portail'); setTimeout(() => { CHAT.push({ me: false, t: 'Merci, c\'est noté !', h: '10:03' }); if (cur === 'portail') show('portail'); }, 1400); };
  const ch = $('#chat'); ch.lastElementChild?.scrollIntoView({ block: 'nearest' });
};

function efScore(c) { return Math.round((c.ef.pdp ? 30 : 0) + (c.ef.recep ? 30 : 0) + (c.ef.annuaire ? 15 : 0) + c.ef.fourn * .25); }
V.efacture = () => {
  const avg = Math.round(CLIENTS.reduce((s, c) => s + efScore(c), 0) / CLIENTS.length);
  const n = k => CLIENTS.filter(c => c.ef[k]).length;
  const sorted = [...CLIENTS].sort((a, b) => efScore(a) - efScore(b));
  return head('Clients', 'La réforme, <em>déjà</em> prête', 'Réception obligatoire pour toutes les entreprises depuis le 1<sup>er</sup> septembre 2026. Émission obligatoire pour les PME, TPE et micro-entreprises au 1<sup>er</sup> septembre 2027. Cadran classe vos dossiers du moins prêt au plus prêt.') + `
  <div class="grid g-12">
    <div class="card" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:14px"><span class="label">Préparation du portefeuille</span>${ring(avg, 'var(--orchid)', 190, 'MOYENNE')}<small class="muted">${CLIENTS.filter(c => efScore(c) >= 80).length} dossiers prêts sur ${CLIENTS.length}</small></div>
    <div class="grid g2">
      <div class="ktile t-orchid"><span class="mono">Réception active</span><b class="num">${n('recep')}/${CLIENTS.length}</b><small>obligatoire depuis sept. 2026</small></div>
      <div class="ktile t-pale"><span class="mono">Plateforme agréée choisie</span><b class="num">${n('pdp')}/${CLIENTS.length}</b><small>raccordement à prévoir</small></div>
      <div class="ktile t-deep"><span class="mono">Inscrits à l'annuaire</span><b class="num">${n('annuaire')}/${CLIENTS.length}</b><small>adresse de facturation</small></div>
      <div class="ktile t-silver"><span class="mono">Émission obligatoire</span><b class="num" style="font-size:48px">J-${Math.round((new Date(2027, 8, 1) - TODAY) / 864e5)}</b><small>1<sup>er</sup> septembre 2027</small></div>
    </div>
  </div>
  <div class="card mt"><div class="card-h"><h3>Dossiers à <em>accompagner</em></h3><span class="label">du moins prêt au plus prêt</span></div>
    <div class="tw"><table><thead><tr><th>Dossier</th><th>Plateforme</th><th class="hide-m">Réception</th><th class="hide-m">Annuaire</th><th>Fournisseurs prêts</th><th class="r">Score</th></tr></thead><tbody>
    ${sorted.map(c => { const s = efScore(c); return `<tr><td><b>${esc(c.nom)}</b><span class="sub">${c.ef.taille}</span></td><td>${c.ef.pdp ? pill('Choisie', 'ok') : pill('À choisir', 'bad')}</td><td class="hide-m">${c.ef.recep ? pill('Active', 'ok') : pill('Non', 'bad')}</td><td class="hide-m">${c.ef.annuaire ? pill('Oui', 'ok') : pill('Non', 'warn')}</td><td style="min-width:110px"><div class="prog iris"><i style="width:${c.ef.fourn}%"></i></div><span class="sub">${c.ef.fourn} %</span></td><td class="r">${s < 50 ? `<button class="btn btn-ghost btn-sm" data-call="${c.id}">${s} · Planifier</button>` : `<span class="amt">${s}</span>`}</td></tr>`; }).join('')}
    </tbody></table></div></div>`;
};
V.efacture.bind = () => $$('[data-call]').forEach(b => b.onclick = () => toast(`Rendez-vous « réforme » proposé à ${byId(b.dataset.call).nom} (démo).`));

const TIMER = { on: false, start: 0, acc: 0, c: 'lumi', log: [['mist', 'Révision cycle fournisseurs', 95], ['lumi', 'Saisie relevés octobre', 40], ['brik', 'Recherche virement 471', 25]] };
V.honoraires = () => {
  const rows = CLIENTS.map(c => ({ c, ...renta(c) })).sort((a, b) => a.ratio - b.ratio);
  const avg = Math.round(rows.reduce((s, r) => s + r.ratio, 0) / rows.length);
  return head('Cabinet', 'Chaque heure <em>compte</em>, enfin', `Temps passé, lettre de mission et honoraires réunis : la rentabilité de chaque dossier au taux de ${CONFIG.tauxHoraire} €/h, et les missions à renégocier.`) + `
  <div class="grid g-12">
    <div class="card"><div class="card-h"><h3>Chrono</h3><span class="label">saisie des temps</span></div>
      <div class="timer" id="tm">00:00:00</div>
      <div class="field mt"><label class="label" for="tcli">Dossier</label><select class="input" id="tcli">${clientOptions(TIMER.c)}</select></div>
      <div class="field mt"><label class="label" for="ttask">Tâche</label><input class="input" id="ttask" value="Saisie et révision"></div>
      <button class="btn btn-primary mt" id="tgo" style="width:100%;justify-content:center">${TIMER.on ? 'Arrêter et enregistrer' : 'Lancer le chrono'}</button>
      <span class="label" style="display:block;margin:22px 0 4px">Aujourd'hui</span>
      ${TIMER.log.map(l => `<div class="list-row"><div class="grow"><b>${esc(l[1])}</b><small>${cname(l[0])}</small></div><span class="amt">${Math.floor(l[2] / 60)} h ${String(l[2] % 60).padStart(2, '0')}</span></div>`).join('')}
    </div>
    <div class="card"><div class="card-h"><h3>Rentabilité par <em>dossier</em></h3><span class="label">moyenne ${avg} %</span></div>
      <div class="tw"><table><thead><tr><th>Dossier</th><th class="hide-m">Lettre de mission</th><th class="r">Temps</th><th class="r hide-m">Honoraires</th><th>Rentabilité</th></tr></thead><tbody>
      ${rows.map(({ c, ratio }) => `<tr><td><b>${esc(c.nom)}</b><span class="sub">${TEAM[c.resp]}</span></td><td class="hide-m">${sp(c.ldm)}</td><td class="r amt">${c.temps} h</td><td class="r amt hide-m">${eur0(c.hon)}</td><td style="min-width:120px"><div class="prog ${ratio < 100 ? 'iris' : ''}"><i style="width:${Math.min(100, ratio / 1.6)}%;${ratio < 100 ? 'background:var(--bad)' : ''}"></i></div><span class="sub" style="color:${ratio < 100 ? 'var(--bad)' : 'var(--ok)'}">${ratio} %${ratio < 100 ? ' · à renégocier' : ''}</span></td></tr>`).join('')}
      </tbody></table></div>
      <div class="actions mt"><button class="btn btn-ghost" id="ldm">Préparer les lettres de mission 2027</button><button class="btn btn-ghost" id="fact">Facturer les honoraires de décembre</button></div>
    </div>
  </div>`;
};
V.honoraires.bind = () => {
  const tm = $('#tm');
  const tick = () => { const s = Math.floor((TIMER.acc + (TIMER.on ? Date.now() - TIMER.start : 0)) / 1000); tm.textContent = [s / 3600, s % 3600 / 60, s % 60].map(v => String(Math.floor(v)).padStart(2, '0')).join(':'); };
  clearInterval(TIMER.iv); TIMER.iv = setInterval(() => { if (!document.body.contains(tm)) return clearInterval(TIMER.iv); tick(); }, 500); tick();
  $('#tcli').onchange = e => TIMER.c = e.target.value;
  $('#tgo').onclick = () => {
    if (!TIMER.on) { TIMER.on = true; TIMER.start = Date.now(); TIMER.c = $('#tcli').value; toast('Chrono lancé.'); }
    else { const ms = TIMER.acc + Date.now() - TIMER.start; TIMER.on = false; TIMER.acc = 0; const min = Math.max(1, Math.round(ms / 60000)); TIMER.log.unshift([TIMER.c, $('#ttask').value || 'Travail', min]); byId(TIMER.c).temps += min / 60; toast(`${min} min enregistrée${min > 1 ? 's' : ''} sur ${byId(TIMER.c).nom}.`); }
    show('honoraires');
  };
  $('#ldm').onclick = () => toast('2 lettres de mission préparées et envoyées en signature électronique (démo).');
  $('#fact').onclick = () => toast('12 factures d\'honoraires générées, prélèvements SEPA programmés (démo).');
};

V.lcb = () => {
  const next = c => { const d = D(c.revue); const m = c.risque === 'Renforcée' ? 12 : c.risque === 'Standard' ? 24 : 36; d.setMonth(d.getMonth() + m); return d; };
  const late = c => next(c) < TODAY || c.risque === 'Renforcée' && (TODAY - D(c.revue)) / 864e5 > 365;
  const ff = d => `${String(d.getDate()).padStart(2, '0')} ${MOIS[d.getMonth()]} ${d.getFullYear()}`;
  return head('Cabinet', 'Vigilance <em>tracée</em>', 'Lutte contre le blanchiment : identification du client et des bénéficiaires effectifs, niveau de vigilance, revue périodique. Tout est horodaté pour le contrôle qualité.') + `
  <div class="grid g4"><div class="ktile t-deep"><span class="mono">Dossiers à jour</span><b class="num">${CLIENTS.filter(c => !late(c)).length}/${CLIENTS.length}</b><small>identification et revue</small></div><div class="ktile t-silver"><span class="mono">Vigilance renforcée</span><b class="num">${CLIENTS.filter(c => c.risque === 'Renforcée').length}</b><small>revue annuelle</small></div><div class="card" style="display:flex;flex-direction:column;justify-content:space-between"><span class="label">Revues en retard</span><div class="serif" style="font-size:56px;color:var(--bad);line-height:1">${CLIENTS.filter(late).length}</div><small class="muted">à traiter avant le contrôle</small></div><div class="card" style="display:flex;flex-direction:column;justify-content:space-between"><span class="label">Déclarations de soupçon</span><div class="serif" style="font-size:56px;color:var(--text);line-height:1">0</div><small class="muted">registre confidentiel</small></div></div>
  <div class="card mt"><div class="tw"><table><thead><tr><th>Dossier</th><th>Vigilance</th><th class="hide-m">Identité</th><th class="hide-m">Bénéf. effectifs</th><th>Dernière revue</th><th class="r">Prochaine</th></tr></thead><tbody>
  ${CLIENTS.map(c => `<tr class="click" data-kyc="${c.id}"><td><b>${esc(c.nom)}</b><span class="sub">${esc(c.forme)}</span></td><td>${sp(c.risque)}</td><td class="hide-m">${c.id === 'cmpt' ? pill('Expirée', 'warn') : pill('Vérifiée', 'ok')}</td><td class="hide-m">${['BNC', 'EI'].includes(c.forme) ? '—' : c.id === 'brik' ? pill('À compléter', 'bad') : pill('Déclarés', 'ok')}</td><td class="amt">${fd(c.revue)} ${D(c.revue).getFullYear()}</td><td class="r">${late(c) ? pill('En retard', 'bad') : `<span class="amt">${ff(next(c))}</span>`}</td></tr>`).join('')}
  </tbody></table></div></div>`;
};
V.lcb.bind = () => $$('[data-kyc]').forEach(r => r.onclick = () => {
  const c = byId(r.dataset.kyc);
  const items = [['Pièce d\'identité du dirigeant', c.id !== 'cmpt'], ['Extrait Kbis / avis de situation', !['BNC', 'EI'].includes(c.forme) || true], ['Bénéficiaires effectifs (RBE)', c.id !== 'brik'], ['Origine des fonds', c.risque !== 'Renforcée'], ['Activité et flux cohérents', c.id !== 'cmpt'], ['Lettre de mission signée', c.ldm === 'Signée']];
  openDrawer(`<span class="label">LCB-FT · fiche de vigilance</span><h2>${esc(c.nom)}</h2>${sp(c.risque)}<div class="card mt">${items.map((it, i) => `<label class="list-row" style="cursor:pointer"><input type="checkbox" ${it[1] ? 'checked' : ''} style="width:18px;height:18px;accent-color:var(--cyan)"><div class="grow"><b>${esc(it[0])}</b></div>${it[1] ? pill('OK', 'ok') : pill('Manquant', 'bad')}</label>`).join('')}</div><div class="field mt"><label class="label" for="kn">Note de revue</label><textarea class="input" id="kn" rows="3" placeholder="Synthèse de la revue, éléments vérifiés…"></textarea></div><button class="btn btn-primary mt" id="kOk">Enregistrer la revue</button>`);
  $('#kOk').onclick = () => { c.revue = '2026-12-21'; closeDrawer(); toast('Revue horodatée et archivée.'); show('lcb'); };
});

const PREV_H = [['g', 'Évolution du chiffre d\'affaires', -20, 30, 1, v => (v > 0 ? '+' : '') + v + ' %'], ['dso', 'Délai de paiement clients', 0, 90, 5, v => v + ' jours'], ['emb', 'Embauches à partir d\'avril', 0, 3, 1, v => v + ' salarié' + (v > 1 ? 's' : '')], ['inv', 'Investissement en juin', 0, 60000, 2500, v => eur0(v)]];
function prevLeft(st) {
  const c = byId(st.c);
  const season = [.86, .88, .97, 1.0, 1.04, 1.08, 1.02, .9, 1.0, 1.04, 1.02, 1.19];
  const labels = MOIS;
  const sim = (g, dso, emb, inv) => { let t = c.ca * .06; const out = []; const lag = Math.min(1, dso / 30); let prev = c.ca / 12; season.forEach((s, i) => { const ca = c.ca / 12 * s * (1 + g / 100); const enc = ca * (1 - lag) + prev * lag; prev = ca; const charges = ca * .84 + (i >= 3 ? emb * 3200 : 0) + (i === 5 ? inv : 0) + (i === 3 || i === 9 ? c.ca * .012 : 0); t += enc - charges - (dso > 30 && i === 0 ? c.ca / 12 * (dso - 30) / 30 : 0); out.push(t); }); return out; };
  const base = sim(0, 30, 0, 0), sc = sim(st.g, st.dso, st.emb, st.inv);
  const low = Math.min(...sc), lowM = labels[sc.indexOf(low)];
  return `<div class="card-h"><h3>${esc(c.nom)} · <em>2027</em></h3><div class="legend"><span><i style="background:var(--cyan)"></i>Scénario</span><span><i style="background:var(--steel)"></i>Tendance actuelle</span></div></div>
      ${lineChart({ series: [{ data: base, color: 'var(--steel)', dash: '4 5', width: 1.2 }, { data: sc, color: 'var(--cyan)', width: 2.2 }], labels, fmt: v => nf(v / 1000) + ' k€', zero: true })}
      <div class="grid g3 mt"><div><span class="label">Trésorerie fin 2027</span><div class="serif" style="font-size:36px;color:var(--text)">${eur0(sc[11])}</div></div><div><span class="label">Point bas</span><div class="serif" style="font-size:36px;color:${low < 0 ? 'var(--bad)' : 'var(--text)'}">${eur0(low)}</div></div><div><span class="label">Mois du point bas</span><div class="serif" style="font-size:36px;color:var(--text)">${lowM}</div></div></div>
      ${low < 0 ? `<div class="list-row mt"><div class="grow"><b>Découvert prévu en ${lowM}</b><small>Proposer une ligne de crédit court terme ou décaler l'investissement.</small></div>${pill('Alerte', 'bad')}</div>` : `<div class="list-row mt"><div class="grow"><b>Trésorerie positive sur 12 mois</b><small>Marge de sécurité : ${eur0(low)}</small></div>${pill('OK', 'ok')}</div>`}`;
}
V.prev = (st = { c: 'lumi', g: 0, dso: 30, emb: 0, inv: 0 }) => {
  V.prev.st = st;
  return head('Pilotage', 'Trésorerie <em>à 12 mois</em>', 'Projection construite sur les flux réels du dossier. Faites varier les hypothèses avec le dirigeant pendant le rendez-vous : la courbe suit.', `<select class="input" id="pc" aria-label="Dossier" style="min-width:220px">${clientOptions(st.c)}</select><button class="btn btn-primary" id="pShare">Partager au dirigeant</button>`) + `
  <div class="grid g-21">
    <div class="card" id="pleft">${prevLeft(st)}</div>
    <div class="card"><div class="card-h"><h3>Hypothèses</h3><button class="btn btn-ghost btn-sm" id="pReset">Réinitialiser</button></div>
      ${PREV_H.map(([k, l, mi, ma, step, f]) => `<div class="field" style="margin-bottom:24px"><div style="display:flex;justify-content:space-between;gap:10px"><label class="label" for="s-${k}">${l}</label><span class="amt" id="v-${k}">${f(st[k])}</span></div><input type="range" id="s-${k}" data-k="${k}" min="${mi}" max="${ma}" step="${step}" value="${st[k]}"></div>`).join('')}
      <small class="muted">Hypothèses de démonstration : marge sur coûts variables 16 %, salarié chargé 3 200 €/mois, échéances IS en avril et octobre.</small>
    </div>
  </div>`;
};
V.prev.bind = () => {
  const st = V.prev.st;
  $('#pc').onchange = e => show('prev', { ...st, c: e.target.value });
  const fillR = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
  $$('input[type=range][data-k]').forEach(fillR);
  $$('input[type=range][data-k]').forEach(r => r.oninput = () => { fillR(r); st[r.dataset.k] = +r.value; const h = PREV_H.find(x => x[0] === r.dataset.k); $('#v-' + h[0]).textContent = h[5](st[h[0]]); $('#pleft').innerHTML = prevLeft(st); });
  $('#pReset').onclick = () => show('prev', { c: st.c, g: 0, dso: 30, emb: 0, inv: 0 });
  $('#pShare').onclick = () => toast(`Prévisionnel partagé sur l'espace de ${byId(st.c).nom} (démo).`);
};

/* ---------- Assistant ---------- */
function answer(q) {
  const s = q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const li = arr => `<ul>${arr.join('')}</ul>`;
  if (/releve|piece|manqu|envoye/.test(s)) { const c = CLIENTS.filter(x => x.manq).sort((a, b) => b.manq - a.manq); return `${c.length} dossiers ont des pièces manquantes :${li(c.map(x => `<li><b>${esc(x.nom)}</b> : ${x.manq} pièce${x.manq > 1 ? 's' : ''} (${TEAM[x.resp]})</li>`))}Les relances automatiques sont actives. <a href="#/portail">Ouvrir le portail →</a>`; }
  if (/tva|ca3|declar/.test(s)) { const e = ECH.filter(x => x.oblig.startsWith('TVA') && x.statut !== 'Déposé' && days(x.date) <= 3); return `TVA à surveiller cette semaine :${li(e.map(x => `<li><b>${cname(x.client)}</b> : ${esc(x.oblig)}, ${x.statut === 'En retard' || days(x.date) < 0 ? `<span style="color:var(--bad)">en retard</span>` : 'J-' + days(x.date)}</li>`))}<a href="#/tva">Préparer les CA3 →</a>`; }
  if (/rentab|honor|renegoc|temps/.test(s)) { const r = CLIENTS.map(c => ({ c, ...renta(c) })).filter(x => x.ratio < 100).sort((a, b) => a.ratio - b.ratio); return `${r.length} dossiers passent sous 100 % de rentabilité :${li(r.map(x => `<li><b>${esc(x.c.nom)}</b> : ${x.ratio} % (${Math.round(x.c.temps)} h passées)</li>`))}<a href="#/honoraires">Voir le détail →</a>`; }
  if (/lcb|blanch|vigilan|kyc|identit/.test(s)) { const r = CLIENTS.filter(c => c.risque === 'Renforcée'); return `Vigilance renforcée sur ${r.length} dossiers :${li(r.map(c => `<li><b>${esc(c.nom)}</b>, dernière revue le ${fd(c.revue)} ${D(c.revue).getFullYear()}</li>`))}Les deux revues sont à refaire. <a href="#/lcb">Ouvrir LCB-FT →</a>`; }
  if (/factur|electron|reforme|pdp|plateforme/.test(s)) { const r = CLIENTS.filter(c => efScore(c) < 50); return `${r.length} dossiers ne sont pas prêts pour la facture électronique :${li(r.map(c => `<li><b>${esc(c.nom)}</b> : score ${efScore(c)}/100${c.ef.recep ? '' : ', réception non active'}</li>`))}<a href="#/efacture">Planifier l'accompagnement →</a>`; }
  if (/paie|dsn|salari|bulletin/.test(s)) return `Paie de décembre : ${CLIENTS.filter(c => c.sal).reduce((a, c) => a + c.sal, 0)} salariés sur ${CLIENTS.filter(c => c.sal).length} employeurs. Variables manquantes chez <b>Transports Autan</b> et <b>Le Comptoir d'Oc</b>. DSN au 15 janvier. <a href="#/paie">Ouvrir la paie →</a>`;
  if (/retard|urgen|priorit|aujourd/.test(s)) { const u = urgences(); return `Vos urgences du jour :${li(u.map(x => `<li><b>${cname(x.client)}</b> : ${esc(x.oblig)} (${x.statut === 'En retard' || days(x.date) < 0 ? 'en retard' : 'J-' + days(x.date)})</li>`))}Plus 2 anomalies bloquantes en révision. <a href="#/ech">Échéancier →</a>`; }
  if (/tresor|previs|decouvert/.test(s)) return `Sur le scénario actuel, <b>Le Comptoir d'Oc</b> et <b>Épicerie Safran</b> ont la trésorerie la plus tendue. <a href="#/prev?c=cmpt">Ouvrir le prévisionnel →</a>`;
  return `Je peux répondre sur vos dossiers : pièces manquantes, TVA, échéances, rentabilité, paie, LCB-FT, facture électronique ou trésorerie. Essayez une des suggestions ci-dessous.`;
}
const SUGG = ['Quels dossiers n\'ont pas envoyé leurs relevés ?', 'Quelles TVA sont en retard ?', 'Quels dossiers ne sont pas rentables ?', 'Qui n\'est pas prêt pour la facture électronique ?', 'Mes urgences du jour'];
const CONVO = [];
function openAssistant(q) {
  if (q) { CONVO.push({ me: true, t: q }); CONVO.push({ me: false, t: answer(q) }); }
  openDrawer(`<span class="label">Assistant · répond à partir de vos dossiers</span><h2><em>Demandez</em> à Cadran</h2>
    <div class="chat mt2" id="aChat">${CONVO.length ? CONVO.map(m => `<div class="msg ${m.me ? 'me' : 'ai'}">${m.me ? esc(m.t) : m.t}</div>`).join('') : '<div class="msg ai">Bonjour Camille. Posez une question sur votre portefeuille, je réponds avec les chiffres du jour.</div>'}</div>
    <div class="sugg">${SUGG.map(s => `<button>${esc(s)}</button>`).join('')}</div>
    <form class="ask" id="aF" style="max-width:none"><input id="aI" placeholder="Votre question…" aria-label="Question"><button aria-label="Envoyer">→</button></form>`);
  $$('#drawerBody .sugg button').forEach(b => b.onclick = () => openAssistant(b.textContent));
  $('#aF').onsubmit = e => { e.preventDefault(); const v = $('#aI').value.trim(); if (v) openAssistant(v); };
  $$('#aChat a').forEach(a => a.addEventListener('click', closeDrawer));
  $('#aChat').lastElementChild?.scrollIntoView({ block: 'end' });
  setTimeout(() => $('#aI')?.focus(), 400);
}

/* ---------- Tiroir, routeur, thème ---------- */
function openDrawer(html) { $('#drawerBody').innerHTML = html; $('#drawer').classList.add('on'); $('#scrim').classList.add('on'); $('#drawer').scrollTop = 0; }
function closeDrawer() { $('#drawer').classList.remove('on'); if (!document.body.classList.contains('nav-open')) $('#scrim').classList.remove('on'); }
$('#drawerX').onclick = closeDrawer;
$('#scrim').onclick = () => { closeDrawer(); document.body.classList.remove('nav-open'); $('#scrim').classList.remove('on'); };
addEventListener('keydown', e => { if (e.key === 'Escape') { closeDrawer(); document.body.classList.remove('nav-open'); $('#scrim').classList.remove('on'); } if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); $('#askInput').focus(); } });
$('#burger').onclick = () => { document.body.classList.add('nav-open'); $('#scrim').classList.add('on'); };
$('#askForm').onsubmit = e => { e.preventDefault(); const v = $('#askInput').value.trim(); $('#askInput').value = ''; openAssistant(v || null); };
$('#notifBtn').onclick = () => openDrawer(`<span class="label">Notifications</span><h2>Ce matin</h2><div class="mt2">${NOTIFS.map(n => `<div class="list-row"><div class="grow"><b>${esc(n[0])}</b><small>${esc(n[1])}</small></div>${pill(n[2] === 'bad' ? 'Urgent' : n[2] === 'warn' ? 'À voir' : 'Info', n[2])}</div>`).join('')}</div>`);
$('#themeBtn').onclick = () => { const r = document.documentElement; const t = r.dataset.theme === 'dark' ? 'light' : 'dark'; r.dataset.theme = t; try { localStorage.setItem('cadran-theme', t); } catch (e) { } };

let cur = 'cockpit';
function show(k, st, keepScroll) {
  cur = k; const v = V[k] || V.cockpit;
  const el = $('#view'); el.innerHTML = `<div class="view"${keepScroll ? ' style="animation:none"' : ''}>${v(st)}</div>`;
  v.bind && v.bind();
  $$('[data-client]', el).forEach(r => r.onclick = () => openClient(r.dataset.client));
  const KC = { 't-iris': 0, 't-orchid': 1, 't-pale': 1, 't-peri': 2, 't-cyan': 3, 't-deep': 4 };
  $$('.ktile', el).forEach(t => { const k = Object.keys(KC).find(c => t.classList.contains(c)); if (k !== undefined && window.Relief) { const c = KC[k]; t.insertAdjacentHTML('beforeend', `<div class="kb">${Relief.svg([.45, .7, 1], { H: 120, w: 40, d: 24, gap: 52, rise: 12, colors: [c, c, c], delay: .15 })}</div>`); } });
  renderNav(k);
}
function route() {
  const [path, qs] = (location.hash.slice(2) || 'cockpit').split('?');
  const p = new URLSearchParams(qs || ''); const c = p.get('c');
  const k = V[path] ? path : 'cockpit';
  let st;
  if (c && byId(c)) { if (k === 'prev') st = { c, g: 0, dso: 30, emb: 0, inv: 0 }; else if (['banque', 'revision'].includes(k)) st = { c }; else if (k === 'tva' && byId(c).tva === 'Mensuelle') st = { c }; }
  closeDrawer(); document.body.classList.remove('nav-open'); $('#scrim').classList.remove('on');
  show(k, st); scrollTo(0, 0);
}
addEventListener('hashchange', route);

$('#cabName').textContent = CONFIG.cabinet; $('#cabCity').textContent = CONFIG.ville + ' · 4 collaborateurs';
$('#cabAv').textContent = CONFIG.cabinet.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
$('#meAv').textContent = CONFIG.initials; $('#meAv').title = `${CONFIG.user}, ${CONFIG.role}`;
if (innerWidth < 640) $('#askInput').placeholder = 'Demander à Cadran…';
route();
const ask = new URLSearchParams(location.search).get('ask');
if (ask) setTimeout(() => openAssistant(ask), 500);
