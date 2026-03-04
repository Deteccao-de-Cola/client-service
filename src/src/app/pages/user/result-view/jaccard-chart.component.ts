import { Component, OnInit } from '@angular/core';
import { ProvaService } from '../../prova/shared/prova.service';
import { ActivatedRoute } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { environment } from 'src/environments/environment';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

@Component({
  selector: 'app-jaccard-chart',
  templateUrl: './jaccard-chart.component.html',
  styleUrls: ['./jaccard-chart.component.scss']
})
export class JaccardChartComponent implements OnInit {
  dataId: number;
  comparisonsDemerau: any;
  usersAnswersArray: any;
  expandedRow: any = null;
  jaccardChart: Chart | null = null;
  dlChart: Chart | null = null;
  ProvaData: any;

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
    this.loadDataUnified();

    this.provaService.collectUsersResponses(this.dataId).subscribe({
      next: (res) => {
        this.usersAnswersArray = res.data
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  private loadDataUnified() {
    this.provaService.generateUnifiedReport(this.dataId, 0.2, 'both').subscribe({
      next: (data) => {
        this.ProvaData = data['contest_info'];
        if (!data) return;
        this.comparisons = {
          comparison_matrix: data.comparison_matrix,
          total_collected: data.total_collected
        };

        this.comparisonsDemerau = {
          comparison_matrix: data.comparison_matrix,
          total_collected: data.total_collected
        };

        setTimeout(() => {
          this.generateJaccardChart();
          this.generateDLChart();
        }, 100);
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  private generateJaccardChart() {
    if (!this.comparisons?.comparison_matrix) return;

    const chartData = this.categorizeSimilarities(
      this.comparisons.comparison_matrix,
      'jaccard_index'
    );

    const canvas = document.getElementById('jaccardDistributionChart') as HTMLCanvasElement;
    if (!canvas) return;

    if (this.jaccardChart) {
      this.jaccardChart.destroy();
    }

    this.jaccardChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: chartData.labels,
        datasets: [{
          label: 'Número de Comparações',
          data: chartData.counts,
          backgroundColor: ['#ff9999', '#ffcc99', '#ffff99', '#99ff99', '#99ccff'],
          borderColor: '#000',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Distribuição da Similaridade Jaccard',
            font: { size: 16, weight: 'bold' }
          },
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Número de Comparações',
              font: { weight: 'bold' }
            },
            grid: { color: 'rgba(0, 0, 0, 0.1)' }
          },
          x: {
            title: {
              display: true,
              text: 'Faixa de Similaridade',
              font: { weight: 'bold' }
            }
          }
        }
      }
    });
  }

  private generateDLChart() {
    if (!this.comparisonsDemerau?.comparison_matrix) return;

    const chartData = this.categorizeSimilarities(
      this.comparisonsDemerau.comparison_matrix,
      'dl_similarity'
    );

    const canvas = document.getElementById('dlDistributionChart') as HTMLCanvasElement;
    if (!canvas) return;

    if (this.dlChart) {
      this.dlChart.destroy();
    }

    this.dlChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: chartData.labels,
        datasets: [{
          label: 'Número de Comparações',
          data: chartData.counts,
          backgroundColor: ['#ff9999', '#ffcc99', '#ffff99', '#99ff99', '#99ccff'],
          borderColor: '#000',
          borderWidth: 1
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Distribuição da Similaridade Damerau-Levenshtein',
            font: { size: 16, weight: 'bold' }
          },
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Número de Comparações',
              font: { weight: 'bold' }
            },
            grid: { color: 'rgba(0, 0, 0, 0.1)' }
          },
          x: {
            title: {
              display: true,
              text: 'Faixa de Similaridade',
              font: { weight: 'bold' }
            }
          }
        }
      }
    });
  }

  private categorizeSimilarities(comparisonMatrix: any[], metricKey: string) {
    const categories = {
      '0.0 - 0.3 (Baixa)': 0,
      '0.3 - 0.5 (Média-Baixa)': 0,
      '0.5 - 0.7 (Média)': 0,
      '0.7 - 0.9 (Alta)': 0,
      '0.9 - 1.0 (Muito Alta)': 0
    };

    comparisonMatrix.forEach(item => {
      const value = item[metricKey];
      if (value < 0.3) {
        categories['0.0 - 0.3 (Baixa)']++;
      } else if (value < 0.5) {
        categories['0.3 - 0.5 (Média-Baixa)']++;
      } else if (value < 0.7) {
        categories['0.5 - 0.7 (Média)']++;
      } else if (value < 0.9) {
        categories['0.7 - 0.9 (Alta)']++;
      } else {
        categories['0.9 - 1.0 (Muito Alta)']++;
      }
    });

    return {
      labels: Object.keys(categories),
      counts: Object.values(categories)
    };
  }

  getDificuldadeClass(dificuldade: string): string {
    const map: Record<string, string> = {
      'FACIL': 'facil',
      'MEDIO': 'medio',
      'DIFICIL': 'dificil',
      'MUITO_DIFICIL': 'muito-dificil'
    };
    return map[dificuldade] || '';
  }

  getDificuldadeLabel(dificuldade: string): string {
    const map: Record<string, string> = {
      'FACIL': 'Fácil',
      'MEDIO': 'Médio',
      'DIFICIL': 'Difícil',
      'MUITO_DIFICIL': 'Muito Difícil'
    };
    return map[dificuldade] || dificuldade;
  }

  toggleRow(comp: any) {
    if (this.expandedRow && this.expandedRow.user === comp.user && this.expandedRow.compared_with === comp.compared_with) {
      this.expandedRow = null;
    } else {
      console.log('Toggling row for:', comp.user, 'vs', comp.compared_with);
      console.log('usersAnswersArray:', this.usersAnswersArray);

      const userAnswers = this.usersAnswersArray[comp.user] || [];
      const comparedAnswers = this.usersAnswersArray[comp.compared_with] || [];

      console.log('userAnswers:', userAnswers);
      console.log('comparedAnswers:', comparedAnswers);

      const allQuestionIds = this.getAllQuestionIds(userAnswers, comparedAnswers);
      const normalizedUserAnswers = this.normalizeAnswers(userAnswers, allQuestionIds);
      const normalizedComparedAnswers = this.normalizeAnswers(comparedAnswers, allQuestionIds);

      const chronologicalComparisons = this.createChronologicalComparison(
        normalizedUserAnswers,
        normalizedComparedAnswers
      );

      const sideByComparisons = this.createSideBySideComparison(
        normalizedUserAnswers,
        normalizedComparedAnswers
      );

      console.log('Timeline events:', chronologicalComparisons.length);
      console.log('Side by side comparisons:', sideByComparisons.length);

      this.expandedRow = {
        ...comp,
        timeline: chronologicalComparisons,
        comparisons: sideByComparisons
      };
    }
  }

  isRowExpanded(comp: any): boolean {
    return this.expandedRow && this.expandedRow.user === comp.user &&
           this.expandedRow.compared_with === comp.compared_with;
  }

  private getAllQuestionIds(userAnswers: any[], comparedAnswers: any[]): number[] {
    const questionIds = new Set<number>();

    userAnswers.forEach(answer => questionIds.add(answer.idQuestao));
    comparedAnswers.forEach(answer => questionIds.add(answer.idQuestao));

    return Array.from(questionIds).sort((a, b) => a - b);
  }

  private normalizeAnswers(answers: any[], allQuestionIds: number[]): any[] {
    const answerMap = new Map();
    answers.forEach(answer => {
      answerMap.set(answer.idQuestao, answer);
    });

    return allQuestionIds.map(questionId => {
      if (answerMap.has(questionId)) {
        return answerMap.get(questionId);
      } else {
        return {
          idQuestao: questionId,
          resposta: null,
          dataHoraResposta: null,
          skipped: true
        };
      }
    });
  }

  private createChronologicalComparison(userAnswers: any[], comparedAnswers: any[]): any[] {
    const allEvents: any[] = [];

    userAnswers.forEach(answer => {
      if (!answer.skipped) {
        allEvents.push({
          type: 'user1',
          questionId: answer.idQuestao,
          answer: answer.resposta,
          date: answer.dataHoraResposta,
          timestamp: new Date(answer.dataHoraResposta).getTime()
        });
      }
    });

    comparedAnswers.forEach(answer => {
      if (!answer.skipped) {
        allEvents.push({
          type: 'user2',
          questionId: answer.idQuestao,
          answer: answer.resposta,
          date: answer.dataHoraResposta,
          timestamp: new Date(answer.dataHoraResposta).getTime()
        });
      }
    });

    allEvents.sort((a, b) => a.timestamp - b.timestamp);

    return allEvents;
  }

  private createSideBySideComparison(userAnswers: any[], comparedAnswers: any[]): any[] {
    return userAnswers.map((userAnswer, index) => {
      const comparedAnswer = comparedAnswers[index];
      const match = !userAnswer.skipped && !comparedAnswer.skipped &&
                    userAnswer.resposta === comparedAnswer.resposta;

      return {
        questionId: userAnswer.idQuestao,
        userAnswer: userAnswer.skipped ? 'Pulou' : userAnswer.resposta,
        comparedAnswer: comparedAnswer.skipped ? 'Pulou' : comparedAnswer.resposta,
        userDate: userAnswer.dataHoraResposta,
        comparedDate: comparedAnswer.dataHoraResposta,
        match: match,
        bothSkipped: userAnswer.skipped && comparedAnswer.skipped,
        userSkipped: userAnswer.skipped,
        comparedSkipped: comparedAnswer.skipped
      };
    });
  }

  formatSeconds(seconds: number): string {
    if (seconds == null || isNaN(seconds)) return '00:00';
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  formatDuration(seconds: number): string {
    if (seconds == null || isNaN(seconds)) return '-';
    const d = Math.floor(seconds / 86400);
    const h = Math.floor((seconds % 86400) / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    if (d > 0) return `${d}d${h}h${m}m${s}s`;
    if (h > 0) return `${h}h${m}m${s}s`;
    if (m > 0) return `${m}m${s}s`;
    return `${s}s`;
  }
}