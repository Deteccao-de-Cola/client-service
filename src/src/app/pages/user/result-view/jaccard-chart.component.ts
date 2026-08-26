import { Component, OnInit } from '@angular/core';
import { ProvaService } from '../../prova/shared/prova.service';
import { ActivatedRoute } from '@angular/router';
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
  usersAnswersArray: any;
  expandedRow: any = null;
  jaccardChart: Chart | null = null;
  dlChart: Chart | null = null;
  hammingChart: Chart | null = null;
  scatterJaccardDLChart: Chart | null = null;
  rankingSuspeitosChart: Chart | null = null;
  suspicionSummaryChart: Chart | null = null;
  deliveryTimeChart: Chart | null = null;
  scatterTimeDiffJaccardChart: Chart | null = null;
  avgDeliveryByJaccardChart: Chart | null = null;
  suspicionTableData: Array<{
    userId: number;
    maxJaccard: number;
    suspiciousPairs: number;
    suspiciousPairIds: { id: number; jaccard: number }[];
    modules: string[];
    deliveryTimes: Record<string, string>;
  }> = [];
  ProvaData: any;
  provaTitulo: string;
  loading = false;
  dataLoaded = false;
  apiError: string | null = null;
  questoesCollapsed = true;
  kmeansChartImage: string | null = null;
  kmeansClusterStats: { cluster: string; size: number; avgIntraDistance: number }[] = [];
  hammingDistanceChart: Chart | null = null;

  constructor(
    private provaService: ProvaService,
    private route: ActivatedRoute
  ) {}

  chart: any;
  comparisons: any;
  storage_url = environment.PROXY_HEATMAP_URL
  heatmapImage: string | null = null;

  ngOnInit() {
    this.dataId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadDataUnified();

    this.provaService.getDataById(this.dataId).subscribe({
      next: (resp) => {
        this.provaTitulo = resp['data']?.titulo;
      },
      error: (err) => {
        console.log(err);
      }
    });

    this.provaService.collectUsersResponses(this.dataId).subscribe({
      next: (res) => {
        this.usersAnswersArray = res.data
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  recalculate() {
    this.loadDataUnified(true);
  }

  private loadDataUnified(force = false) {
    this.loading = true;
    this.apiError = null;
    this.provaService.generateUnifiedReport(this.dataId, 0.2, 'both', force).subscribe({
      next: (data) => {
        if (!data) {
          this.apiError = 'Nenhum dado retornado pela API.';
          this.loading = false;
          this.dataLoaded = true;
          return;
        }
        this.ProvaData = data['contest_info'];
        this.heatmapImage = data.heatmap_image ?? null;
        this.kmeansChartImage = data.kmeans_chart_image ?? null;
        this.kmeansClusterStats = Object.entries(data.kmeans_cluster_stats ?? {}).map(
          ([cluster, stats]: [string, any]) => ({
            cluster,
            size: stats.size,
            avgIntraDistance: stats.avg_intra_distance,
          })
        );
        this.comparisons = {
          comparison_matrix: data.comparison_matrix ?? [],
          total_collected: data.total_collected ?? 0
        };

        this.suspicionTableData = (data.suspicion_table ?? []).slice(0, 30).map((d: any) => ({
          userId: d.user_id,
          maxJaccard: d.max_jaccard,
          suspiciousPairs: d.suspicious_pairs,
          suspiciousPairIds: d.suspicious_pair_ids ?? [],
          modules: d.modules,
          deliveryTimes: d.delivery_times
        }));
        this.loading = false;
        this.dataLoaded = true;

        setTimeout(() => {
          try {
            this.generateSuspicionSummaryChart(data.comparison_matrix ?? []);
            this.generateJaccardChart();
            this.generateDLChart();
            this.generateHammingChart(data.comparison_matrix ?? []);
            this.generateHammingDistanceChart(data.comparison_matrix ?? []);
            this.generateScatterJaccardDL(data.comparison_matrix ?? []);
            this.generateRankingSuspeitos(data.comparison_matrix ?? []);
            this.generateDeliveryTimeChart(data.comparison_matrix ?? []);
            this.generateScatterTimeDiffJaccard(data.scatter_delivery_jaccard ?? []);
            this.generateAvgDeliveryByJaccardChart(data.delivery_by_jaccard_range ?? []);

          } catch (e) {
            console.error(e);
          }
        }, 50);
      },
      error: (err) => {
        console.log(err);
        this.apiError = 'Erro ao carregar os dados de comparação.';
        this.loading = false;
        this.dataLoaded = true;
      }
    })
  }

  private generateHammingChart(matrix: any[]) {
    const chartData = this.categorizeSimilarities(matrix, 'hamming_similarity');

    const canvas = document.getElementById('hammingDistributionChart') as HTMLCanvasElement;
    if (!canvas) return;

    if (this.hammingChart) {
      this.hammingChart.destroy();
    }

    this.hammingChart = new Chart(canvas, {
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
            text: 'Distribuição da Similaridade Hamming',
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

  private generateHammingDistanceChart(matrix: any[]) {
    const canvas = document.getElementById('hammingDistanceChart') as HTMLCanvasElement;
    if (!canvas) return;

    if (this.hammingDistanceChart) {
      this.hammingDistanceChart.destroy();
    }

    const distances = matrix
      .map(item => item.hamming_distance)
      .filter((d: any) => d !== null && d !== undefined);

    if (!distances.length) return;

    const maxDist = Math.max(...distances);
    const counts = new Array(maxDist + 1).fill(0);
    distances.forEach((d: number) => counts[d]++);

    this.hammingDistanceChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: counts.map((_, i) => String(i)),
        datasets: [{
          label: 'Quantidade de Pares',
          data: counts,
          backgroundColor: '#1f77b4',
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Distribuição das Distâncias de Hamming',
            font: { size: 16, weight: 'bold' }
          },
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: { display: true, text: 'Quantidade de Pares', font: { weight: 'bold' } },
            grid: { color: 'rgba(0, 0, 0, 0.1)' }
          },
          x: {
            title: { display: true, text: 'Distância (número de questões diferentes)', font: { weight: 'bold' } },
            ticks: {
              autoSkip: false,
              callback: (_value, index) => {
                const step = Math.max(1, Math.ceil((maxDist + 1) / 30));
                return index % step === 0 || index === maxDist ? index : '';
              }
            }
          }
        }
      }
    });
  }

  private generateSuspicionSummaryChart(matrix: any[]) {
    const canvas = document.getElementById('suspicionSummaryChart') as HTMLCanvasElement;
    if (!canvas || !matrix.length) return;
    if (this.suspicionSummaryChart) this.suspicionSummaryChart.destroy();

    const maxJaccardByUser = new Map<number, number>();
    matrix.forEach(item => {
      const jaccard = item.jaccard_index ?? 0;
      maxJaccardByUser.set(item.user, Math.max(maxJaccardByUser.get(item.user) ?? 0, jaccard));
      maxJaccardByUser.set(item.compared_with, Math.max(maxJaccardByUser.get(item.compared_with) ?? 0, jaccard));
    });

    const counts = { 'Não suspeitos': 0, 'Alta': 0, 'Muito alta': 0 };
    maxJaccardByUser.forEach(maxJaccard => {
      if (maxJaccard >= 0.9) counts['Muito alta']++;
      else if (maxJaccard >= 0.7) counts['Alta']++;
      else counts['Não suspeitos']++;
    });

    const dataLabelsPlugin = {
      id: 'barValueLabels',
      afterDatasetsDraw: (chart: Chart) => {
        const { ctx } = chart;
        chart.getDatasetMeta(0).data.forEach((bar: any, i: number) => {
          const value = chart.data.datasets[0].data[i] as number;
          ctx.save();
          ctx.fillStyle = '#212529';
          ctx.font = 'bold 14px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(String(value), bar.x, bar.y - 6);
          ctx.restore();
        });
      }
    };

    this.suspicionSummaryChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: Object.keys(counts),
        datasets: [{
          label: 'Quantidade de Alunos',
          data: Object.values(counts),
          backgroundColor: ['#0ca30c', '#fab219', '#d03b3b'],
          borderWidth: 0,
          borderRadius: 4
        }]
      },
      plugins: [dataLabelsPlugin],
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Estudantes com Indícios de Cola',
            font: { size: 16, weight: 'bold' }
          },
          legend: { display: false }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: { display: true, text: 'Quantidade de Alunos', font: { weight: 'bold' } },
            grid: { color: 'rgba(0, 0, 0, 0.1)' }
          },
          x: {
            title: { display: true, text: 'Nível de Suspeita', font: { weight: 'bold' } }
          }
        }
      }
    });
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
    if (!this.comparisons?.comparison_matrix) return;

    const chartData = this.categorizeSimilarities(
      this.comparisons.comparison_matrix,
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


  private generateAvgDeliveryByJaccardChart(ranges: any[]) {
    const canvas = document.getElementById('avgDeliveryByJaccardChart') as HTMLCanvasElement;
    if (!canvas || !ranges.length) return;
    if (this.avgDeliveryByJaccardChart) this.avgDeliveryByJaccardChart.destroy();

    this.avgDeliveryByJaccardChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: ranges.map(r => r.label),
        datasets: [{
          label: 'Diferença média de entrega (min)',
          data: ranges.map(r => r.avg_diff),
          backgroundColor: ['rgba(40,167,69,0.8)', 'rgba(40,167,69,0.7)', 'rgba(255,193,7,0.9)', 'rgba(255,99,132,0.8)', 'rgba(220,53,69,0.9)'],
          borderWidth: 1,
          borderRadius: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Distância Média de Entrega por Faixa de Jaccard',
            font: { size: 15, weight: 'bold' }
          },
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx: any) => `Média: ${ranges[ctx.dataIndex].avg_diff}min | ${ranges[ctx.dataIndex].count} pares`
            }
          }
        },
        scales: {
          y: { beginAtZero: true, title: { display: true, text: 'Diferença média de entrega (min)', font: { weight: 'bold' } } },
          x: { title: { display: true, text: 'Faixa de Jaccard', font: { weight: 'bold' } } }
        }
      }
    });
  }

  private generateScatterTimeDiffJaccard(scatterData: any[]) {
    const canvas = document.getElementById('scatterTimeDiffJaccardChart') as HTMLCanvasElement;
    if (!canvas || !scatterData.length) return;
    if (this.scatterTimeDiffJaccardChart) this.scatterTimeDiffJaccardChart.destroy();

    const points = scatterData.filter((x) => { return x.avg_diff < 800 && x.jaccard_index > 0.7 }).map(d => ({
      x: d.avg_diff,
      y: d.jaccard_index,
      label: `U${d.user} × U${d.compared_with}`
    }));

    const colors = points.map(p =>
      p.y === 1 && p.x < 3    ? 'rgba(220,53,69,0.85)' :
      p.y >= 0.7 && p.x < 60  ? 'rgba(255,193,7,0.9)'  : 'rgba(40,167,69,0.7)'
    );

    this.scatterTimeDiffJaccardChart = new Chart(canvas, {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Par',
            data: points,
            backgroundColor: colors as any,
            pointRadius: 5
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Diferença Média de Entrega × Jaccard',
            font: { size: 15, weight: 'bold' }
          },
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx: any) => {
                const p = points[ctx.dataIndex];
                return `${p.label} — diff: ${p.x}min | J: ${p.y.toFixed(4)}`;
              }
            }
          }
        },
        scales: {
          x: {
            title: { display: true, text: 'Diferença média de entrega (min)', font: { weight: 'bold' } },
            beginAtZero: true,
            max: 60
          },
          y: {
            min: 0.7, max: 1,
            title: { display: true, text: 'Índice de Jaccard', font: { weight: 'bold' } }
          }
        }
      }
    });
  }

  private generateDeliveryTimeChart(matrix: any[]) {
    const canvas = document.getElementById('deliveryTimeChart') as HTMLCanvasElement;
    if (!canvas || !matrix.length) return;
    if (this.deliveryTimeChart) this.deliveryTimeChart.destroy();

    const moduleColors: Record<string, string> = {
      'COD': 'rgba(54,162,235,0.85)',
      'MAT': 'rgba(255,99,132,0.85)',
      'HUM': 'rgba(255,193,7,0.95)',
      'CN':  'rgba(40,167,69,0.85)',
    };

    // collect all pairs and their diff per module
    const pairDiffs: { pairLabel: string; jaccard: number; diffs: Record<string, number> }[] = [];

    matrix.slice(0, 7).forEach(comp => {
      const diffs: Record<string, number> = {};
      comp.user_aplicacoes?.forEach((ua: any) => {
        const ca = comp.compared_aplicacoes?.find((c: any) => c.tipoProva === ua.tipoProva);
        if (!ca) return;
        const diff = Math.abs(new Date(ua.dataHoraFim).getTime() - new Date(ca.dataHoraFim).getTime()) / 60000;
        diffs[ua.tipoProva] = parseFloat(diff.toFixed(1));
      });
      if (Object.keys(diffs).length > 0) {
        pairDiffs.push({ pairLabel: `U${comp.user} × U${comp.compared_with}`, jaccard: comp.jaccard_index, diffs });
      }
    });

    const labels = pairDiffs.map(p => p.pairLabel);
    const modules = [...new Set(pairDiffs.flatMap(p => Object.keys(p.diffs)))];

    const datasets = modules.map(mod => ({
      label: mod,
      data: pairDiffs.map(p => p.diffs[mod] ?? null),
      backgroundColor: moduleColors[mod] ?? 'rgba(150,150,150,0.85)',
      borderRadius: 3,
    }));

    this.deliveryTimeChart = new Chart(canvas, {
      type: 'bar',
      data: { labels, datasets },
      options: {
        indexAxis: 'y' as const,
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Diferença de Horário de Entrega por Par — Top 7 Suspeitos (minutos)',
            font: { size: 15, weight: 'bold' }
          },
          tooltip: {
            callbacks: {
              label: (ctx: any) => {
                const pair = pairDiffs[ctx.dataIndex];
                const val = ctx.parsed.x;
                const diffStr = val < 1 ? `${Math.round(val * 60)}s` : `${val.toFixed(1)}min`;
                return `${ctx.dataset.label}: ${diffStr} | J: ${pair?.jaccard?.toFixed(2)}`;
              }
            }
          },
          legend: { display: true }
        },
        scales: {
          x: {
            beginAtZero: true,
            title: { display: true, text: 'Diferença (minutos)', font: { size: 14, weight: 'bold' } },
            ticks: { font: { size: 13 } }
          },
          y: {
            ticks: { font: { size: 13 } }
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

    return Array.from(questionIds);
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

  private generateScatterJaccardDL(matrix: any[]) {
    const canvas = document.getElementById('scatterJaccardDLChart') as HTMLCanvasElement;
    if (!canvas || !matrix.length) return;
    if (this.scatterJaccardDLChart) this.scatterJaccardDLChart.destroy();

    const points = matrix.map(item => ({ x: item.jaccard_index, y: item.dl_similarity }));
    const labels = matrix.map(item => `${item.user} vs ${item.compared_with}`);
    const colors = points.map(p =>
      p.x >= 0.7 && p.y >= 0.7 ? 'rgba(220,53,69,0.8)' :
      p.x >= 0.5 || p.y >= 0.5 ? 'rgba(255,193,7,0.9)' : 'rgba(40,167,69,0.7)'
    );

    this.scatterJaccardDLChart = new Chart(canvas, {
      type: 'scatter',
      data: { datasets: [{ label: 'Par', data: points, backgroundColor: colors as any, pointRadius: 6 }] },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: {
          title: { display: true, text: 'Jaccard × Damerau-Levenshtein', font: { size: 15, weight: 'bold' } },
          legend: { display: false },
          tooltip: { callbacks: { label: (ctx) => `${labels[ctx.dataIndex]} — J: ${points[ctx.dataIndex].x.toFixed(3)}, DL: ${points[ctx.dataIndex].y.toFixed(3)}` } }
        },
        scales: {
          x: { min: 0, max: 1, title: { display: true, text: 'Índice Jaccard', font: { weight: 'bold' } } },
          y: { min: 0, max: 1, title: { display: true, text: 'Similaridade DL', font: { weight: 'bold' } } }
        }
      }
    });
  }

  private generateRankingSuspeitos(matrix: any[]) {
    const canvas = document.getElementById('rankingSuspeitosChart') as HTMLCanvasElement;
    if (!canvas || !matrix.length) return;
    if (this.rankingSuspeitosChart) this.rankingSuspeitosChart.destroy();

    const maxSim = new Map<number, number>();
    matrix.forEach(item => {
      maxSim.set(item.user, Math.max(maxSim.get(item.user) ?? 0, item.jaccard_index));
      maxSim.set(item.compared_with, Math.max(maxSim.get(item.compared_with) ?? 0, item.jaccard_index));
    });

    const sorted = Array.from(maxSim.entries()).sort((a, b) => b[1] - a[1]).slice(0, 30);
    const colors = sorted.map(([, v]) => v >= 0.7 ? 'rgba(220,53,69,0.8)' : v >= 0.5 ? 'rgba(255,193,7,0.9)' : 'rgba(40,167,69,0.7)');

    this.rankingSuspeitosChart = new Chart(canvas, {
      type: 'bar',
      data: {
        labels: sorted.map(([id]) => `Usuário ${id}`),
        datasets: [{ label: 'Maior Jaccard', data: sorted.map(([, v]) => parseFloat(v.toFixed(4))), backgroundColor: colors, borderWidth: 1 }]
      },
      options: {
        indexAxis: 'y' as const, responsive: true, maintainAspectRatio: false,
        plugins: {
          title: { display: true, text: 'Ranking de Suspeitos — Maior Jaccard por Usuário', font: { size: 15, weight: 'bold' } },
          legend: { display: false }
        },
        scales: { x: { min: 0, max: 1, title: { display: true, text: 'Índice Jaccard máximo', font: { weight: 'bold' } } } }
      }
    });
  }

  get totalAlunosResponderam(): number {
    return this.usersAnswersArray ? Object.keys(this.usersAnswersArray).length : 0;
  }

  get hasTimeData(): boolean {
    return this.comparisons?.comparison_matrix?.some((c: any) => c.user_1_avarage_time != null) ?? false;
  }

  formatAplicacoes(aplicacoes: any[]): string {
    if (!aplicacoes?.length) return '-';
    return aplicacoes.map(a => {
      const date = new Date(a.dataHoraFim);
      const formatted = date.toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' });
      return `${a.tipoProva}: ${formatted}`;
    }).join(' | ');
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
