// jaccard-chart.component.ts
import { Component, OnInit } from '@angular/core';
import { Chart, registerables } from 'chart.js';
import { ProvaService } from '../../prova/shared/prova.service';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-jaccard-chart',
  templateUrl: './jaccard-chart.component.html',
  styleUrls: ['./jaccard-chart.component.scss']
})
export class JaccardChartComponent implements OnInit {
  dataId: number;
  constructor(
    private provaService: ProvaService, 
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer
  ) {}
  
  chart: any;
  comparisons: any;
  storage_url = environment.DETECTION_STORAGE_URL

  ngOnInit() {
    this.dataId = Number(this.route.snapshot.paramMap.get('id'));
    this.provaService.generateReport(this.dataId, 0.2).subscribe({
      next: (data) => {
        this.comparisons = data 
        console.log("shit", this.comparisons)
        
      },
      error: (err) => {
        console.log(err)
      }
    })
    
  }
}