import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Meta } from '@angular/platform-browser';
import { List } from 'src/app/services/list/list';
import { BaseService } from 'src/app/shared/base.service';
import { isEmptyArray } from 'src/app/shared/utils';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-list-alternativa',
  templateUrl: './list-alternativa.component.html',
  styleUrls: ['./list-alternativa.component.scss']
})
export class ListAlternativaComponent {
  constructor(private baseService: BaseService, private fb: FormBuilder) { }
  
  alternativasData: List;
  alternativasMeta: Meta;
  page: number = 1;
  query: string = '';
  emptyArray: boolean;

  @Input() selectedAlternativa: number = null;
  @Input() questaoId: string;
  @Output() questionSelectedEvent = new EventEmitter<number>();

  fakeForm = this.fb.group({
    selectedQuestion: [0, Validators.required]
  });
  
  get selectedQuestion() { return this.fakeForm.get('selectedQuestion'); }

  showLoad: boolean = true;

  ngOnInit() {
    this.getData(1, this.questaoId);
    this.selectedQuestion.setValue(this.selectedAlternativa);
  }

  filterQuery(query: string) {
    this.query = query;
    this.page = 1;
    this.getData(this.page, query);
  }

  changePage(page: number) {
    this.page = page;
    this.getData(page, this.query);
  }

  deletedItem() {
    this.getData(this.page, this.query);
  }

  questionSelected(value) {
    console.log(value);
    this.selectedQuestion.setValue(value);
    this.questionSelectedEvent.emit(value);
  }

  destroyRow(id) {
    Swal.fire({
      position: 'center',
      icon: 'warning',
      title: 'Esta ação não poderá ser desfeita',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Deletar!',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.baseService.destroyRow('alternativas', id).subscribe(data => {
          Swal.fire({
            position: 'top-end',
            icon: 'success',
            title: 'Dado deletado com sucesso',
            showConfirmButton: false,
            timer: 2000
          }).then(() => {
            this.getData(this.page, this.query);
          });
        }, error => {
          Swal.fire({
            position: 'top-end',
            icon: 'error',
            title: 'Erro ao deletar',
            text: error.error?.message || 'Erro desconhecido',
            showConfirmButton: true
          });
        });
      }
    });
  }

  getData(page: number, query: string) {
    this.baseService.listAll('alternativas', page, this.questaoId, 'idQuestao').subscribe(
      (resp) => {
        this.alternativasData = resp['data'];
        this.emptyArray = isEmptyArray(this.alternativasData);
      }
    );
  }
}