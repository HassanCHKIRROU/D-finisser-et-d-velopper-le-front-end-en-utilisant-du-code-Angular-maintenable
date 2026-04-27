### Vue d'ensemble:
L'application Olympic Games App est une application Angular permettant de visualiser les résultats olympiques par pays. Elle présente un tableau de bord avec un graphique circulaire des médailles par pays, et une page détaillée pour chaque pays avec un graphique linéaire des médailles par édition.


### Arborescence des dossiers: 
(cliquez sur le path pour afficher l'image)

![Architecture du projet](src/assets/images/architecture.png)


### Les composants et leurs roles:

## Pages (Composants de routing):

- HomeComponent: Page d'accueil affichant le tableau de bord avec le graphique des médailles par pays et les statistiques globales.

- CountryComponent: Page détail d'un pays : statistiques (nombre d'entrées, total médailles, total athlètes) et graphique linéaire des médailles par année

- NotFoundCoponent: Page d'erreur 404 pour les routes inexistantes.


## Composants partagés (Réutilisable):

- ChartComponent: Affiche un graphique (line ou pie) avec Chart.js

- StatCardComponent: Affiche une carte statistique (label + valeur).

- GoBackComponent: Bouton de retour à l'acceuil.

## Le service: 

-Le OlympicService est le point d'accès unique à toutes les données olympiques. Il suit le pattern Repository et est fourni avec providedIn: 'root' (singleton Angular).

# Methodes publique de service:

- loadOlympicData() retourne Observable<Olympic[]> : Charge l'ensemble des données olympiques (depuis le mock JSON).
- getCountryByName(countryName: string) retourne Observable<Olympic | undefined> : Récupère un pays spécifique par son nom.
- getTotalMedals(country: Olympic) retourne number : Calcule le total des médailles d'un pays sur toutes ses participations.
- getTotalAthletes(country: Olympic) retourne number: Calcule le total des athlètes d'un pays.
- getTotalEntries(country: Olympic) retourne number: Retourne le nombre de participations d'un pays.
- getTotalJOs(olympicData: Olympic[]) retourne number: Calcule le nombre unique d'années olympiques représentées.
- getTotalCountries(olympicData: Olympic[]) retourne number: Retourne le nombre total de pays dans les données.
- getMedalsPerCountry(olympicData: Olympic[]) retourne { country: string; medals: number }[] : Prépare les données pour le graphique circulaire (dashboard).

# Préparation à une future connexion back-end/API:

L'architecture a été conçue pour faciliter la transition d'une source de données mockée vers une API REST réelle :

- Élément actuel:                                         
1- loadOlympicData() lit un fichier JSON local.
2- L'URL du mock est codée en dur dans le service.
3- Pas de gestion avancée des erreurs.
4- Aucun cache.

- Évolution future:
1- La même méthode effectuera un appel HTTP vers https://api.example.com/olympics.
2- L'URL de l'API sera stockée dans environment.ts.
3- Un HttpInterceptor pourra être ajouté pour centraliser la gestion des erreurs HTTP.
4- On pourra ajouter un cache avec shareReplay(1) pour éviter les appels réseau redondants.

-> Aucun composant n'aura besoin d'être modifié lors du passage à une API réelle : seul le service sera impacté.




