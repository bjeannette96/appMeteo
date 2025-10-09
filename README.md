# Application Météo — OpenWeather API

Une petite application web qui affiche les conditions météorologiques actuelles d'une ville à partir de ses **coordonnées GPS (latitude et longitude)**.  
Elle utilise l'API publique **OpenWeather** et a été développée avec **HTML, CSS et JavaScript** sous **Visual Studio Code**.



## Aperçu du projet

### Interface de départ
![Interface de départ](assets/interface_depart.png)

### Résultat d'une requête réussie
![Résultat](assets/requete_reussie.png)

### Erreur : coordonnées non valides
![Erreur](assets/erreur_coordonnees.png)

### Erreur: champs d'entrée vide
![Erreur](assets/erreur_no_inputs.png)



## Prérequis

Avant de lancer le projet, il faut :
- Un **navigateur moderne** (Chrome, Edge, Firefox...)
- Une **connexion Internet** (pour accéder à l'API OpenWeather)
- Un **éditeur de code** comme Visual Studio Code (recommandé)


## Installation

1. Téléchargez ou clonez ce dépôt.
  
2. Placez tous les fichiers suivants **dans le même dossier** :
   ```text
   index.html
   style.css
   meteojs.js
   ciel.jpg
   ```
3. Ouvrez le fichier `index.html` dans votre navigateur.



## Déploiement

Pour héberger votre application :  en local (ouvrir directement `index.html` dans un navigateur)  



## Fonctionnalités principales

- Saisie manuelle de la **latitude** et de la **longitude**
- Vérifications de la validation des coordonnées saisies
- Affichage de :
  - la **ville** et le **pays**
  - la **température actuelle**
  - la **température ressentie**
  - la **description du temps**
  - une **icône météo** 
- Gestion des **erreurs** : coordonnées invalides ou erreur HTTP



## Technologies utilisées

- **HTML5** — structure de la page  
- **CSS3** — style et mise en page (avec image de fond *ciel.jpg*)  
- **JavaScript ** — logique, appel API, validation, affichage dynamique



## Auteur

Projet créé par *Jeannette*  
Développé sous **Visual Studio Code** — 2025
