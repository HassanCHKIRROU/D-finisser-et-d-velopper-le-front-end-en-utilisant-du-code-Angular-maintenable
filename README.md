# Olympic Games App 
Application Angular de visualisation des résultats olympiques. Permet de consulter les médailles par pays et d'analyser l'évolution des performances sur les différentes éditions.


## Sommaire
- Fonctionnalités.
- Prérequis techniques.
- Installation et lancement.
- Structure du projet.
- Captures d'ecran.


## Fonctionnalités
### Dashboard (page d'accueil)
- Affichage d'un graphique circulaire des médailles par pays.
- Statistiques globales : nombre de pays et nombre d'éditions des JO.
- Clic sur un pays → redirection vers la page détail.


### Page détail pays
- Informations clés : nombre de participations, total médailles, total athlètes.
- Graphique linéaire d'évolution des médailles par édition.
- Bouton retour vers le dashboard.


### Gestion des erreurs
- Page 404 pour les routes inexistantes.
- Message d'erreur pour pays non trouvé.
- Gestion des erreurs réseau avec bouton "Réessayer".
- États de chargement avec spinner.


### Responsive design:
- Adaptation automatique sur desktop, tablette et mobile.
- Interface fluide sur toutes les tailles d'écran.


## Prérequis techniques:
- **Node.js*: version : >=18.x
- **npm*: version : >= 9.x 
- **Angular CLI*: version : 18.0.6


## Installation & Lancement:
### Installation:

- Installer les dépendances avec: 
npm install

### Lancement:

- lancer l'application avec:
ng serve


## Structure du projet:
- Cliquer sur le path ci-dessous:
![Architecture du projet](src/assets/images/architecture.png)


## Captures d'ecran:
- Les captures d'ecran sont disponible dans le dossier :
   (src/assets/images/screenShots)


