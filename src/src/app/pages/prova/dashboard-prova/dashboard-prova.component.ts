import { Component, OnInit, AfterViewInit } from '@angular/core';
import Chart from 'chart.js/auto';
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

  constructor(
    private provaService: ProvaService,
    private questaoService: QuestaoService,
    public userService: UsersService,
  ) {}

  ngOnInit(): void {
    this.permissions = JSON.parse(localStorage.getItem('permissions') || '[]');
    this.loadDashboardStats();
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
