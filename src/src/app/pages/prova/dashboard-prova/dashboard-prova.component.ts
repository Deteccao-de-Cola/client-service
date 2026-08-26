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

  // uma cor categórica por limiar (só 2 séries, fácil de manter distintas)
  private static readonly CORES_LIMIAR: { [key: string]: string } = {
    '0.9': '#2a78d6',   // azul
    '0.98': '#e74c3c',  // vermelho
  };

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
