# 🔍 Recherche Textuelle Interactive

Application web de démonstration des algorithmes de recherche textuelle, développée pour l'enseignement de la **NSI Terminale**. Cette application compare visuellement l'algorithme **naïf** avec l'algorithme optimisé de **Boyer-Moore-Horspool (BMH)**.

[Démo en ligne](https://sitelf.fr/divers/BMH/)

## 📋 Présentation

Cette application interactive permet de visualiser **pas à pas** le fonctionnement de deux algorithmes de recherche de motif dans un texte :

- **Algorithme Naïf** : recherche simple avec comparaison de gauche à droite
- **Boyer-Moore-Horspool** : algorithme optimisé avec comparaison de droite à gauche et sauts intelligents

L'application propose une **visualisation animée** où chaque étape de comparaison est affichée avec des codes couleurs, permettant de comprendre intuitivement les différences d'efficacité entre les deux approches.

## ✨ Fonctionnalités

### 🎯 Trois modes de visualisation

1. **Recherche Naïve** : observation détaillée de l'algorithme naïf
2. **Boyer-Moore-Horspool** : observation de l'algorithme BMH avec la table des décalages
3. **Comparaison** : comparaison directe du nombre de comparaisons effectuées par chaque algorithme

### 🎮 Interface interactive

- **Saisie personnalisée** : entrez votre propre texte et motif à rechercher
- **Exemples prédéfinis** : sélection rapide d'exemples pertinents
- **Navigation pas à pas** : boutons Précédent/Suivant pour avancer manuellement
- **Mode automatique** : lecture animée avec vitesse réglable
- **Compteur de comparaisons** : suivi en temps réel du nombre d'opérations
- **Barre de progression** : visualisation de l'avancement dans l'algorithme

### 🎨 Visualisation claire

- **Codes couleurs** :
  - 🔵 Bleu : fenêtre de recherche courante
  - 🟢 Vert : caractères correspondants
  - 🔴 Rouge : caractère en échec
  - 🟡 Jaune : caractère actif dans la table des décalages

- **Affichage de la table BMH** : visualisation de la table des décalages générée par l'algorithme Boyer-Moore-Horspool

- **Messages explicatifs** : description de chaque étape avec les indices et décisions prises

## 🚀 Installation et lancement

### Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn

### Installation des dépendances

```bash
npm install
```

### Lancement en mode développement

```bash
npm run dev
```

L'application sera accessible à l'adresse : `http://localhost:5173`

### Build pour la production

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/`.

### Prévisualisation du build

```bash
npm run preview
```

## 🧑‍💻 Technologies utilisées

- **React 19** : bibliothèque UI
- **Vite** : outil de build et serveur de développement
- **JavaScript/JSX** : langage et syntaxe
- **CSS inline** : styling intégré pour une simplicité maximale

## 📚 Algorithmes implémentés

### Algorithme Naïf

**Principe** : Compare le motif caractère par caractère de gauche à droite. En cas d'échec, décale la fenêtre d'**une seule position** vers la droite.

**Complexité** :
- Pire cas : O(n × p) où n = longueur du texte, p = longueur du motif
- Cas moyen : O(n × p)

### Algorithme Boyer-Moore-Horspool (BMH)

**Principe** : Compare le motif de **droite à gauche**. Utilise une **table de décalages** (dictionnaire "à droite") pour sauter plusieurs positions lors d'un échec.

**Table des décalages** : Pour chaque caractère du motif, mémorise sa position la plus à droite. Cette table permet de calculer le décalage optimal.

**Calcul du décalage** en cas d'échec sur le caractère `x` à la position `j` :
- Si `x` est absent du motif : décalage = `p` (longueur du motif)  
- Si `x` est dans le motif : décalage = `max(1, j - dico[x])`

**Complexité** :
- Pire cas : O(n × p) (rare en pratique)
- Cas moyen : O(n / p) — **sous-linéaire** !
- Meilleur cas : O(n / p)

### Pourquoi BMH est plus rapide ?

L'algorithme BMH est particulièrement efficace car :
- La comparaison de **droite à gauche** permet de détecter rapidement les non-correspondances
- Les **sauts intelligents** évitent de tester toutes les positions
- Plus le motif est **long** et ses caractères **rares**, plus les sauts sont grands
- En moyenne, l'algorithme atteint une complexité **sous-linéaire** O(n/p)

## 🎓 Contexte pédagogique

Cette application est conçue pour l'enseignement en **NSI Terminale** (Numérique et Sciences Informatiques), dans le cadre de l'étude des algorithmes de recherche textuelle.

### Objectifs pédagogiques

- Comprendre le fonctionnement de l'algorithme naïf de recherche textuelle
- Découvrir les optimisations apportées par Boyer-Moore-Horspool
- Visualiser concrètement la différence d'efficacité entre les deux approches
- Comprendre l'importance des structures de données (table de décalage)
- Analyser les complexités algorithmiques en situation réelle

### Utilisation en classe

L'application peut être utilisée pour :
- Des **démonstrations en cours** avec projection
- Des **travaux pratiques** où les élèves testent différents cas
- Des **évaluations** où les élèves doivent prédire les résultats
- Une **introduction aux algorithmes avancés** de traitement de texte

## 📖 Guide d'utilisation

1. **Saisir un texte** dans le champ "Texte"
2. **Saisir un motif** à rechercher dans le champ "Motif à chercher"
3. **Cliquer sur "Lancer"** pour démarrer la recherche
4. **Sélectionner un onglet** :
   - "Recherche Naïve" pour voir l'algorithme simple
   - "Boyer-Moore-Horspool" pour l'algorithme optimisé
   - "Comparaison" pour voir les statistiques côte à côte
5. **Naviguer** avec les boutons ou utiliser le mode Auto
6. **Observer** les comparaisons, les décalages et le nombre total d'opérations

## 🧪 Exemples fournis

L'application propose 4 exemples prédéfinis :

1. **"dab"** dans "abracadabra" : exemple simple et classique
2. **"cavalier"** dans "Le cheval court, le cavalier se vante" : démonstration avec des mots français
3. **"ABCABC"** dans "AABABCABCABCABCABC" : cas montrant l'efficacité de BMH
4. **"Mathilde"** dans "Julien Sorel aimait Mathilde" : recherche dans une phrase littéraire

## 📁 Structure du projet

```
recherche-textuelle/
├── index.html          # Point d'entrée HTML
├── package.json        # Dépendances et scripts
├── vite.config.js      # Configuration Vite
├── eslint.config.js    # Configuration ESLint
├── public/             # Ressources statiques
└── src/
    ├── main.jsx        # Point d'entrée React
    ├── App.jsx         # Composant principal avec les algorithmes
    ├── App.css         # Styles de l'application
    ├── index.css       # Styles globaux
    └── assets/         # Images et ressources
```

## 🔧 Scripts disponibles

- `npm run dev` : Lancement du serveur de développement
- `npm run build` : Build de production
- `npm run preview` : Prévisualisation du build
- `npm run lint` : Vérification du code avec ESLint

## 📝 Notes techniques

### Implémentation des algorithmes

Les fonctions principales sont :

- `naifSteps(texte, motif)` : génère toutes les étapes de l'algorithme naïf
- `bmhSteps(texte, motif)` : génère toutes les étapes de l'algorithme BMH
- `calculeADroite(motif)` : construit la table des décalages pour BMH

Chaque étape contient les informations nécessaires à la visualisation : position `i`, position de comparaison `j`, résultat de la comparaison, motif trouvé ou non, décalage calculé, etc.

### Composants React

- `App` : composant principal avec la gestion des onglets et des entrées
- `AlgoPanel` : panneau de visualisation animée d'un algorithme
- `TextDisplay` : affichage du texte avec mise en évidence
- `DicoDisplay` : affichage de la table des décalages (BMH uniquement)
- `StatusBox` : affichage du message d'état de l'étape courante
- `ComparePanel` : panneau de comparaison des performances

## 🎯 Cas d'usage

### Pour les enseignants

- Support de cours pour expliquer les algorithmes de recherche textuelle
- Outil de démonstration visuelle et interactive
- Support d'évaluation pour vérifier la compréhension des élèves

### Pour les élèves

- Apprentissage autonome et expérimentation
- Visualisation concrète des concepts abstraits
- Préparation aux évaluations et au baccalauréat NSI

## 🌐 Compatibilité

L'application fonctionne sur tous les navigateurs modernes supportant ES6+ :
- Chrome/Edge (version 90+)
- Firefox (version 88+)
- Safari (version 14+)

## 📄 Licence

Ce projet est sous licence [MIT](LICENSE).

## 🤝 Contribution

Cette application est destinée à l'enseignement. Les suggestions d'amélioration sont les bienvenues pour enrichir l'expérience pédagogique.

---

**Développé pour l'enseignement NSI Terminale** — Algorithmique et recherche textuelle