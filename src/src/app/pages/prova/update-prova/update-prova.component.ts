import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseService } from 'src/app/shared/base.service';
import Swal from 'sweetalert2';
import { ProvaService } from '../shared/prova.service';
import { AplicacaoProva, Prova } from '../shared/prova';
import { Observable, Subject } from 'rxjs';
import { List } from 'src/app/shared/models/list';
import { AreaConhecimento } from 'src/app/shared/area-conhecimento/area-conhecimento';
import { AreaConhecimentoService } from 'src/app/shared/area-conhecimento/area-conhecimento.service';

@Component({
  selector: 'app-update-prova',
  templateUrl: './update-prova.component.html',
  styleUrls: ['./update-prova.component.scss'],
})
export class UpdateProvaComponent {
  constructor(
    private fb: FormBuilder,
    private baseService: BaseService,
    private provaService: ProvaService,
    private route: ActivatedRoute,
    private areaConhecimentoService: AreaConhecimentoService
  ) {}

  @Input() cursoId: number;
  form!: FormGroup;
  loading = false;
  disabled = false;
  prova: Prova;
  aplicacoes: AplicacaoProva[] = [];
  tiposDisponiveis: AreaConhecimento[] = [];
  editingAplicacao: AplicacaoProva | null = null;
  errorMessages: ValidationErrors;
  dataId: number;
  numberOfItemsFromEndBeforeFetchingMore = 5;

  page = 1;
  query: string | '' = '';
  totalItemsInDatabase = 0;
  selectedItems = [];
  peopleInput = new Subject<string>();

  // Turmas possíveis (A a X) e as marcadas para a prova
  readonly letrasTurma = 'ABCDEFGHIJKLMNOPQRSTUVWX'.split('');
  turmasSelecionadas = new Set<string>();

  provaForm = this.fb.group({
    anoAplicacao: [null as number | null, [Validators.required, Validators.min(2000), Validators.max(2100)]],
    serie: ['', { validators: [Validators.required] }],
    periodo: ['', { validators: [Validators.required] }],
    bimestre: ['', { validators: [Validators.required] }],
    tempoMaximo: [null as number | null],
    salvarTempoResposta: [false]
  });

  aplicacaoForm = this.fb.group({
    tipo:           ['', { validators: [Validators.required] }],
    dataHoraInicio: ['', { validators: [Validators.required] }],
    dataHoraFim:    ['', { validators: [Validators.required] }],
  });

  get anoAplicacao() { return this.provaForm.get('anoAplicacao'); }
  get serie() { return this.provaForm.get('serie'); }
  get periodo() { return this.provaForm.get('periodo'); }
  get bimestre() { return this.provaForm.get('bimestre'); }
  get tempoMaximo() { return this.provaForm.get('tempoMaximo'); }
  get salvarTempoResposta() { return this.provaForm.get('salvarTempoResposta'); }

  get formValido(): boolean {
    return this.provaForm.valid && this.turmasSelecionadas.size > 0;
  }

  getData(resp) {
    this.prova = resp;
    this.aplicacoes = resp.aplicacoes || [];
    this.provaForm.patchValue({
      anoAplicacao: this.prova.anoAplicacao,
      serie: this.prova.serie,
      periodo: this.prova.periodo,
      bimestre: this.prova.bimestre,
      tempoMaximo: this.prova.tempoMaximo,
      salvarTempoResposta: this.prova.salvarTempoResposta,
    });
    this.turmasSelecionadas = new Set(this.prova.turmas || []);
  }

  toggleTurma(letra: string) {
    if (this.turmasSelecionadas.has(letra)) {
      this.turmasSelecionadas.delete(letra);
    } else {
      this.turmasSelecionadas.add(letra);
    }
  }

  saveAplicacao() {
    if (this.aplicacaoForm.invalid) return;
    const data = this.aplicacaoForm.value;
    if (this.editingAplicacao) {
      this.provaService.updateAplicacao(this.dataId, this.editingAplicacao.id, data).subscribe(() => {
        this.refreshAplicacoes();
        this.editingAplicacao = null;
        this.aplicacaoForm.reset();
      });
    } else {
      this.provaService.storeAplicacao(this.dataId, data).subscribe(() => {
        this.refreshAplicacoes();
        this.aplicacaoForm.reset();
      });
    }
  }

  editAplicacao(ap: AplicacaoProva) {
    this.editingAplicacao = ap;
    this.aplicacaoForm.setValue({
      tipo:           ap.tipo,
      dataHoraInicio: ap.dataHoraInicio,
      dataHoraFim:    ap.dataHoraFim,
    });
  }

  deleteAplicacao(ap: AplicacaoProva) {
    this.provaService.deleteAplicacao(this.dataId, ap.id).subscribe(() => this.refreshAplicacoes());
  }

  private refreshAplicacoes() {
    this.provaService.getDataById(this.dataId).subscribe(resp => {
      this.aplicacoes = resp['data']?.aplicacoes || [];
    });
  }

  refreshData(page: number, query: string): Observable<List> {
    return this.baseService.listAll('provas', page, query, 'titulo');
  }

  ngOnInit() {
    this.dataId = Number(this.route.snapshot.paramMap.get('id'));
    this.provaService.getDataById(this.dataId).subscribe((resp) => {
      this.getData(resp['data']);
    });
    this.areaConhecimentoService.getAll().subscribe(resp => {
      this.tiposDisponiveis = resp['data'];
    });
  }

  toggleSubmit() {
    if (this.loading === true) {
      this.loading = false;
      this.disabled = false;
    } else {
      this.loading = true;
      this.disabled = true;
    }
  }

  onSubmit() {
    this.toggleSubmit();
    
    const dados = { ...this.provaForm.value, turmas: [...this.turmasSelecionadas].sort() };

    this.provaService.updateDataInputs(this.dataId, dados).subscribe(() => {
      this.provaService.getDataById(this.dataId).subscribe((resp) => {
        this.getData(resp['data']);
      });

      this.toggleSubmit();

      Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'Registro atualizado com sucesso',
        showConfirmButton: false,
        timer: 2000
      });
    }, error => {
      this.toggleSubmit();
      
      Swal.fire({
        position: 'top-end',
        icon: 'error',
        title: 'Erro ao atualizar prova',
        text: error.error?.errors?.turmas?.[0] || error.error?.message || 'Ocorreu um erro',
        showConfirmButton: true
      });
    });
  }
}