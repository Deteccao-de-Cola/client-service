import { Component } from '@angular/core';
import { FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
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

  // Turmas possíveis (A a X) e as marcadas para a prova
  readonly letrasTurma = 'ABCDEFGHIJKLMNOPQRSTUVWX'.split('');
  turmasSelecionadas = new Set<string>();

  provaForms = this.fb.group({
    anoAplicacao: [new Date().getFullYear() as number | null, [Validators.required, Validators.min(2000), Validators.max(2100)]],
    serie: ['', { validators: [Validators.required] }],
    periodo: ['', { validators: [Validators.required] }],
    bimestre: ['', { validators: [Validators.required] }],
    tempoMaximo: [null],
    salvarTempoResposta: [false]
  });

  get anoAplicacao() { return this.provaForms.get('anoAplicacao'); }
  get tempoMaximo() { return this.provaForms.get('tempoMaximo'); }
  get salvarTempoResposta() { return this.provaForms.get('salvarTempoResposta'); }

  get formValido(): boolean {
    return this.provaForms.valid && this.turmasSelecionadas.size > 0;
  }

  toggleTurma(letra: string) {
    if (this.turmasSelecionadas.has(letra)) {
      this.turmasSelecionadas.delete(letra);
    } else {
      this.turmasSelecionadas.add(letra);
    }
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

    const dados = { ...this.provaForms.value, turmas: [...this.turmasSelecionadas].sort() };

    this.provaService.create(dados).subscribe(resp => {
      Swal.fire({
        position: 'top-end',
        icon: 'success',
        title: 'Prova criada com sucesso',
        showConfirmButton: false,
        timer: 2000
      }).then(() => {
        this.router.navigate(['prova/update/' + resp['data']['id']]);
      });
      this.toggleSubmit();
    }, error => {
      this.toggleSubmit();
      Swal.fire({
        position: 'top-end',
        icon: 'error',
        title: 'Erro ao criar prova',
        text: error.error?.errors?.turmas?.[0] || error.error?.message || 'Ocorreu um erro',
        showConfirmButton: true
      });
    });
  }
}