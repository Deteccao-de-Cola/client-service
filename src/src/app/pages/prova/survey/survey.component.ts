import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SurveyService } from '../../../services/api-survey/survey.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-survey',
  templateUrl: './survey.component.html',
  styleUrls: ['./survey.component.scss'],
})
export class SurveyComponent implements OnInit {
  idAplicacao: number | null = null;
  loading = false;
  submitted = false;

  perguntas = [
    {
      id: 'facilidade',
      texto: 'Como você avalia a facilidade de uso da plataforma?',
      tipo: 'escala',
      opcoes: ['1 – Muito difícil', '2 – Difícil', '3 – Regular', '4 – Fácil', '5 – Muito fácil'],
    },
    {
      id: 'interface',
      texto: 'A interface gráfica da plataforma é intuitiva e agradável?',
      tipo: 'opcao',
      opcoes: ['Sim, completamente', 'Parcialmente', 'Não'],
    },
    {
      id: 'tecnico',
      texto: 'Você conseguiu realizar a prova sem dificuldades técnicas?',
      tipo: 'opcao',
      opcoes: ['Sim, sem problemas', 'Sim, mas com pequenos problemas', 'Não, tive dificuldades técnicas'],
    },
    {
      id: 'expectativa',
      texto: 'A plataforma atendeu às suas expectativas para realização de provas online?',
      tipo: 'opcao',
      opcoes: ['Sim, superou as expectativas', 'Atendeu parcialmente', 'Não atendeu às expectativas'],
    },
    {
      id: 'recomendacao',
      texto: 'Você recomendaria esta plataforma para outros usuários?',
      tipo: 'opcao',
      opcoes: ['Sim, com certeza', 'Talvez', 'Não recomendaria'],
    },
  ];

  surveyForm = this.fb.group({
    facilidade:   ['', Validators.required],
    interface:    ['', Validators.required],
    tecnico:      ['', Validators.required],
    expectativa:  ['', Validators.required],
    recomendacao: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private surveyService: SurveyService,
  ) {}

  ngOnInit(): void {
    this.idAplicacao = Number(this.route.snapshot.paramMap.get('idAplicacao'));
  }

  submit(): void {
    if (this.surveyForm.invalid || this.loading) return;

    this.loading = true;
    const valores = this.surveyForm.value;

    const respostas = this.perguntas.map(p => ({
      pergunta: p.texto,
      resposta: (valores as any)[p.id],
    }));

    this.surveyService.submitSurvey({ idAplicacao: this.idAplicacao, respostas }).subscribe({
      next: () => {
        this.loading = false;
        Swal.fire({
          icon: 'success',
          title: 'Obrigado!',
          text: 'Suas respostas foram registradas. Veja seu resultado agora.',
          confirmButtonText: 'Ver Resultado',
        }).then(() => {
          this.router.navigate(['/prova/solved', this.idAplicacao]);
        });
      },
      error: () => {
        this.loading = false;
        Swal.fire({
          icon: 'warning',
          title: 'Não foi possível salvar',
          text: 'Ocorreu um erro ao salvar a pesquisa, mas você ainda pode ver seu resultado.',
          confirmButtonText: 'Ver Resultado',
        }).then(() => {
          this.router.navigate(['/prova/solved', this.idAplicacao]);
        });
      },
    });
  }

  skipSurvey(): void {
    this.router.navigate(['/prova/solved', this.idAplicacao]);
  }
}
