# AFriDesk — Le bureau numérique de l'Afrique

Prototype PWA d'une plateforme de services numériques, de gestion des demandes et d'assistance destinée au marché africain.

## Contenu
- `index.html` : interface principale
- `styles.css` : design responsive
- `app.js` : catalogue, demandes, profil local et console gestionnaire de démonstration
- `manifest.json` : configuration d'installation PWA
- `sw.js` : service worker et cache hors ligne
- `assets/` : logo SVG et icônes PNG
- `docs/` : architecture, sécurité, feuille de route et modèle économique

## Lancer le prototype
Un service web local est recommandé (le Service Worker ne fonctionne pas depuis `file://`).

Avec Python :
```bash
python -m http.server 8080
```
Puis ouvrir `http://localhost:8080`.

Pour tester l'installation PWA, utiliser HTTPS ou localhost, puis le menu du navigateur Android > Installer l'application / Ajouter à l'écran d'accueil.

## État réel des fonctions (v1.1)
- Comptes locaux (client / prestataire), mot de passe haché PBKDF2, connexion, déconnexion, suppression de compte.
- Cycle complet : demande → devis (prix + délai) → acceptation → livraison → confirmation + note, avec messagerie par demande.
- Carnet de travail du prestataire (missions terminées, note moyenne).
- Tout est stocké sur l'appareil : **deux téléphones ne peuvent pas encore interagir** (backend Firebase requis, voir docs/ARCHITECTURE.md).
- Aucun paiement, aucun email, aucune notification réelle. Console admin de démo supprimée (non sécurisable côté navigateur).

## Conversion APK (Capacitor 6 : Node 18+, JDK 17, Android Studio)
```bash
npm install
npx cap add android      # une seule fois
npm run sync             # copie les fichiers dans www/ puis synchronise
npx cap open android     # Android Studio : Build > Build APK(s)
```
Test sans APK : `python -m http.server 8080`.

## Licence
Prototype fourni pour adaptation. Avant toute exploitation commerciale, vérifier les droits sur les contenus, les noms commerciaux et les marques, et publier des conditions générales et une politique de confidentialité adaptées aux pays desservis.
