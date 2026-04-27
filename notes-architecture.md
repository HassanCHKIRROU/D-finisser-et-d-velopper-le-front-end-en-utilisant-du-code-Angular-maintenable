
##### Notes & Architecture:

### Notes:

  
  # 1- Structure et architecture:

    - Absence des dossiers 'core' et 'shared' (service & model) comme il est mentionné dans le README;
     Tous les composants sont dans le dossier 'pages'.



  # 2- Mauvaise gestion des données et appels HTTP:

   - Anti-pattern majeur: 
      Les appels HTTP doivent etre isolés dans des services. Cela viole le principe de séparation des responsabiltés, ce qui rend le code difficile à tester et à maintenir. 
      (country.component.ts (lignes 22-51) & home.component.ts (lignes 22-44)).

   - Url du mock codée en dur dans les deux composants (private olympicUrl = './assets/mock/  olympic.json';) =>  code dupliqué et difficile à maintenir 
    en cas de changement d'Url (il faudrait modifier deux fichiers).

   - Pas de service dédié: Absence du fichier 'olympic.service.ts'.



  # 3- Utilisation abusive de 'any':

   - Type 'any' pour les données HTTP ( country.component.ts (ligne 28) : data: any[],
    (ligne 30 ): i: any, (ligne 33) : i: any).
 
   - Type 'any' pour 'totalEntries' qui devrait etre 'number' (country.component.ts (ligne 15) : public totalEntries: any = 0).

   - Type 'any' pour les 'reduce' qui devrait etre 'number' (country.component.ts (lignes 38, 41) : accumulator: any, item: any).

  

  # 4- Mauvaise gestion des observable et subscriptions:

   - Subscription à 'route.paramMap' sans désabonnement (country.component.ts (ligne 23)) => 'route.paramMap' est un observable qui n'est pas completé
     automatiquement. Sans désabonnement (ou utilisation de takeUntil / async pipe), cela peut causer des memory leaks dans une application réelle.

   - Subscription HTTP sans gestion d'erreur complète dans les deux composants => L'erreur est capturée et stockée mais elle n'est pas affichée dans
     le template.

   - 'console.log' ne devrait pas rester dans le code de production (home.component.ts (ligne 24) : console.log(...) et (ligne 44) : console.log(...)).



 # 5- Problèmes de lisibilité et convention Angular:

   - Nommage incohérent du 'describe' dans les tests ( country.component.spec.ts (ligne 6)) : describe('DetailComponent', ...) => Le composant s'appelle
     'CountryComponent', mais le test le décrit comme 'DetailComponent'.



  # 6- Problème de gestion d'état et de réactivité:

   - Traitement des données dans les composants (country.component.ts (lignes 30,42)) => La logique de calcule (totalEntries, totalMedals, totalAthletes) devrait etre déplacée dans un service avec des méthodes dédiées. Cela facilite les tests unitaires.

   - Accès potentiel à 'selectedCountry' null (country.component.ts (ligne 30)) => Si 'countryName' ne correspond à aucun pays, 'selectedCountry' sera
     'undefined' et le code plontera quand on accède a '.country' . Ici manque une gestion de cas (Redirection vers 404).



### Architecture du projet:


## Bloc logique - Responsabilité -Eléments concernés:

- Affichage des données: Présentation des données olympiques: HomeComponent ,CountryComponent.
- Récuperation des données: Accès aux sources de données (mock): Appels HTTP dans les composants.
- Model de données: Typages des structures de données: 'any' partout.
- Visualisation: Gestion des graphiques chart.js : buildChart() dans les deux composants. 


## patters de conception:

- Singleton: OlympicSrvice => Un seul point d'accès aux données partagé dans toute l'application.
- Repository: OlympicService (qui agit comme repository) => Isole la logique d'accès aux données HTTP.
- ComponentService: Logique métier =>  Récupère les données, fait les calculs et les appels HTTP.
 

## Schéma de l'architecture:

(cliquez sur le path pour afficher l'image)

![Architecture du projet](src/assets/images/architecture.png)


