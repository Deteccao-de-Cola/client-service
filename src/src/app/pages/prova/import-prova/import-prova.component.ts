import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpEventType } from '@angular/common/http';
import { last, map } from 'rxjs/operators';
import { ProvaService } from '../shared/prova.service';
import Swal from 'sweetalert2';

interface AreaConfig {
  campo: string;
  campoGabarito: string;
  label: string;
  arquivo: File | null;
  nomeArquivo: string;
  gabarito: File | null;
  nomeGabarito: string;
}

@Component({
  selector: 'app-import-prova',
  templateUrl: './import-prova.component.html',
  styleUrls: ['./import-prova.component.scss']
})
export class ImportProvaComponent {
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private provaService: ProvaService
  ) {}

  loading  = false;
  disabled = false;
  progress = 0;

  // Turmas possíveis (A a X) e as marcadas pelo professor
  readonly letrasTurma = 'ABCDEFGHIJKLMNOPQRSTUVWX'.split('');
  turmasSelecionadas = new Set<string>();

  areas: AreaConfig[] = [
    { campo: 'arquivo_cod', campoGabarito: 'gabarito_cod', label: 'Códigos e Linguagens (COD)', arquivo: null, nomeArquivo: '', gabarito: null, nomeGabarito: '' },
    { campo: 'arquivo_cn',  campoGabarito: 'gabarito_cn',  label: 'Ciências da Natureza (CN)',  arquivo: null, nomeArquivo: '', gabarito: null, nomeGabarito: '' },
    { campo: 'arquivo_hum', campoGabarito: 'gabarito_hum', label: 'Ciências Humanas (HUM)',     arquivo: null, nomeArquivo: '', gabarito: null, nomeGabarito: '' },
    { campo: 'arquivo_mat', campoGabarito: 'gabarito_mat', label: 'Matemática (MAT)',           arquivo: null, nomeArquivo: '', gabarito: null, nomeGabarito: '' },
  ];

  importForm = this.fb.group({
    anoAplicacao: [new Date().getFullYear(), [Validators.required, Validators.min(2000), Validators.max(2100)]],
    serie:        [null, Validators.required],
    periodo:      ['', Validators.required],
    bimestre:     ['', Validators.required],
  });

  get anoAplicacao() { return this.importForm.get('anoAplicacao'); }
  get serie()        { return this.importForm.get('serie'); }
  get periodo()      { return this.importForm.get('periodo'); }
  get bimestre()     { return this.importForm.get('bimestre'); }

  get algumArquivoSelecionado(): boolean {
    return this.areas.some(a => !!a.arquivo);
  }

  get formValido(): boolean {
    return this.importForm.valid && this.turmasSelecionadas.size > 0 && this.algumArquivoSelecionado;
  }

  toggleTurma(letra: string) {
    if (this.turmasSelecionadas.has(letra)) {
      this.turmasSelecionadas.delete(letra);
    } else {
      this.turmasSelecionadas.add(letra);
    }
  }

  toggleSubmit() {
    this.loading  = !this.loading;
    this.disabled = !this.disabled;
  }

  onArquivoChange(event: Event, area: AreaConfig, tipo: 'respostas' | 'gabarito' = 'respostas') {
    const input = event.target as HTMLInputElement;
    const file  = input.files?.[0] ?? null;

    if (file && !file.name.trim().toLowerCase().endsWith('.csv')) {
      Swal.fire({
        position: 'top-end',
        icon: 'warning',
        title: 'Formato inválido',
        text: `Selecione um arquivo .csv para ${area.label}`,
        showConfirmButton: true,
      });
      input.value = '';
      return;
    }

    if (tipo === 'gabarito') {
      area.gabarito     = file;
      area.nomeGabarito = file?.name ?? '';
    } else {
      area.arquivo     = file;
      area.nomeArquivo = file?.name ?? '';
    }
  }

  onSubmit() {
    if (!this.formValido) { return; }

    this.toggleSubmit();
    this.progress = 0;

    const formData = new FormData();
    formData.append('anoAplicacao', String(this.importForm.value.anoAplicacao!));
    formData.append('serie',        String(this.importForm.value.serie!));
    formData.append('periodo',      this.importForm.value.periodo!);
    formData.append('bimestre',     this.importForm.value.bimestre!);
    for (const letra of [...this.turmasSelecionadas].sort()) {
      formData.append('turmas[]', letra);
    }

    for (const area of this.areas) {
      if (area.arquivo) {
        formData.append(area.campo, area.arquivo, area.arquivo.name);
      }
      if (area.gabarito) {
        formData.append(area.campoGabarito, area.gabarito, area.gabarito.name);
      }
    }

    this.provaService.importarCSV(formData).pipe(
      map(event => {
        if (event.type === HttpEventType.UploadProgress && event.total) {
          this.progress = Math.round(100 * event.loaded / event.total);
        }
        return event;
      }),
      last(),
    ).subscribe({
      next: (event: any) => {
        const body = event.body ?? event;
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Importação concluída',
          text: `${body?.linhas_importadas ?? 0} linhas importadas com sucesso.`,
          showConfirmButton: false,
          timer: 3000,
        }).then(() => this.router.navigate(['prova']));
        this.toggleSubmit();
      },
      error: err => {
        this.toggleSubmit();
        Swal.fire({
          position: 'top-end',
          icon: 'error',
          title: 'Erro ao importar',
          text: err.error?.message ?? err.error?.mensagem ?? 'Ocorreu um erro inesperado',
          showConfirmButton: true,
        });
      },
    });
  }
}
