# Student ID Card — Mini-projet

**Établissement :** Université Chouaib Doukkali, Faculté des Sciences, El Jadida  
**Filière :** Intelligence Artificielle / Science de données — S5  
**Année universitaire :** 2026–2027

> Projet pédagogique conçu pour illustrer les notions des deux présentations du PDF : Git & GitHub et JavaScript dans le navigateur (DOM et événements).

## 1. Objectif

Créer une carte d'étudiant numérique personnalisable. L'utilisateur peut modifier les informations affichées et tester plusieurs interactions JavaScript.

## 2. Lancer le projet

1. Décompresser le fichier ZIP.
2. Ouvrir le dossier `student_id_card_project`.
3. Double-cliquer sur `index.html` ou l'ouvrir avec Live Server dans Visual Studio Code.
4. Modifier les champs puis cliquer sur **Mettre à jour la carte**.

Aucune installation ou bibliothèque JavaScript n'est nécessaire. Une connexion Internet peut être nécessaire pour charger la police Google Fonts ; le projet fonctionne sans elle.

## 3. Fonctionnalités et correspondance avec la présentation 2

| Exigence du PDF | Où la voir dans le projet |
|---|---|
| Bouton pour changer le contenu d'un titre | Bouton « Changer le titre » — `textContent` |
| Bouton pour modifier la couleur ou le style | Bouton « Changer le style » — `classList.toggle()` |
| Champ de saisie avec affichage dynamique | Champ « Texte dynamique » — événement `input` |
| Compteur qui s'incrémente à chaque clic | Bouton « Compter les clics » |
| Validation simple d'un formulaire | Formulaire de la carte — événement `submit` |
| Structure DOM et relation HTML/JavaScript | `index.html` et `script.js` |
| Sélection des éléments HTML | `getElementById()` |
| Manipulation du contenu | `textContent` |
| Manipulation du style | `style.color`, `classList.toggle()` |
| Gestion des événements | `addEventListener()` : `click`, `input`, `submit` |

## 4. Correspondance avec la présentation 1 — Git & GitHub

Le code du projet est prêt à être suivi avec Git. Dans un terminal ouvert dans ce dossier, exécuter :

```bash
git config --global user.name "Votre Nom"
git config --global user.email "votre.email@example.com"
git init
git status
git add index.html style.css
git commit -m "Initialisation de la structure HTML et CSS"
git add script.js
git commit -m "Ajout des interactions JavaScript DOM"
git add README.md assets/
git commit -m "Finalisation de la carte étudiant et documentation"
git log --oneline
```

Cela réalise les **3 commits minimum** demandés dans le PDF.

### Démonstration d'une branche

```bash
git switch -c amelioration-carte
```

Faire une petite modification, puis :

```bash
git add .
git commit -m "Amelioration du design de la carte"
git switch main
git merge amelioration-carte
```

### Publier sur GitHub

1. Se connecter à GitHub et créer un nouveau repository nommé `student-id-card`.
2. Dans le terminal du projet, remplacer `VOTRE-NOM` par son identifiant GitHub :

```bash
git remote add origin https://github.com/VOTRE-NOM/student-id-card.git
git branch -M main
git push -u origin main
```

Le dépôt GitHub doit être créé par l'étudiant. Cette archive ne contient pas de dépôt distant ni de commits déjà publiés.

## 5. Plan de démonstration orale

1. Présenter le besoin : afficher une carte d'étudiant numérique.
2. Ouvrir `index.html` et montrer la structure HTML.
3. Présenter `style.css` et le design de la carte.
4. Ouvrir `script.js` et expliquer le DOM, les sélecteurs et `addEventListener()`.
5. Tester devant la classe : changement du titre, changement de style, texte dynamique, compteur et validation du formulaire.
6. Montrer le terminal : `git status`, les trois commits avec `git log --oneline`, puis le dépôt GitHub après `git push`.

## 6. Répartition possible pour un groupe de 6

Conformément au PDF (page 3) :
- **Sous-groupe Git/GitHub (3 étudiants)** : étudiant 1 — introduction et différence Git/GitHub ; étudiant 2 — configuration et commandes ; étudiant 3 — branches, GitHub et démonstration des commits.
- **Sous-groupe JavaScript/DOM (3 étudiants)** : étudiant 4 — introduction et DOM ; étudiant 5 — sélection, contenu et style ; étudiant 6 — événements, formulaire et démonstration.

Chaque étudiant prépare son propre speech. Tous les membres doivent comprendre les deux présentations.

## 7. Personnalisation avant la remise

- Remplacer le nom, le matricule, la filière et le niveau par les vraies informations.
- Remplacer `assets/student-photo.png` par la photo autorisée de l'étudiant (garder le même nom de fichier).
- Le sigle « UCD » est un **emblème textuel stylisé pour le prototype**, pas le logo officiel fourni par l'université. Pour une remise officielle, utiliser le logo institutionnel autorisé.
- Vérifier l'affichage sur ordinateur et téléphone.

## 8. Fichiers

- `index.html` : structure de la page et de la carte.
- `style.css` : mise en forme responsive.
- `script.js` : interactions, validation DOM et aperçu de la photo importée.
- `assets/student-photo.png` : portrait illustratif.
## Contribution
This project was improved by a second collaborator.
## My Contribution
Updated by Mouddakir Yassine.
