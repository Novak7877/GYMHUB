# GYMHUB

Site de vidéos de la team, en HTML/CSS/JS pur (aucune installation).

## Mettre le site en ligne (GitHub Pages)
1. Crée un dépôt GitHub et envoie tout le contenu de ce dossier.
2. Dépôt → **Settings** → **Pages** → Source : branche `main`, dossier `/ (root)`.
3. Le site est disponible à `https://TON-PSEUDO.github.io/NOM-DU-DEPOT/`.

## Ajouter une vidéo
1. Ouvre `admin.html`, choisis la vidéo, remplis les infos.
2. Télécharge la miniature, mets-la dans `thumbnails/`. Mets la vidéo dans `videos/`.
3. Colle le bloc généré au début de la liste `videos` de `data/videos.js`.
4. Envoie les fichiers sur GitHub. L’accueil et le lecteur se mettent à jour tout seuls.

## Personnaliser
- **Pubs / courtes vidéos** (zones vertes) : `ads` dans `data/videos.js`.
- **Photo de profil** : mets l’image dans `assets/avatars/` et écris son chemin dans `creators`.
- **Couleurs** : variables en haut de `css/style.css`.

Limites GitHub : 25 Mo par fichier via le bouton « Upload files » du site (100 Mo avec git). Compresse les longues vidéos.
