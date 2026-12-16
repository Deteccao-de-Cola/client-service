import { Component, OnInit, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';
import Swal from 'sweetalert2';
import { ProvaService } from '../shared/prova.service';
import { QuestaoService } from '../../questao/shared/questao.service';
import { UsersService } from '../../user/shared/user.service';

interface DashboardStats {
  totalProvas: number;
  totalQuestoes: number;
  provasDisponiveis: number;
  totalUsers: number; 
  loading: boolean;
}

@Component({
  selector: 'app-dashboard-prova',
  templateUrl: './dashboard-prova.component.html',
  styleUrls: ['./dashboard-prova.component.scss']
})
export class DashboardProvaComponent implements OnInit {
  stats: DashboardStats = {
    totalProvas: 0,
    totalQuestoes: 0,
    provasDisponiveis: 0,
    totalUsers: 0,
    loading: true
  };

  permissions: string[] = [];
  entregaJaccardLoading = true;
  entregaJaccardRecalculando = false;
  entregaJaccardCalculadoEm: string | null = null;
  entregaJaccardTabela: {
    faixaTempo: string;
    limiar: number;
    totalPares: number;
    paresAcimaDoLimiar: number;
    percentual: number;
  }[] = [];
  histogramaEntregaTotal = 0;
  histogramaEntregaForaDaJanela = 0;
  histogramaEntregaPorFaixa: { [faixa: string]: { bins: string[]; contagem: number[]; totalEntregas: number } } = {};
  histogramaFaixaSelecionada = '__todas__';
  histogramaFaixasDisponiveis: string[] = [];

  permutacaoLoading = false;
  permutacaoRodada = false;
  permutacaoResultados: {
    faixaTempo: string;
    limiar: number;
    observado: { totalPares: number; acimaDoLimiar: number; taxa: number | null };
    nulo: { mediaTaxa: number | null; desvioPadraoTaxa: number | null; permutacoesValidas: number };
    pValor: number | null;
  }[] = [];

  hammingGeralLoading = true;
  hammingGeralProvas = 0;
  hammingGeralTotalPares = 0;

  // parâmetros do gráfico Entrega × Hamming, ligados aos controles da tela
  filtroMaxHamming = 15;      // até quantas questões diferentes
  filtroMaxMinutos = 60;      // até quantos minutos de diferença na entrega
  filtroDestaqueMinutos = 3;  // idênticos abaixo disso ficam em vermelho

  // parâmetros do gráfico Entrega × Jaccard, com controles próprios
  filtroMinJaccard = 0.7;            // a partir de qual índice de Jaccard
  filtroMaxMinutosJaccard = 60;      // até quantos minutos de diferença na entrega
  filtroDestaqueMinutosJaccard = 3;  // idênticos abaixo disso ficam em vermelho

  private paresAnaliseGeral: { hamming_distance: number | null; jaccard_index: number | null; diff_entrega_segundos: number | null }[] = [];

  constructor(
    private provaService: ProvaService,
    private questaoService: QuestaoService,
    public userService: UsersService,
  ) {}

  ngOnInit(): void {
    this.permissions = JSON.parse(localStorage.getItem('permissions') || '[]');
    this.loadDashboardStats();

    if (this.hasPermission('read prova')) {
      this.loadEntregaJaccardAnalytics();
      this.loadAnaliseGeral();
    }
  }

  hasPermission(permission: string): boolean {
    return this.permissions.includes(permission);
  }

  loadDashboardStats(): void {
    this.stats.loading = true;

    if (this.hasPermission('read prova')) {
      this.provaService.getAll().subscribe({
        next: (provas) => {
          this.stats.totalProvas = provas['meta'].total || 0;
          this.checkLoadingComplete();
        },
        error: (err) => {
          console.error('Erro ao carregar provas:', err);
          this.stats.totalProvas = 0;
          this.checkLoadingComplete();
        }
      });
    } else {
      this.checkLoadingComplete();
    }

    if (this.hasPermission('read questao')) {
      this.questaoService.getAll().subscribe({
        next: (questoes) => {
          this.stats.totalQuestoes = questoes['meta'].total || 0;
          this.checkLoadingComplete();
        },
        error: (err) => {
          console.error('Erro ao carregar questões:', err);
          this.stats.totalQuestoes = 0;
          this.checkLoadingComplete();
        }
      });

      this.userService.getQuestionsPerArea().subscribe({
        next: (resp) => this.renderAreaChart(resp.data),
        error: () => {}
      });
    } else {
      this.checkLoadingComplete();
    }

    if (this.hasPermission('read usuario')) {
      this.userService.listAll(1, '', 'name', '', '').subscribe(
        (resp) => {
          this.stats.totalUsers = resp?.meta?.total;
          this.checkLoadingComplete();
      });

      this.userService.getUsersPerRole().subscribe({
        next: (resp) => this.renderRolesChart(resp.data),
        error: () => {}
      });
    } else {
      this.checkLoadingComplete();
    }
  }

  private rolesChart: Chart<'doughnut', number[], string>;
  private areaChart: Chart<'doughnut', number[], string>;
  private entregaJaccardChart: Chart;
  private histogramaEntregaChart: Chart;
  private hammingGeralChart: Chart;
  private jaccardGeralChart: Chart;
  private jaccardZoomChart: Chart;
  private tempoGeralChart: Chart;
  private tempoZoomChart: Chart;
  private faixasTempoChart: Chart;
  private tempoHammingChart: Chart;
  private tempoJaccardChart: Chart;

  loadEntregaJaccardAnalytics(force = false): void {
    this.entregaJaccardLoading = !force;
    this.entregaJaccardRecalculando = force;

    this.provaService.getEntregaJaccardAnalytics(force).subscribe({
      next: (data) => {
        this.entregaJaccardCalculadoEm = data.calculadoEm || null;
        this.entregaJaccardTabela = data.tabela || [];
        this.renderEntregaJaccardChart(data);
        if (data.histogramaEntrega) {
          this.histogramaEntregaPorFaixa = {
            __todas__: data.histogramaEntrega,
            ...(data.histogramaEntregaPorFaixa || {}),
          };
          this.histogramaFaixasDisponiveis = data.faixasTempo || [];
          this.histogramaFaixaSelecionada = '__todas__';
          this.atualizarHistogramaSelecionado();
        }
        this.entregaJaccardLoading = false;
        this.entregaJaccardRecalculando = false;
      },
      error: () => {
        this.entregaJaccardLoading = false;
        this.entregaJaccardRecalculando = false;
        Swal.fire({
          icon: 'error',
          title: 'Erro ao carregar dados',
          text: 'Não foi possível obter a relação entre tempo de entrega e Índice de Jaccard.',
        });
      }
    });
  }

  recalcularEntregaJaccard(): void {
    this.loadEntregaJaccardAnalytics(true);
  }

  onHistogramaFaixaChange(): void {
    this.atualizarHistogramaSelecionado();
  }

  private atualizarHistogramaSelecionado(): void {
    const dados = this.histogramaEntregaPorFaixa[this.histogramaFaixaSelecionada];
    if (!dados) return;

    this.histogramaEntregaTotal = dados.totalEntregas;
    this.histogramaEntregaForaDaJanela =
      this.histogramaFaixaSelecionada === '__todas__' ? (dados as any).foraDaJanela || 0 : 0;
    this.renderHistogramaEntregaChart(dados);
  }

  rodarTestePermutacao(force = false): void {
    this.permutacaoLoading = true;

    this.provaService.getTestePermutacaoEntregaJaccard(force, 2000).subscribe({
      next: (data) => {
        this.permutacaoResultados = data.resultados || [];
        this.permutacaoRodada = true;
        this.permutacaoLoading = false;
      },
      error: () => {
        this.permutacaoLoading = false;
        Swal.fire({
          icon: 'error',
          title: 'Erro ao rodar teste de permutação',
          text: 'Não foi possível calcular a distribuição nula.',
        });
      }
    });
  }

  loadAnaliseGeral(): void {
    this.hammingGeralLoading = true;

    this.provaService.getAnaliseGeral().subscribe({
      next: (data) => {
        this.hammingGeralProvas = data.provas_analisadas;
        this.hammingGeralTotalPares = data.total_pares;
        this.paresAnaliseGeral = data.pares;
        this.renderHammingGeralChart(data.pares);
        this.renderJaccardGeralChart(data.pares);
        this.renderJaccardZoomChart(data.pares);
        this.renderFaixasTempoChart(data.pares);
        this.renderTempoHammingChart(data.pares);
        this.renderTempoJaccardChart(data.pares);
        this.hammingGeralLoading = false;
      },
      error: () => {
        this.hammingGeralLoading = false;
        Swal.fire({
          icon: 'error',
          title: 'Erro ao carregar dados',
          text: 'Não foi possível obter a distribuição das distâncias de Hamming de todas as provas.',
        });
      }
    });
  }

  // uma cor categórica por limiar (só 2 séries, fácil de manter distintas)
  private static readonly CORES_LIMIAR: { [key: string]: string } = {
    '0.9': '#2a78d6',   // azul
    '0.98': '#e74c3c',  // vermelho
  };

  // pares com mais de 24 h entre as entregas ficam fora da média de tempo
  private static readonly UM_DIA_EM_SEGUNDOS = 24 * 60 * 60;

  renderEntregaJaccardChart(data: {
    faixasTempo: string[];
    totaisPorFaixa: number[];
    series: {
      limiar: number;
      label: string;
      percentuais: number[];
      acimaDoLimiar: number[];
      taxaGeral: number;
    }[];
  }) {
    if (this.entregaJaccardChart) this.entregaJaccardChart.destroy();

    const totaisPorFaixa = data.totaisPorFaixa;
    const datasets: any[] = [];

    data.series.forEach((serie) => {
      const cor = DashboardProvaComponent.CORES_LIMIAR[String(serie.limiar)] || '#5e72e4';

      datasets.push({
        type: 'bar',
        label: serie.label,
        data: serie.percentuais,
        acimaDoLimiar: serie.acimaDoLimiar, // usado só no tooltip, não é um campo padrão do Chart.js
        backgroundColor: cor,
        borderColor: 'rgba(0, 0, 0, 0.15)',
        borderWidth: 1,
        borderRadius: { topLeft: 4, topRight: 4, bottomLeft: 0, bottomRight: 0 },
        maxBarThickness: 32,
        order: 2,
      });

      datasets.push({
        type: 'line',
        label: `${serie.label} — média geral (${serie.taxaGeral}%)`,
        data: data.faixasTempo.map(() => serie.taxaGeral),
        borderColor: cor,
        borderDash: [6, 4],
        borderWidth: 2,
        pointRadius: 0,
        fill: false,
        order: 1,
      });
    });

    this.entregaJaccardChart = new Chart('entregaJaccardChart', {
      type: 'bar',
      data: {
        labels: data.faixasTempo,
        datasets,
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            ticks: { callback: (value) => value + '%' },
            grid: { color: '#e1e0d9' },
          },
          x: {
            grid: { display: false },
          },
        },
        plugins: {
          legend: { position: 'top' },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const dataset = ctx.dataset as any;
                if (dataset.type === 'line') {
                  return dataset.label;
                }
                const acima = dataset.acimaDoLimiar?.[ctx.dataIndex];
                const total = totaisPorFaixa[ctx.dataIndex];
                return `${dataset.label}: ${acima}/${total} (${ctx.parsed.y}%)`;
              },
            },
          },
        },
      },
    });
  }

  renderHistogramaEntregaChart(data: { bins: string[]; contagem: number[]; totalEntregas: number }) {
    if (this.histogramaEntregaChart) this.histogramaEntregaChart.destroy();

    this.histogramaEntregaChart = new Chart('histogramaEntregaChart', {
      type: 'bar',
      data: {
        labels: data.bins,
        datasets: [{
          label: 'Entregas',
          data: data.contagem,
          backgroundColor: '#2a78d6',
          borderColor: 'rgba(0, 0, 0, 0.15)',
          borderWidth: 1,
          borderRadius: { topLeft: 4, topRight: 4, bottomLeft: 0, bottomRight: 0 },
          maxBarThickness: 40,
        }],
      },
      options: {
        responsive: true,
        scales: {
          y: {
            beginAtZero: true,
            grid: { color: '#e1e0d9' },
          },
          x: {
            grid: { display: false },
          },
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const total = data.totalEntregas;
                const pct = total > 0 ? ((ctx.parsed.y / total) * 100).toFixed(1) : '0';
                return `${ctx.parsed.y}/${total} entregas (${pct}%)`;
              },
            },
          },
        },
      },
    });
  }

  renderHammingGeralChart(pares: { hamming_distance: number | null }[]) {
    if (this.hammingGeralChart) this.hammingGeralChart.destroy();

    const distances = pares
      .map(par => par.hamming_distance)
      .filter((d: any) => d !== null && d !== undefined);

    if (!distances.length) return;

    // Math.max(...distances) estoura com 128 mil itens; o laço não tem limite
    let maxDist = 0;
    for (const d of distances) {
      if (d > maxDist) {
        maxDist = d;
      }
    }

    const counts = new Array(maxDist + 1).fill(0);
    distances.forEach((d: number) => counts[d]++);

    this.hammingGeralChart = new Chart('hammingGeralChart', {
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
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const quantidade = counts[ctx.dataIndex];
                const percentual = (quantidade / distances.length * 100).toFixed(2).replace('.', ',');
                return `${quantidade.toLocaleString('pt-BR')} pares (${percentual}% do total)`;
              }
            }
          }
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

  renderJaccardGeralChart(pares: { jaccard_index: number | null; diff_entrega_segundos: number | null }[]) {
    if (this.jaccardGeralChart) this.jaccardGeralChart.destroy();

    const labels = ['0,0–0,1', '0,1–0,2', '0,2–0,3', '0,3–0,4', '0,4–0,5',
                    '0,5–0,6', '0,6–0,7', '0,7–0,8', '0,8–0,9', '0,9–1,0'];

    // uma faixa a cada 0,1; o 1,0 entra na última (0,9 a 1,0)
    const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    // para a média do tempo entre as entregas de cada faixa
    const somaTempo = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const paresComTempo = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    for (const par of pares) {
      const j = par.jaccard_index;
      if (j === null || j === undefined) continue;

      let faixa: number;
      if (j < 0.1) faixa = 0;
      else if (j < 0.2) faixa = 1;
      else if (j < 0.3) faixa = 2;
      else if (j < 0.4) faixa = 3;
      else if (j < 0.5) faixa = 4;
      else if (j < 0.6) faixa = 5;
      else if (j < 0.7) faixa = 6;
      else if (j < 0.8) faixa = 7;
      else if (j < 0.9) faixa = 8;
      else faixa = 9;

      counts[faixa]++;

      // pares com mais de 24 h entre as entregas não fizeram a prova na mesma sessão
      const tempo = par.diff_entrega_segundos;
      if (tempo !== null && tempo !== undefined && tempo <= 30000/*DashboardProvaComponent.UM_DIA_EM_SEGUNDOS*/) {
        somaTempo[faixa] += tempo;
        paresComTempo[faixa]++;
      }
    }

    // o gráfico mostra a parcela de cada faixa no total de pares com Jaccard
    const totalPares = counts.reduce((soma, n) => soma + n, 0);
    const percentuais = counts.map(n => totalPares > 0 ? n / totalPares * 100 : 0);

    this.jaccardGeralChart = new Chart('jaccardGeralChart', {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Percentual de Pares',
          data: percentuais,
          borderColor: '#1f77b4',
          backgroundColor: '#1f77b4',
          borderWidth: 2,
          pointRadius: 4,
          cubicInterpolationMode: 'monotone', // curva que nunca passa dos pontos
          fill: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Distribuição do Índice de Jaccard',
            font: { size: 16, weight: 'bold' }
          },
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => {
                const percentual = percentuais[ctx.dataIndex].toFixed(2).replace('.', ',');
                return `${percentual}% dos pares (${counts[ctx.dataIndex].toLocaleString('pt-BR')} pares)`;
              }
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: { display: true, text: 'Percentual de Pares (%)', font: { weight: 'bold' } },
            ticks: { callback: (valor) => `${valor}%` },
            grid: { color: 'rgba(0, 0, 0, 0.1)' }
          },
          x: {
            title: { display: true, text: 'Índice de Jaccard (faixas de 0,1)', font: { weight: 'bold' } }
          }
        }
      }
    });

    if (this.tempoGeralChart) this.tempoGeralChart.destroy();
    this.tempoGeralChart = this.renderTempoPorFaixaChart(
      'tempoGeralChart', 'Tempo médio entre as entregas, por faixa de Jaccard',
      labels, somaTempo, paresComTempo
    );
  }

  renderJaccardZoomChart(pares: { jaccard_index: number | null; diff_entrega_segundos: number | null }[]) {
    if (this.jaccardZoomChart) this.jaccardZoomChart.destroy();

    const labels = ['0,90–0,91', '0,91–0,92', '0,92–0,93', '0,93–0,94', '0,94–0,95',
                    '0,95–0,96', '0,96–0,97', '0,97–0,98', '0,98–0,99', '0,99–1,00'];

    // só pares com Jaccard >= 0,9, em faixas de 0,01; o 1,0 entra na última (0,99 a 1,00)
    const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    // para a média do tempo entre as entregas de cada faixa
    const somaTempo = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];
    const paresComTempo = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0];

    for (const par of pares) {
      const j = par.jaccard_index;
      if (j === null || j === undefined) continue;
      if (j < 0.9) continue;

      let faixa: number;
      if (j < 0.91) faixa = 0;
      else if (j < 0.92) faixa = 1;
      else if (j < 0.93) faixa = 2;
      else if (j < 0.94) faixa = 3;
      else if (j < 0.95) faixa = 4;
      else if (j < 0.96) faixa = 5;
      else if (j < 0.97) faixa = 6;
      else if (j < 0.98) faixa = 7;
      else if (j < 0.99) faixa = 8;
      else faixa = 9;

      counts[faixa]++;

      // Remove pares com mais de 24h de distância
      const tempo = par.diff_entrega_segundos;
      if (tempo !== null && tempo !== undefined && tempo <= 30000 /*DashboardProvaComponent.UM_DIA_EM_SEGUNDOS*/) {
        somaTempo[faixa] += tempo;
        paresComTempo[faixa]++;
      }
    }

    this.jaccardZoomChart = new Chart('jaccardZoomChart', {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Quantidade de Pares',
          data: counts,
          borderColor: '#1f77b4',
          backgroundColor: '#1f77b4',
          borderWidth: 2,
          pointRadius: 4,
          cubicInterpolationMode: 'monotone', // curva que nunca passa dos pontos
          fill: false
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Índice de Jaccard entre 0,9 e 1,0',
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
            title: { display: true, text: 'Índice de Jaccard (faixas de 0,01)', font: { weight: 'bold' } }
          }
        }
      }
    });

    if (this.tempoZoomChart) this.tempoZoomChart.destroy();
    this.tempoZoomChart = this.renderTempoPorFaixaChart(
      'tempoZoomChart', 'Tempo médio entre as entregas, Jaccard entre 0,9 e 1,0',
      labels, somaTempo, paresComTempo
    );
  }

  renderFaixasTempoChart(pares: { jaccard_index: number | null; diff_entrega_segundos: number | null }[]) {
    if (this.faixasTempoChart) this.faixasTempoChart.destroy();

    const nomesFaixas = ['0–15 s', '15–30 s', '30–60 s', '1–3 min', '3–5 min', '5–10 min', '10–30 min', '30 min–1 h'];
    // intervalos de Jaccard que não se repetem: cada par entra em um só (ou em nenhum, se J < 0,90)
    const nomesIntervalos = ['0,90 a 0,95', '0,95 a 0,97', '0,97 a 0,98', '0,98 a 1,0 (idênticos)'];
    // uma cor por intervalo, na ordem fixa da paleta categórica (validada)
    const cores = ['#2a78d6', '#eb6834', '#1baf7a', '#eda100'];

    // quantos pares caíram em cada faixa de tempo
    const totalPorFaixa = [0, 0, 0, 0, 0, 0, 0, 0];
    // noIntervalo[i][f]: pares da faixa de tempo f cujo Jaccard está no intervalo i
    const noIntervalo = [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0, 0],
    ];

    for (const par of pares) {
      const tempo = par.diff_entrega_segundos;
      const j = par.jaccard_index;
      if (tempo === null || tempo === undefined || j === null || j === undefined) continue;
      if (tempo >= 3600) continue; // mais de 1 h fica fora deste gráfico

      let faixa: number;
      if (tempo < 15) faixa = 0;
      else if (tempo < 30) faixa = 1;
      else if (tempo < 60) faixa = 2;
      else if (tempo < 180) faixa = 3;
      else if (tempo < 300) faixa = 4;
      else if (tempo < 600) faixa = 5;
      else if (tempo < 1800) faixa = 6;
      else faixa = 7;

      totalPorFaixa[faixa]++;

      // ifs encadeados: o par entra em um intervalo só, então nenhum par é contado duas vezes
      if (j >= 0.98) noIntervalo[3][faixa]++;
      else if (j >= 0.97) noIntervalo[2][faixa]++;
      else if (j >= 0.95) noIntervalo[1][faixa]++;
      else if (j >= 0.90) noIntervalo[0][faixa]++;
    }

    // rótulo de duas linhas: nome da faixa e quantos pares ela tem
    const labels: string[][] = [];
    for (let f = 0; f < nomesFaixas.length; f++) {
      labels.push([nomesFaixas[f], totalPorFaixa[f] + ' pares']);
    }

    // uma fatia por intervalo, em % dos pares da faixa; empilhadas, somam o % com J >= 0,90
    const datasets: any[] = [];
    for (let i = 0; i < nomesIntervalos.length; i++) {
      const percentuais: (number | null)[] = [];
      for (let f = 0; f < nomesFaixas.length; f++) {
        if (totalPorFaixa[f] > 0) {
          percentuais.push(Math.round(noIntervalo[i][f] / totalPorFaixa[f] * 1000) / 10);
        } else {
          percentuais.push(null);
        }
      }
      datasets.push({
        label: 'Jaccard ' + nomesIntervalos[i],
        data: percentuais,
        backgroundColor: cores[i],
        borderColor: '#ffffff',                               // linha branca separando as fatias
        borderWidth: { top: 2, right: 0, bottom: 0, left: 0 },
        borderRadius: 4,                                      // empilhado: só arredonda o topo da pilha
        barPercentage: 0.6,
      });
    }

    this.faixasTempoChart = new Chart('faixasTempoChart', {
      type: 'bar',
      data: { labels: labels, datasets: datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index' }, // o tooltip mostra todas as fatias da barra de uma vez
        plugins: {
          title: {
            display: true,
            text: 'Pares com Jaccard ≥ 0,90, por diferença no horário de entrega (até 1 h)',
            font: { size: 16, weight: 'bold' }
          },
          legend: { position: 'top' },
          tooltip: {
            callbacks: {
              title: (itens) => `${nomesFaixas[itens[0].dataIndex]} (${totalPorFaixa[itens[0].dataIndex]} pares)`,
              label: (ctx) => `${ctx.dataset.label}: ${noIntervalo[ctx.datasetIndex][ctx.dataIndex]} pares (${ctx.parsed.y}%)`,
              footer: (itens) => {
                const f = itens[0].dataIndex;
                const acima = noIntervalo[0][f] + noIntervalo[1][f] + noIntervalo[2][f] + noIntervalo[3][f];
                const pct = totalPorFaixa[f] > 0 ? Math.round(acima / totalPorFaixa[f] * 1000) / 10 : 0;
                return `Total com Jaccard ≥ 0,90: ${acima} de ${totalPorFaixa[f]} pares (${pct}%)`;
              }
            }
          }
        },
        scales: {
          y: {
            stacked: true,
            beginAtZero: true,
            title: { display: true, text: '% dos pares da faixa', font: { weight: 'bold' } },
            ticks: { callback: (value) => value + '%' },
            grid: { color: 'rgba(0, 0, 0, 0.1)' }
          },
          x: {
            stacked: true,
            title: { display: true, text: 'Diferença entre as entregas', font: { weight: 'bold' } },
            grid: { display: false }
          }
        }
      }
    });
  }

  atualizarTempoHamming(): void {
    this.renderTempoHammingChart(this.paresAnaliseGeral);
  }

  renderTempoHammingChart(pares: { hamming_distance: number | null; diff_entrega_segundos: number | null }[]) {
    if (this.tempoHammingChart) this.tempoHammingChart.destroy();

    // recorte definido pelos controles da tela (questões diferentes e minutos)
    const pontos: { x: number; y: number }[] = [];
    const identicosRapidos: { x: number; y: number }[] = [];

    for (const par of pares) {
      const h = par.hamming_distance;
      const tempo = par.diff_entrega_segundos;
      if (h === null || h === undefined || tempo === null || tempo === undefined) continue;
      if (h > this.filtroMaxHamming) continue;
      if (tempo > this.filtroMaxMinutos * 60) continue;

      const ponto = { x: Math.round(tempo / 60 * 10) / 10, y: h }; // minutos, com 1 casa
      // destaque: respostas idênticas e entrega mais rápida que o limite do controle
      if (h === 0 && tempo < this.filtroDestaqueMinutos * 60) {
        identicosRapidos.push(ponto);
      } else {
        pontos.push(ponto);
      }
    }

    this.tempoHammingChart = new Chart('tempoHammingChart', {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Pares',
            data: pontos,
            backgroundColor: 'rgba(42, 120, 214, 0.5)', // azul semitransparente: onde acumula, escurece
            pointRadius: 3,
            clip: false,
            order: 1
          },
          {
            label: 'Idênticos com menos de ' + this.filtroDestaqueMinutos + ' min',
            data: identicosRapidos,
            backgroundColor: 'rgba(220, 53, 69, 0.85)', // o mesmo vermelho do gráfico de cada prova
            pointRadius: 5,
            clip: false,
            order: 0 // desenhado por cima dos azuis
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false, // redesenha a cada movimento do controle sem piscar
        plugins: {
          title: {
            display: true,
            text: 'Diferença Média de Entrega × Hamming',
            font: { size: 16, weight: 'bold' }
          },
          legend: { position: 'top' },
          tooltip: {
            callbacks: {
              label: (ctx: any) => `diferença: ${ctx.parsed.x} min | Hamming: ${ctx.parsed.y} questões`
            }
          }
        },
        scales: {
          x: {
            title: { display: true, text: 'Diferença média de entrega (min)', font: { weight: 'bold' } },
            min: 0,
            max: this.filtroMaxMinutos
          },
          y: {
            title: { display: true, text: 'Distância de Hamming (questões diferentes)', font: { weight: 'bold' } },
            min: 0,
            max: this.filtroMaxHamming,
            ticks: { stepSize: 1 }
          }
        }
      }
    });
  }

  atualizarTempoJaccard(): void {
    this.renderTempoJaccardChart(this.paresAnaliseGeral);
  }

  renderTempoJaccardChart(pares: { jaccard_index: number | null; diff_entrega_segundos: number | null }[]) {
    if (this.tempoJaccardChart) this.tempoJaccardChart.destroy();

    // recorte definido pelos controles da tela (Jaccard mínimo e minutos)
    const pontos: { x: number; y: number }[] = [];
    const identicosRapidos: { x: number; y: number }[] = [];

    for (const par of pares) {
      const j = par.jaccard_index;
      const tempo = par.diff_entrega_segundos;
      if (j === null || j === undefined || tempo === null || tempo === undefined) continue;
      if (j < this.filtroMinJaccard) continue;
      if (tempo > this.filtroMaxMinutosJaccard * 60) continue;

      const ponto = { x: Math.round(tempo / 60 * 10) / 10, y: j }; // minutos, com 1 casa
      // destaque: respostas idênticas (Jaccard = 1) e entrega mais rápida que o limite do controle
      if (j === 1 && tempo < this.filtroDestaqueMinutosJaccard * 60) {
        identicosRapidos.push(ponto);
      } else {
        pontos.push(ponto);
      }
    }

    this.tempoJaccardChart = new Chart('tempoJaccardChart', {
      type: 'scatter',
      data: {
        datasets: [
          {
            label: 'Pares',
            data: pontos,
            backgroundColor: 'rgba(42, 120, 214, 0.5)',
            pointRadius: 3,
            clip: false,
            order: 1
          },
          {
            label: 'Idênticos com menos de ' + this.filtroDestaqueMinutosJaccard + ' min',
            data: identicosRapidos,
            backgroundColor: 'rgba(220, 53, 69, 0.85)',
            pointRadius: 5,
            clip: false,
            order: 0 // desenhado por cima dos azuis
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        animation: false,
        plugins: {
          title: {
            display: true,
            text: 'Diferença Média de Entrega × Jaccard',
            font: { size: 16, weight: 'bold' }
          },
          legend: { position: 'top' },
          tooltip: {
            callbacks: {
              label: (ctx: any) => `diferença: ${ctx.parsed.x} min | Jaccard: ${ctx.parsed.y.toFixed(3)}`
            }
          }
        },
        scales: {
          x: {
            title: { display: true, text: 'Diferença média de entrega (min)', font: { weight: 'bold' } },
            min: 0,
            max: this.filtroMaxMinutosJaccard
          },
          y: {
            title: { display: true, text: 'Índice de Jaccard', font: { weight: 'bold' } },
            min: this.filtroMinJaccard,
            max: 1
          }
        }
      }
    });
  }

  // barras com o tempo médio entre as entregas (em minutos) de cada faixa de Jaccard
  private renderTempoPorFaixaChart(
    canvasId: string,
    titulo: string,
    labels: string[],
    somaTempo: number[],
    paresComTempo: number[]
  ): Chart {
    // média em minutos; faixa sem pares fica null e aparece sem barra
    const mediasMinutos: (number | null)[] = [];
    for (let faixa = 0; faixa < labels.length; faixa++) {
      if (paresComTempo[faixa] > 0) {
        mediasMinutos.push(Math.round(somaTempo[faixa] / paresComTempo[faixa] / 60));
      } else {
        mediasMinutos.push(null);
      }
    }

    return new Chart(canvasId, {
      type: 'bar',
      data: {
        labels: labels,
        datasets: [{
          label: 'Tempo médio (min)',
          data: mediasMinutos,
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
            text: titulo,
            font: { size: 16, weight: 'bold' }
          },
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (ctx) => `${ctx.parsed.y} min (média de ${paresComTempo[ctx.dataIndex]} pares)`
            }
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: { display: true, text: 'Tempo médio entre as entregas (min)', font: { weight: 'bold' } },
            grid: { color: 'rgba(0, 0, 0, 0.1)' }
          },
          x: {
            title: { display: true, text: 'Índice de Jaccard', font: { weight: 'bold' } }
          }
        }
      }
    });
  }

  renderRolesChart(data: { role: string; total: number }[]) {
    if (this.rolesChart) this.rolesChart.destroy();
    this.rolesChart = new Chart('rolesChart', {
      type: 'doughnut',
      data: {
        labels: data.map(d => d.role),
        datasets: [{
          label: 'Usuários',
          data: data.map(d => d.total),
          backgroundColor: ['#5e72e4', '#2dce89', '#fb6340', '#11cdef', '#f5365c'],
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } },
      }
    });
  }

  renderAreaChart(data: { area: string; total: number }[]) {
    if (this.areaChart) this.areaChart.destroy();
    this.areaChart = new Chart('areaChart', {
      type: 'doughnut',
      data: {
        labels: data.map(d => d.area),
        datasets: [{
          label: 'Questões',
          data: data.map(d => d.total),
          backgroundColor: ['#5e72e4', '#2dce89', '#fb6340', '#11cdef', '#f5365c', '#ffd600', '#8965e0'],
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom' } },
      }
    });
  }

  private loadCounter = 0;
  private checkLoadingComplete(): void {
    this.loadCounter++;
    if (this.loadCounter >= 3
    ) {
      this.stats.loading = false;
      this.loadCounter = 0;
    }
  }

  refreshStats(): void {
    this.loadCounter = 0;
    this.loadDashboardStats();
  }
}
