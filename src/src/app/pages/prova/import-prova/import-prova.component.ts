import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpEventType } from '@angular/common/http';
import { last, map } from 'rxjs/operators';
import { ProvaService } from '../shared/prova.service';
import Swal from 'sweetalert2';

interface AreaConfig {
  campo: string;
  label: string;
  arquivo: File | null;
  nomeArquivo: string;
}

@Component({
  selector: 'app-import-prova',
  templateUrl: './import-prova.component.html',
  styleUrls: ['./import-prova.component.scss']
})
export class ImportProvaComponent implements OnInit {
  constructor(
    private fb: FormBuilder,
    private router: Router,
    private provaService: ProvaService
  ) {}

  loading  = false;
  disabled = false;
  progress = 0;

  // Controla se o usuário editou o título manualmente
  private tituloEditado = false;

  areas: AreaConfig[] = [
    { campo: 'arquivo_cod', label: 'Códigos e Linguagens (COD)', arquivo: null, nomeArquivo: '' },
    { campo: 'arquivo_cn',  label: 'Ciências da Natureza (CN)',  arquivo: null, nomeArquivo: '' },
    { campo: 'arquivo_hum', label: 'Ciências Humanas (HUM)',     arquivo: null, nomeArquivo: '' },
    { campo: 'arquivo_mat', label: 'Matemática (MAT)',           arquivo: null, nomeArquivo: '' },
  ];

  importForm = this.fb.group({
    titulo:    ['', Validators.required],
    periodo:   ['', Validators.required],
    semestre:  ['', Validators.required],
    turma_ano: [null, Validators.required],
    grupo:     [''],
  });

  get titulo()    { return this.importForm.get('titulo'); }
  get periodo()   { return this.importForm.get('periodo'); }
  get semestre()  { return this.importForm.get('semestre'); }
  get turma_ano() { return this.importForm.get('turma_ano'); }

  get algumArquivoSelecionado(): boolean {
    return this.areas.some(a => !!a.arquivo);
  }

  get formValido(): boolean {
    return this.importForm.valid && this.algumArquivoSelecionado;
  }

  ngOnInit() {
    // Auto-gera o título enquanto o usuário não editar manualmente
    ['periodo', 'semestre', 'turma_ano', 'grupo'].forEach(campo => {
      this.importForm.get(campo)!.valueChanges.subscribe(() => {
        if (!this.tituloEditado) {
          this.importForm.get('titulo')!.setValue(this.gerarTituloSugerido(), { emitEvent: false });
        }
      });
    });
  }

  onTituloChange() {
    // Marca como editado manualmente só se o valor diferir da sugestão
    this.tituloEditado = this.titulo.value !== this.gerarTituloSugerido();
  }

  private gerarTituloSugerido(): string {
    const { turma_ano, periodo, semestre, grupo } = this.importForm.value;
    const partes = [
      turma_ano ? `${turma_ano} ano` : '',
      periodo   ? periodo            : '',
      semestre  ? semestre           : '',
      grupo     ? (grupo as string).toUpperCase() : '',
    ].filter(Boolean);
    return partes.join(' - ');
  }

  toggleSubmit() {
    this.loading  = !this.loading;
    this.disabled = !this.disabled;
  }

  onArquivoChange(event: Event, area: AreaConfig) {
    const input = event.target as HTMLInputElement;
    const file  = input.files?.[0] ?? null;

    if (file && !file.name.endsWith('.csv')) {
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

    area.arquivo     = file;
    area.nomeArquivo = file?.name ?? '';
  }

  onSubmit() {
    if (!this.formValido) { return; }

    this.toggleSubmit();
    this.progress = 0;

    const formData = new FormData();
    formData.append('titulo',    this.importForm.value.titulo!);
    formData.append('periodo',   this.importForm.value.periodo!);
    formData.append('semestre',  this.importForm.value.semestre!);
    formData.append('turma_ano', String(this.importForm.value.turma_ano!));
    formData.append('grupo',     this.importForm.value.grupo ?? '');

    for (const area of this.areas) {
      if (area.arquivo) {
        formData.append(area.campo, area.arquivo, area.arquivo.name);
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
