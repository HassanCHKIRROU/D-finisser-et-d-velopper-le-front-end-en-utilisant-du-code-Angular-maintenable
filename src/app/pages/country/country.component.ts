import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { OlympicService } from '../../core/services/olympic.service';
import { Olympic } from '../../shared/models/olympic.model';

@Component({
  selector: 'app-country',
  templateUrl: './country.component.html',
  styleUrls: ['./country.component.scss']
})
export class CountryComponent implements OnInit, OnDestroy {

  titlePage: string = '';
  totalEntries: number = 0;
  totalMedals: number = 0;
  totalAthletes: number = 0;
  chartLabels: number[] = [];
  chartData: number[] = [];
  error: string | null = null;
  isLoading: boolean = true;
  
  stats: { label: string; value: number }[] = [];

  private subscription: Subscription = new Subscription();
 // private countryName: string | null = null; 
  private identifier: string | null = null;


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private olympicService: OlympicService
  ) {}



  ngOnInit(): void {
    const subParams = this.route.paramMap.subscribe(params => {
     // this.countryName = params.get('countryName'); 
      this.identifier = params.get('identifier');
      if (this.identifier) {
        this.loadCountryData(this.identifier);
      } else {
        this.error = 'No country specified';
        this.isLoading = false;
      }
    });
    this.subscription.add(subParams);
  }


/*
  private loadCountryData(identifier: string): void {
    this.isLoading = true;
    this.error = null;
    
    const sub = this.olympicService.getCountryByName(countryName).subscribe({
      next: (country: Olympic | undefined) => {
        if (country && country.participations && country.participations.length > 0) {
          this.titlePage = country.country;
          this.totalEntries = this.olympicService.getTotalEntries(country);
          this.totalMedals = this.olympicService.getTotalMedals(country);
          this.totalAthletes = this.olympicService.getTotalAthletes(country);
          
          this.stats = [
            { label: 'Number of entries', value: this.totalEntries },
            { label: 'Total medals', value: this.totalMedals },
            { label: 'Total athletes', value: this.totalAthletes }
          ];
          
          this.chartLabels = country.participations.map(p => p.year);
          this.chartData = country.participations.map(p => p.medalsCount);
          this.isLoading = false;
        } else {
          // Pays sans données de participation
          this.error = `No participation data available for "${countryName}".`;
          this.isLoading = false;
        }
      },
      error: (err: Error) => {
        this.error = err.message;
        this.isLoading = false;
        console.error('Error loading country data:', err);
      }
    });
    this.subscription.add(sub);
  }
*/



 private loadCountryData(identifier: string): void {
    this.isLoading = true;
    this.error = null;
    
    // Essayer de convertir en nombre
    const id = parseInt(identifier, 10);
    let serviceCall;
    
    if (!isNaN(id)) {
      // C'est un ID numérique → chercher par ID
      serviceCall = this.olympicService.getCountryById(id);
    } else {
      // C'est un nom → chercher par nom
      serviceCall = this.olympicService.getCountryByName(identifier);
    }
    
    const sub = serviceCall.subscribe({
      next: (country: Olympic | undefined) => {
        if (country) {
          this.displayCountry(country);
        } else {
          this.router.navigate(['/not-found']);
        }
      },
      error: (err: Error) => {
        this.error = err.message;
        this.isLoading = false;
      }
    });
    this.subscription.add(sub);
  }



  private displayCountry(country: Olympic): void {
    this.titlePage = country.country;
    this.totalEntries = this.olympicService.getTotalEntries(country);
    this.totalMedals = this.olympicService.getTotalMedals(country);
    this.totalAthletes = this.olympicService.getTotalAthletes(country);
    
    this.stats = [
      { label: 'Number of entries', value: this.totalEntries },
      { label: 'Total medals', value: this.totalMedals },
      { label: 'Total athletes', value: this.totalAthletes }
    ];
    
    this.chartLabels = country.participations.map(p => p.year);
    this.chartData = country.participations.map(p => p.medalsCount);
    this.isLoading = false;
  }


  retry(): void {
    if (this.identifier) {
      this.loadCountryData(this.identifier);
    } else {
      this.router.navigate(['/']);
    }
  }



  goBack(): void {
    this.router.navigate(['/']);
  }


  
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}