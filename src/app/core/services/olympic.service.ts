import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { catchError, map, timeout } from 'rxjs/operators';
import { Olympic } from '../../shared/models/olympic.model';

@Injectable({
  providedIn: 'root'
})
export class OlympicService {

  private olympicUrl = './assets/mock/olympic.json';
  private readonly REQUEST_TIMEOUT = 10000; // 10 secondes


  constructor(private http: HttpClient) {}


//Charge les données depuis le fichier JSON mocké via HTTP
  loadOlympicData(): Observable<Olympic[]> {
    return this.http.get<Olympic[]>(this.olympicUrl).pipe(
      timeout(this.REQUEST_TIMEOUT),
      catchError(this.handleError.bind(this))
    );
  }



  //Récupèrer les information d'un pays spécique par son ID
  getCountryById(id:number): Observable<Olympic | undefined> {
    return this.loadOlympicData().pipe(
      map(data=>data.find(country=>country.id===id))
    );
  }



 //Récupère les informations d'un pays spécifique par son nom 
  getCountryByName(countryName: string): Observable<Olympic | undefined> {
    return this.loadOlympicData().pipe(
      map(data => {
        if (!data || data.length === 0) {
          throw new Error('No data available');
        }
        const country = data.find(c => c.country === countryName);
        if (!country) {
          throw new Error(`Country "${countryName}" not found`);
        }
        return country;
      }),
      catchError(this.handleError.bind(this))
    );
  }



  //Calcule la somme des médailles d'un pays sur toutes ses participations
  getTotalMedals(country: Olympic): number {
    if (!country || !country.participations) return 0;
    return country.participations.reduce(
      (total, participation) => total + (participation.medalsCount || 0),
      0
    );
  }



  //Calcule la somme des athlètes d'un pays
  getTotalAthletes(country: Olympic): number {
    if (!country || !country.participations) return 0;
    return country.participations.reduce(
      (total, participation) => total + (participation.athleteCount || 0),
      0
    );
  }



  //Compte le nombre de participations d'un pays aux JO
  getTotalEntries(country: Olympic): number {
    if (!country || !country.participations) return 0;
    return country.participations.length;
  }



  //Calcule le nombre unique d'années olympiques représentées
  getTotalJOs(olympicData: Olympic[]): number {
    if (!olympicData || olympicData.length === 0) return 0;
    const allYears = olympicData.flatMap(country =>
      country.participations?.map(p => p.year) || []
    );
    return new Set(allYears).size;
  }



  //Compte le nombre total de pays dans la base
  getTotalCountries(olympicData: Olympic[]): number {
    return olympicData?.length || 0;
  }

  
  
  //Prépare les données pour le graphique circulaire (dashboard)
  getMedalsPerCountry(olympicData: Olympic[]): { country: string; medals: number }[] {
    if (!olympicData || olympicData.length === 0) return [];
    return olympicData.map(country => ({
      country: country.country,
      medals: this.getTotalMedals(country)
    }));
  }


  
  //Gère centralement les erreurs HTTP et applicatives
  private handleError(error: HttpErrorResponse | Error): Observable<never> {
    let errorMessage = 'An unexpected error occurred';

    if (error instanceof HttpErrorResponse) {
      // Erreur HTTP (réseau, serveur, etc.)
      switch (error.status) {
        case 0:
          errorMessage = 'Network error: Unable to connect to the server. Please check your internet connection.';
          break;
        case 404:
          errorMessage = 'Data not found. The requested resource does not exist.';
          break;
        case 500:
          errorMessage = 'Server error. Please try again later.';
          break;
        default:
          errorMessage = `HTTP Error ${error.status}: ${error.message}`;
      }
    } else if (error instanceof Error) {
      // Erreur applicative
      errorMessage = error.message;
    }

    console.error('OlympicService Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}