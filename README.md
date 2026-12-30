# 📚 Mon Abécédaire — De A à Z (V2)

**Mon Abécédaire** est un site web éducatif et interactif en français qui permet aux enfants de découvrir les 26 lettres de l'alphabet, d'apprendre à reconnaître les majuscules et les minuscules, d'associer chaque lettre à un mot illustré et d'écouter sa prononciation.

L'interface est conçue pour être simple, ludique, colorée et utilisable sur ordinateur, tablette et smartphone.

## 🆕 Version 2 — Aperçu lors du partage du lien

Cette version conserve toutes les fonctionnalités de la V1 et ajoute un aperçu enrichi :

- Une image de couverture dédiée : `assets/partage-v2.jpg` (1200 × 630 pixels).
- Un titre, une description en français et une image déclarés via les métadonnées Open Graph.
- Des métadonnées Twitter Card pour les plateformes compatibles.
- Des URL absolues adaptées au site : https://boucherba.github.io/alphabet/.

Après publication, les applications de messagerie et réseaux sociaux compatibles peuvent afficher ces éléments lors du partage du lien. Celles-ci décident de la forme de l'aperçu et peuvent conserver en mémoire une ancienne version. Il est parfois nécessaire d'attendre, de partager le lien avec `?v=2` ou d'actualiser l'aperçu lorsque la plateforme propose cette option. Les prévisualisations ne sont pas garanties dans toutes les applications.

**Mise à jour :** déposer tous les fichiers de la V2 à la racine du dépôt GitHub existant `alphabet`, en remplaçant les fichiers correspondants de la V1 et en ajoutant l'image de partage. Le site conserve la même adresse. Un changement de nom d'utilisateur ou de dépôt nécessite de modifier les URL absolues dans les quatre fichiers HTML.

## 🎯 Objectifs pédagogiques

- Découvrir les lettres de l'alphabet français dans l'ordre de A à Z.
- Reconnaître la forme majuscule et minuscule de chaque lettre.
- Associer une lettre à un mot familier et à une illustration.
- Enrichir le vocabulaire français.
- Écouter les mots et les répéter à voix haute.
- Encourager l'autonomie de l'enfant grâce à une navigation simple.

## ✨ Fonctionnalités détaillées

### 1. Accueil interactif

La page d'accueil présente une grande carte pédagogique qui affiche la lettre sélectionnée, sa minuscule, son mot associé et une illustration colorée.

Par défaut, le site s'ouvre sur **A a comme Arbre**. Un aperçu des trois lettres suivantes permet de continuer la découverte.

### 2. Alphabet complet de A à Z

Un panneau de sélection contient les 26 lettres de l'alphabet. L'utilisateur peut choisir directement n'importe quelle lettre, sans parcourir les précédentes.

La lettre active est mise en évidence visuellement. Le compteur, par exemple **Lettre 3 sur 26**, indique la position dans l'alphabet.

### 3. Majuscules, minuscules et vocabulaire

Chaque lettre est présentée sous ses deux formes, par exemple **B b**, accompagnée d'un mot en français et de son illustration. Les lettres accentuées dans les mots, comme Éléphant, Vélo et Zèbre, sont conservées.

### 4. Illustrations personnalisées

Le site contient 26 illustrations originales de style enfantin. Elles sont intégrées dans une planche d'images locale, affichée à l'aide de CSS.

- Animaux, objets familiers, nature, aliments et autres thèmes.
- Aucune image à télécharger depuis un site externe.
- Illustrations affichées aussi bien sur les fiches que dans la galerie.

### 5. Lecture audio en français

Le bouton **🔊 Écouter** prononce la lettre et le mot associé, par exemple « A comme Arbre ».

- Lecture déclenchée uniquement lorsque l'utilisateur appuie sur le bouton.
- Recherche automatique d'une voix française disponible dans le navigateur.
- Débit de parole ralenti pour faciliter l'écoute.
- Arrêt de la lecture en cours lors du passage à une autre lettre.
- Message d'information si l'audio n'est pas disponible.

La lecture repose sur l'API native **Web Speech / Speech Synthesis**. Aucune piste audio préenregistrée n'est incluse. Le fonctionnement et la qualité de la lecture dépendent du navigateur, du système et des voix installées.

### 6. Navigation interactive

| Commande | Fonction |
| --- | --- |
| Accueil | Retourner à la première lettre. |
| Les lettres | Afficher la galerie complète des 26 lettres. |
| À propos | Découvrir le fonctionnement du site. |
| Flèche précédente | Revenir à la lettre précédente. |
| Flèche suivante | Passer à la lettre suivante. |
| Panneau de lettres | Accéder directement à la lettre choisie. |
| Écouter | Prononcer la lettre et le mot. |
| Flèches gauche et droite du clavier | Naviguer entre les lettres. |

La flèche précédente est désactivée sur A et la flèche suivante sur Z. Les boutons de navigation du navigateur permettent également de revenir aux lettres précédemment consultées sur une même page.

### 7. Galerie des lettres

La page `lettres.html` rassemble les 26 cartes illustrées. L'utilisateur peut ainsi visualiser l'alphabet dans son ensemble et cliquer sur une carte pour ouvrir directement la fiche correspondant à la lettre.

### 8. Liens directs

Chaque lettre est accessible grâce à une adresse dédiée avec un paramètre d'URL :

- `lettre.html?lettre=A` : A comme Arbre.
- `lettre.html?lettre=M` : M comme Maison.
- `lettre.html?lettre=Z` : Z comme Zèbre.

Ces liens peuvent être partagés, enregistrés dans les favoris ou utilisés par un parent ou un enseignant pour préparer une activité. Une lettre inconnue renvoie à la lettre A.

### 9. Design et affichage responsive

L'interface reprend un univers enfantin avec un ciel bleu, un arc-en-ciel, des nuages, de la verdure et des couleurs vives.

La mise en page s'adapte aux différentes tailles d'écran grâce aux règles CSS responsives :

- Sur ordinateur : panneau de lettres à gauche et grande fiche pédagogique à droite.
- Sur smartphone : fiche pédagogique prioritaire et panneau de sélection en dessous.
- Dans la galerie : grille de cartes adaptative.

### 10. Accessibilité et utilisation simplifiée

- Libellés explicites pour les boutons et les images.
- Navigation accessible au clavier.
- Indicateur de focus visible.
- Lien d'accès direct au contenu.
- Indication de la page actuelle et de la lettre sélectionnée.
- Prise en compte de la préférence de réduction des animations.

Le site ne nécessite ni inscription ni connexion à un compte utilisateur.

## 🔤 Les 26 lettres et leurs mots

| Majuscule | Minuscule | Mot associé |
| --- | --- | --- |
| A | a | Arbre 🌳 |
| B | b | Ballon ⚽ |
| C | c | Chat 🐱 |
| D | d | Dauphin 🐬 |
| E | e | Éléphant 🐘 |
| F | f | Fleur 🌸 |
| G | g | Girafe 🦒 |
| H | h | Hibou 🦉 |
| I | i | Igloo 🧊 |
| J | j | Jardin 🌷 |
| K | k | Koala 🐨 |
| L | l | Lion 🦁 |
| M | m | Maison 🏠 |
| N | n | Nuage ☁️ |
| O | o | Oiseau 🐦 |
| P | p | Papillon 🦋 |
| Q | q | Quatre ⭐ |
| R | r | Renard 🦊 |
| S | s | Soleil ☀️ |
| T | t | Tortue 🐢 |
| U | u | Usine 🏭 |
| V | v | Vélo 🚲 |
| W | w | Wagon 🚃 |
| X | x | Xylophone 🎶 |
| Y | y | Yaourt 🥣 |
| Z | z | Zèbre 🦓 |

Les emojis servent de repères dans ce document ; le site utilise ses propres illustrations.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
| --- | --- |
| HTML5 | Structure des pages et des contenus. |
| CSS3 | Couleurs, mise en page, responsive design et effets visuels. |
| JavaScript natif | Gestion des lettres, des cartes, de la navigation et de la lecture audio. |
| Web Speech API | Synthèse vocale française. |
| PNG | Planche des 26 illustrations. |
| SVG | Icône du site (favicon). |
| GitHub Pages | Hébergement statique du site. |

Aucun framework, aucune base de données, aucun serveur applicatif et aucune dépendance npm ne sont nécessaires.

## 📁 Structure du projet

```text
mon-abecedaire/
├── index.html             # Accueil interactif
├── lettres.html           # Galerie complète de A à Z
├── lettre.html            # Fiche dynamique de chaque lettre
├── a-propos.html          # Présentation et aide
├── style.css              # Design responsive
├── script.js              # Données, interactions et synthèse vocale
├── assets/
│   ├── illustrations.png # Planche des 26 illustrations
│   ├── favicon.svg        # Icône du site
│   └── partage-v2.jpg     # Couverture de partage
├── .nojekyll              # Publication des fichiers statiques
└── README.md              # Documentation du projet
```

## 🚀 Installation locale

1. Télécharger l'archive du projet et la décompresser.
2. Conserver tous les fichiers et le dossier `assets` dans la même arborescence.
3. Double-cliquer sur `index.html` pour ouvrir l'abécédaire.

Il est également possible de lancer un serveur local avec Python, depuis le dossier du projet :

```bash
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000` dans un navigateur.

## 🌐 Publication sur GitHub Pages

1. Créer un dépôt GitHub nommé `mon-abecedaire` (public pour un hébergement gratuit standard).
2. Déposer le contenu de l'archive à la racine du dépôt, y compris le dossier `assets` et le fichier `.nojekyll`.
3. Valider les fichiers dans la branche `main`.
4. Ouvrir les paramètres du dépôt (**Settings**), puis **Pages**.
5. Dans **Build and deployment**, choisir **Deploy from a branch**.
6. Sélectionner la branche `main`, puis le dossier `/(root)`.
7. Cliquer sur **Save**.
8. Attendre la publication et ouvrir le lien indiqué par GitHub Pages.

Exemple d'adresse, à personnaliser avec votre nom d'utilisateur :

```text
https://VOTRE-NOM.github.io/mon-abecedaire/
```

Le fichier `index.html` doit être placé directement à la racine du dépôt, et non dans un dossier supplémentaire.

## 🎨 Personnalisation

| Pour modifier… | Fichier à utiliser |
| --- | --- |
| Le mot associé à chaque lettre | Tableau `words` dans `script.js` |
| La couleur de chaque grande lettre | Tableau `colors` dans `script.js` |
| Les couleurs des boutons de lettres | Tableau `keyColors` dans `script.js` |
| La vitesse de prononciation | Propriété `utterance.rate` dans `script.js` |
| Le design, les boutons et l'affichage mobile | `style.css` |
| Les illustrations | `assets/illustrations.png` |

La planche d'illustrations utilise cinq colonnes et six rangées, dans l'ordre de A à Z. Si l'image est remplacée par une planche de dimensions différentes, il faut également adapter les paramètres de positionnement de la fonction `illustration()` et les styles correspondants.

## 🔧 Dépannage

| Problème | Solution |
| --- | --- |
| GitHub Pages affiche une erreur 404 | Vérifier que la branche et le dossier de publication sont corrects et que `index.html` est à la racine. |
| Les illustrations ne s'affichent pas | Vérifier la présence de `assets/illustrations.png` et respecter les noms des fichiers. |
| Le site apparaît sans les couleurs | Vérifier que `style.css` est présent à côté des pages HTML. |
| Les lettres ne répondent pas | Vérifier que JavaScript est activé et que `script.js` est présent. |
| Le bouton Écouter ne produit aucun son | Vérifier le volume, les paramètres du navigateur et les voix françaises disponibles sur l'appareil. |
| Les modifications ne sont pas visibles en ligne | Vérifier le dernier déploiement GitHub Pages et actualiser la page. |

## 🔒 Confidentialité

Le site ne comporte pas de compte, de formulaire, de suivi publicitaire ni de base de données. Le code n'envoie pas de données utilisateur à un serveur applicatif. Selon l'appareil et le navigateur, la synthèse vocale peut néanmoins utiliser un service de voix distant.

## ✅ État du projet

Les 26 lettres, le rendu logique des fiches, la sélection, la navigation clavier, les adresses directes, la galerie et les messages de secours audio ont fait l'objet de vérifications automatisées. Le ZIP original a également été contrôlé. Les tests visuels dans un véritable navigateur et la lecture sonore réelle restent à confirmer sur les appareils cibles.

## 💡 Idées d'évolutions futures

Ces fonctionnalités ne sont **pas incluses** dans la version actuelle :

- Quiz pour retrouver la bonne lettre.
- Jeu de mémoire avec les illustrations.
- Exercices de reconnaissance des lettres et des sons.
- Activités imprimables.
- Enregistrement audio local pour une prononciation hors ligne.
- Mode plein écran et suivi de progression.

---

**Mon Abécédaire — Apprendre en s'amusant, de A à Z !**
