import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { BaseService } from 'src/app/shared/base.service';
import Swal from 'sweetalert2';
import { convertInitData } from 'src/app/shared/utils';
import { Questao, DIFICULDADE_OPTIONS } from '../shared/questao';
import { QuestaoService } from '../shared/questao.service';
import { ActivatedRoute, Router } from '@angular/router';
import * as Editor from 'ckeditor/build/ckeditor';
import { AreaConhecimento } from 'src/app/shared/area-conhecimento/area-conhecimento';
import { AreaConhecimentoService } from 'src/app/shared/area-conhecimento/area-conhecimento.service';

@Component({
  selector: 'app-update-questao',
  templateUrl: './update-questao.component.html',
  styleUrls: ['./update-questao.component.scss']
})
export class UpdateQuestaoComponent {
  constructor(
    private fb: FormBuilder,
    private baseService: BaseService,
    private questaoService: QuestaoService,
    private route: ActivatedRoute,
    private router: Router,
    private areaConhecimentoService: AreaConhecimentoService
  ) { }

  active: number;
  isCollapsed = true;
  loading = false;
  disabled = false;
  defaultItens: Array<any> | null;
  selectedItems = [];
  public Editor = Editor;
  public Editor2 = Editor;
  dataId: number;
  questao: Questao | null;
  tCorrection: string | undefined;
  loadingCorrectionSelection = false;
  dificuldadeOptions = DIFICULDADE_OPTIONS;
  areaConhecimentoOptions: AreaConhecimento[] = [];

  questaoForm = this.fb.group({
    nome: ['', [Validators.required, Validators.maxLength(255)]],
    descricao: ['', Validators.required],
    idProva: [null],
    dificuldade: [null],
    areaConhecimento: [null, Validators.required],
  });

  get nome() { return this.questaoForm.get('nome'); }
  get descricao() { return this.questaoForm.get('descricao'); }
  get idProva() { return this.questaoForm.get('idProva'); }
  get dificuldade() { return this.questaoForm.get('dificuldade'); }
  get areaConhecimento() { return this.questaoForm.get('areaConhecimento'); }

  selectedAlternativa(idAlternativa: number) {
    this.baseService.updateItem('alternativas', idAlternativa, { alternativaCorreta: true }).subscribe();
  }

  getData(resp) {
    this.questao = resp;

    convertInitData(resp, this.questaoForm);

    const idProva = resp.provas?.[0]?.id;
    if (idProva) {
      this.idProva.setValue(idProva);
    }
  }

  chooseCorrection(correctionId: number, internalIndexCorrection: number) {
    this.loadingCorrectionSelection = true;
    this.questaoService.pickCorrection(this.dataId, correctionId).subscribe((resp) => {
      this.loadingCorrectionSelection = false;
      if (resp === 1) {
        this.clearCorrections();
        this.questao['explicada'][internalIndexCorrection]['correcaoSelecionada'] = 1;
      }
      if (resp === -2) {
        this.questao['explicada'][internalIndexCorrection]['correcaoSelecionada'] = 0;
      }
    });
  }

  clearCorrections() {
    for (const correction in this.questao['explicada']) {
      this.questao['explicada'][correction]['correcaoSelecionada'] = 0;
    }
  }

  ngOnInit() {
    this.dataId = Number(this.route.snapshot.paramMap.get('id'));
    this.questaoService.getDataById(this.dataId).subscribe((resp) => {
      this.getData(resp['data']);
    });
    this.areaConhecimentoService.getAll().subscribe(resp => {
      this.areaConhecimentoOptions = resp['data'];
    });
    /*
    this.questaoService.getCorrection(this.dataId).subscribe(
      (resp) => {
        this.tCorrection = resp['comentario'];
      },
      error => {
        console.log('No correction available');
      }
    );*/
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

  get isValid() {
    return this.questaoForm.controls['nome'].valid;
  }

  onSubmit() {
    console.log(this.questaoForm.value, 'form values');

    this.toggleSubmit();
    this.questaoService.updateDataInputs(this.dataId, this.questaoForm.value).subscribe(
      resp => {
        console.log(resp);
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Registro atualizado com sucesso',
          showConfirmButton: false,
          timer: 2000
        });
        this.toggleSubmit();
      },
      error => {
        this.toggleSubmit();
        Swal.fire({
          position: 'top-end',
          icon: 'error',
          title: 'Erro ao atualizar',
          text: error.error?.message || 'Erro desconhecido',
          showConfirmButton: true
        });
      }
    );
  }
}