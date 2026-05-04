import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { OlympicService } from '../../core/services/olympic.service';
import { Olympic } from '../../shared/models/olympic.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {

  titlePage: string = 'Medals per Country';
  totalCountries: number = 0;
  totalJOs: number = 0;
  chartLabels: string[] = [];
  chartData: number[] = [];
  chartColors: string[] = ['#0b868f', '#adc3de', '#7a3c53', '#8f6263', '#e8a838', '#94819d'];
  error: string | null = null;
  isLoading: boolean = true;

  stats: { label: string; value: number }[] = [];
  chartCountries:{id:number; name:string}[] = [];


  private subscription: Subscription = new Subscription();


  constructor(
    private router: Router,
    private olympicService: OlympicService
  ) {}



  ngOnInit(): void {
    this.loadData();
  }



  private loadData(): void {
    this.isLoading = true;
    this.error = null;
    
    const sub = this.olympicService.loadOlympicData().subscribe({
      next: (data: Olympic[]) => {
        if (data && data.length > 0) {
          this.totalCountries = this.olympicService.getTotalCountries(data);
          this.totalJOs = this.olympicService.getTotalJOs(data);

          this.chartCountries = data.map(country => ({
            id: country.id,
            name: country.country
          }));
          
          this.stats = [
            { label: 'Number of countries', value: this.totalCountries },
            { label: 'Number of JOs', value: this.totalJOs }
          ];
          
          const medalsPerCountry = this.olympicService.getMedalsPerCountry(data);
         this.chartLabels = this.chartCountries.map(c => c.name);
          
          this.chartData = data.map(country => 
          this.olympicService.getTotalMedals(country));
         // this.chartLabels = medalsPerCountry.map(item => item.country);
         // this.chartData = medalsPerCountry.map(item => item.medals);
          this.isLoading = false;
        } else {
          this.error = 'No data available. Please try again later.';
          this.isLoading = false;
        }
      },
      error: (err: Error) => {
        this.error = err.message;
        this.isLoading = false;
        console.error('Error loading data:', err);
      }
    });
    this.subscription.add(sub);
  }



  onChartClick(index: number): void {
    if (this.chartCountries[index]){
      this.router.navigate(['country', this.chartCountries[index].id]);
    }
  }



  retry(): void {
    this.loadData();
  }


  
  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}