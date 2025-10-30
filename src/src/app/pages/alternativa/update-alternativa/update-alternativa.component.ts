import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseService } from 'src/app/shared/base.service';
import Swal from 'sweetalert2';
import { AlternativaService } from '../shared/alternativa.service';
import { Alternativa } from '../shared/alternativa';
import { Observable, Subject } from 'rxjs';
import { List } from 'src/app/shared/models/list';
import * as Editor from 'ckeditor/build/ckeditor';

@Component({
  selector: 'app-update-alternativa',
  templateUrl: './update-alternativa.component.html',
  styleUrls: ['./update-alternativa.component.scss'],
})
export class UpdateAlternativaComponent {
  constructor(
    private fb: FormBuilder,
    private baseService: BaseService,
    private alternativaService: AlternativaService,
    private route: ActivatedRoute
  ) { }
  
  public Editor = Editor;

  @Input() cursoId: number;
  form!: FormGroup;
  loading = false;
  disabled = false;
  alternativaItem: Alternativa;
  errorMessages: ValidationErrors;
  dataId: number;
  numberOfItemsFromEndBeforeFetchingMore = 5;

  page: number = 1;
  query: string | '' = '';
  totalItemsInDatabase: number = 0;
  selectedItems = [];
  peopleInput = new Subject<string>();

  alternativaForm = this.fb.group({
    descricao: ['', {
      validators: [Validators.required],
      updateOn: 'blur'
    }],
    idQuestao: ['']
  });

  get descricao() { return this.alternativaForm.get('descricao'); }
  get idQuestao() { return this.alternativaForm.get('idQuestao'); }

  getData(resp) {
    this.alternativaItem = resp;
    this.descricao.setValue(this.alternativaItem.descricao);
    this.idQuestao.setValue(this.alternativaItem.idQuestao.toString());
  }

  refreshData(page: number, query: string): Observable<List> {
    return this.baseService.listAll('alternativas', page, query, 'descricao');
  }

  ngOnInit() {
    this.dataId = Number(this.route.snapshot.paramMap.get('id'));
    this.alternativaService.getDataById(this.dataId).subscribe((resp) => {
      this.getData(resp['data']);
    });
  }

  toggleSubmit() {
    if (this.loading == true) {
      this.loading = false;
      this.disabled = false;
    } else {
      this.loading = true;
      this.disabled = true;
    }
  }

  onSubmit() {
    this.toggleSubmit();
    this.alternativaService.updateDataInputs(this.dataId, this.alternativaForm.value).subscribe(() => {
      this.alternativaService.getDataById(this.dataId).subscribe((resp) => {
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
        title: 'Erro ao atualizar registro',
        text: error.error?.message || 'Erro desconhecido',
        showConfirmButton: true
      });
    });
  }
}