import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { BaseService } from 'src/app/shared/base.service';
import Swal from 'sweetalert2';
import * as Editor from 'ckeditor/build/ckeditor';
import { Router } from '@angular/router';
import { DIFICULDADE_OPTIONS } from '../shared/questao';

@Component({
  selector: 'app-create-questao',
  templateUrl: './create-questao.component.html',
  styleUrls: ['./create-questao.component.scss']
})
export class CreateQuestaoComponent {
  constructor(
    private fb: FormBuilder,
    private baseService: BaseService,
    private router: Router
  ) { }
  
  loading = false;
  disabled = false;
  public Editor = Editor;
  public Editor2 = Editor;
  dificuldadeOptions = DIFICULDADE_OPTIONS;

  questaoForm = this.fb.group({
    nome: ['', Validators.required],
    descricao: ['', Validators.required],
    opcaoCorreta: [0],
    idProva: [null, Validators.required],
    dificuldade: [null],
  });

  get nome() { return this.questaoForm.get('nome'); }
  get descricao() { return this.questaoForm.get('descricao'); }
  get opcaoCorreta() { return this.questaoForm.get('opcaoCorreta'); }
  get idProva() { return this.questaoForm.get('idProva'); }
  get dificuldade() { return this.questaoForm.get('dificuldade'); }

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

    this.baseService.createItem('questoes', this.questaoForm.value).subscribe(
      resp => {
        Swal.fire({
          position: 'top-end',
          icon: 'success',
          title: 'Questão criada com sucesso',
          showConfirmButton: false,
          timer: 2000
        }).then(() => {
          this.router.navigate(['/questao/update/' + resp['data']['id']]);
        });
        this.toggleSubmit();
      },
      error => {
        this.toggleSubmit();
        Swal.fire({
          position: 'top-end',
          icon: 'error',
          title: 'Erro ao criar questão',
          text: error.error?.message || 'Erro desconhecido',
          showConfirmButton: true
        });
      }
    );
  }
}