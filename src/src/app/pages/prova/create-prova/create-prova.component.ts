import { Component, Input } from '@angular/core';
import { FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { BaseService } from 'src/app/shared/base.service';
import { CustomAsyncValidatorss } from 'src/app/shared/unique-validator.directive';
import { ProvaService } from '../shared/prova.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-create-prova',
  templateUrl: './create-prova.component.html',
  styleUrls: ['./create-prova.component.scss']
})
export class CreateProvaComponent {
  constructor(
    private fb: FormBuilder, 
    private router: Router, 
    private provaService: ProvaService
  ) { }
  
  defaultItens: Array<any> | null;

  loading = false;
  disabled = false;
  errorMessages: ValidationErrors;
  
  provaForms = this.fb.group({
    titulo: ['', {
      validators: [Validators.required],
      asyncValidators: [
        //CustomAsyncValidatorss.uniqueNameValidator(this.provaService, 'titulo', 'verify-unique')
      ],
      updateOn: 'blur'
    }],
    tempoMaximo: [null],
    dataHoraAplicacao: ['', {
      validators: [Validators.required],
    }]
  });

  get titulo() { return this.provaForms.get('titulo'); }
  get tempoMaximo() { return this.provaForms.get('tempoMaximo'); }
  get dataHoraAplicacao() { return this.provaForms.get('dataHoraAplicacao'); }

  ngOnInit() {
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

  get isValid() { return this.provaForms.controls['titulo'].valid; }

  get isTouched() { return this.provaForms.controls['titulo'].touched; }

  onSubmit() {
    this.toggleSubmit();
    
    this.provaService.create(this.provaForms.value).subscribe(resp => {
      Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'Prova criada com sucesso',
        showConfirmButton: false,
        timer: 2000
      }).then(() => {
        this.router.navigate(['prova/update/' + resp['data']['idProva']]);
      });
      this.toggleSubmit();
    }, error => {
      this.toggleSubmit();
      Swal.fire({
        position: 'top-end',
        icon: 'error',
        title: 'Erro ao criar prova',
        text: error.error?.message || 'Ocorreu um erro',
        showConfirmButton: true
      });
    });
  }
}