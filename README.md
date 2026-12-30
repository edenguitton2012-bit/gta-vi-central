# GTA VI CENTRAL
PWA non officielle consacrée à GTA 6 (actus, glitchs, carte, guide des fins, indices, personnages, favoris, notifications).

## Mise en ligne (GitHub Pages, gratuit)
1. Crée un dépôt public `gta-vi-central` et pousse tout ce dossier sur la branche `main`, y compris `.github/`.
2. Settings › Pages › Source : **GitHub Actions**.
3. Onglet Actions › « GTA VI CENTRAL » › Run workflow.
4. Adresse : `https://TON-PSEUDO.github.io/gta-vi-central/`

## iPhone
Safari › ouvrir l'adresse › Partager › « Sur l'écran d'accueil » › Ajouter. Ouvrir depuis l'icône.

## Notifications (iOS 16.4+)
Plus › Notifications › Activer › Copier la clé, puis Settings › Secrets and variables › Actions › New repository secret `PUSH_CONFIG`.
Test : Actions › Run workflow en cochant « notification de test ».

## Contenu
Actus automatiques toutes les 30 min environ (`scripts/update.mjs`). Glitchs, carte, fins et personnages : `scripts/build_content.py`, puis `python3 scripts/build_content.py`, et incrémenter `V` dans `site/sw.js`.

## Tests
`npm test`
