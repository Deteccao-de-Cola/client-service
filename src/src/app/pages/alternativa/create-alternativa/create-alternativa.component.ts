import { Component, Input } from '@angular/core';
import { FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { BaseService } from 'src/app/shared/base.service';
import Swal from 'sweetalert2';
import * as Editor from 'ckeditor/build/ckeditor';

@Component({
  selector: 'app-create-alternativa',
  templateUrl: './create-alternativa.component.html',
  styleUrls: ['./create-alternativa.component.scss']
})
export class CreateAlternativaComponent {
  constructor(
    private fb: FormBuilder, 
    private router: Router, 
    private baseService: BaseService
  ) { }
  
  public Editor = Editor;
  defaultItens: Array<any> | null;
  @Input() idQuestaoInput: number | null;

  loading = false;
  disabled = false;
  errorMessages: ValidationErrors;

  alternativaForm = this.fb.group({
    descricao: ['', {
      validators: [Validators.required],
      updateOn: 'blur'
    }],
    idQuestao: ['']
  });

  get descricao() { return this.alternativaForm.get('descricao'); }
  get idQuestao() { return this.alternativaForm.get('idQuestao'); }

  ngOnInit() {
    this.alternativaForm.controls['idQuestao'].setValue(this.idQuestaoInput?.toString());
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

  get isValid() {
    return this.alternativaForm.controls['descricao'].valid;
  }

  get isTouched() {
    return this.alternativaForm.controls['descricao'].touched;
  }

  onSubmit() {
    this.toggleSubmit();
    this.baseService.createItem('alternativas', this.alternativaForm.value).subscribe(resp => {
      Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'Registro criado com sucesso',
        showConfirmButton: false,
        timer: 2000
      }).then(() => {
        //this.router.navigate(['alternativas/update/' + resp['data'].id]);
      });
      this.toggleSubmit();
    }, error => {
      this.toggleSubmit();
      Swal.fire({
        position: 'top-end',
        icon: 'error',
        title: 'Erro ao criar registro',
        text: error.error?.message || 'Erro desconhecido',
        showConfirmButton: true
      });
    });
  }
}