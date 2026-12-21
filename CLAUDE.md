# Cadran — logiciel de démonstration pour cabinet d'expertise comptable

Projet Business OS : **P-CADRAN** (SÉRIEUX), agent product_engineering (Youssouf).
But : démo à présenter par Kevin à un expert-comptable (prospect). Données 100 % fictives.

## État au 21/12/2026 (soir)
- Kevin a choisi la direction B **Relief** (Refero Increase : https://styles.refero.design/style/1ad4f49f-275a-4268-8ed1-677dc3c6e475).
- En ligne : https://kevinhadad36.github.io/cadran-expert-comptable/ (site) · `app.html` (logiciel) · `directions/` (ancienne planche des 4 directions).
- Fichiers actuels (racine) : `index.html` (site), `app.html` (logiciel, CSS propre à l'appli + alias des anciens noms de variables), `assets/cadran.css` (tokens Relief), `assets/relief.js` (blocs 3D SVG : `Relief.svg(hauteurs, opts)`, `Relief.set()`), `assets/app.js` (données + 13 modules, repris de la v1).
- Éléments signature : bandeau Voltage #e4ff33, titres deux tons (marine puis gris), blocs 3D angulaires chartreuse→menthe→cyan→bleu, cartes blanches sur Fog #edf0f2, carte sombre Abyss #0d1726 (terminal), badges menthe, chiffres en JetBrains Mono, boutons marine avec chevron.
- La v1 (Origin) reste dans `v1-origin/` (non publiée, .gitignore).

## Fichiers (v1, dans v1-origin/)
- `index.html` : site vitrine du logiciel (hero ciel, modules, scroll « lundi 8 h 02 », réforme 2026, sécurité).
- `app.html` : le logiciel lui-même (démo interactive, 13 modules, routeur par hash `#/cockpit`…).
- `assets/cadran.css` : tokens et composants communs (thème sombre par défaut, thème clair via `data-theme="light"`).
- `assets/app.js` : données fictives et vues du logiciel.
- Personnaliser le nom du cabinet : constante `CONFIG` en haut de `assets/app.js`.

## Style : Refero « Origin Financial »
https://styles.refero.design/style/c60f05ff-2420-4a24-92db-80c4b6a74683
Substituts de polices (Google Fonts) : Newsreader 300 (pour Lyon Display), Inter (pour Suisse Int'l), Roboto Mono.

Éléments signature repris (obligatoires) :
1. Titres serif très fins (300), géants, interligne 0,9, premier mot en italique.
2. Trois voix : serif = affirmations, sans = interface, mono majuscule espacée = étiquettes et chiffres.
3. Tuiles chromatiques pleines (iris #847dff, cyan #00b3dd, orchidée #dd90d8, pervenche #90b8f0, iris pâle #d1c9ff, iris profond #4b49aa), rayon 30px : seule couleur du système.
4. Toile quasi noire #0f1011, profondeur par paliers de couleur (aucune ombre), cartes Silver #cacaca inversées pour les chiffres clés.
5. Hero ciel atmosphérique (dégradé Sky) + nav en verre floutée + champ IA avec bouton rond.
6. Animation « borderTurn » : trait 1px qui fait le tour d'un cadre.

## Fonctionnalités (ce que les cabinets paient cher, réunies)
Cockpit cabinet, échéancier fiscal et social, dossiers clients, pré-comptabilité et OCR, rapprochement bancaire,
révision et détection d'anomalies, TVA (CA3), paie et DSN, portail client et relances, facturation électronique
(réforme 2026-2027), temps et honoraires et lettres de mission, LCB-FT (KYC), prévisionnel de trésorerie, assistant IA.

## Hypothèses
- Démo front-end uniquement (pas de serveur) : OCR, banque, télédéclaration et IA sont simulés.
- Réforme facture électronique : réception obligatoire pour tous au 1er sept. 2026, émission GE/ETI au 1er sept. 2026, PME/TPE/micro au 1er sept. 2027.
