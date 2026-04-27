import { Component, Input, OnDestroy, OnInit, ElementRef, ViewChild, AfterViewInit, Output, EventEmitter } from '@angular/core';
import Chart from 'chart.js/auto';

export type ChartType = 'line' | 'pie';

@Component({
  selector: 'app-chart',
  templateUrl: './chart.component.html',
  styleUrls: ['./chart.component.scss']
})
export class ChartComponent implements OnInit, AfterViewInit, OnDestroy {

  @Input() type: ChartType = 'line';
  @Input() labels: (string | number)[] = [];
  @Input() data: number[] = [];
  @Input() label: string = '';
  @Input() backgroundColor: string | string[] = '#0b868f';


  @Output() onClick = new EventEmitter<number>();

  @ViewChild('chartCanvas') chartCanvas!: ElementRef<HTMLCanvasElement>;

  private chart!: Chart;



  ngOnInit(): void {
    if (!this.data.length) {
      console.warn('ChartComponent: No data provided');
    }
  }



  ngAfterViewInit(): void {
    this.createChart();
  }



  private createChart(): void {
    const config: any = {
      type: this.type,
      data: {
        labels: this.labels,
        datasets: [{
          label: this.label,
          data: this.data,
          backgroundColor: this.backgroundColor,
          borderColor: this.type === 'line' ? '#0b868f' : undefined,
          borderWidth: this.type === 'line' ? 2 : undefined
        }]
      },
      options: {
        aspectRatio: 2.5,
        responsive: true,
        maintainAspectRatio: true
      }
    };

    if (this.type === 'pie' && this.onClick) {
      config.options.onClick = (event: any, activeElements: any[]) => {
        if (activeElements.length > 0) {
          const index = activeElements[0].index;
          //this.onClick!(index);
          this.onClick.emit(index);
        }
      };
    }

    this.chart = new Chart(this.chartCanvas.nativeElement, config);
  }


  
  ngOnDestroy(): void {
    if (this.chart) {
      this.chart.destroy();
    }
  }
}