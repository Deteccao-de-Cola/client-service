import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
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
  concluida = false;

  // Escala Likert de 5 pontos, igual para todas as afirmações
  readonly escala = [
    '1 – Discordo totalmente',
    '2 – Discordo',
    '3 – Nem concordo nem discordo',
    '4 – Concordo',
    '5 – Concordo totalmente',
  ];

  perguntas = [
    { id: 'facilidade', texto: 'Tive facilidade durante o uso da plataforma.', opcoes: this.escala },
    { id: 'intuitiva', texto: 'A interface gráfica é intuitiva.', opcoes: this.escala },
    { id: 'visual', texto: 'O visual da plataforma é agradável.', opcoes: this.escala },
    // Item invertido: concordar indica experiência ruim
    { id: 'problemas', texto: 'A plataforma apresentou problemas técnicos durante o uso.', opcoes: this.escala },
    { id: 'expectativas', texto: 'A plataforma atendeu às minhas expectativas para realização de provas online.', opcoes: this.escala },
    { id: 'recomendacao', texto: 'Eu recomendaria a plataforma para outros usuários.', opcoes: this.escala },
  ];

  surveyForm = this.fb.group({
    facilidade: ['', Validators.required],
    intuitiva: ['', Validators.required],
    visual: ['', Validators.required],
    problemas: ['', Validators.required],
    expectativas: ['', Validators.required],
    recomendacao: ['', Validators.required],
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private surveyService: SurveyService,
  ) {}

  ngOnInit(): void {
    this.idAplicacao = Number(this.route.snapshot.paramMap.get('idAplicacao'));
    // quem já respondeu vai direto pro "obrigado"
    this.concluida = localStorage.getItem('pesquisaRespondida') === 'true';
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
        this.concluida = true;
        localStorage.setItem('pesquisaRespondida', 'true');
      },
      error: () => {
        this.loading = false;
        Swal.fire({
          icon: 'warning',
          title: 'Não foi possível salvar',
          text: 'Suas respostas continuam marcadas. Tente enviar de novo.',
          confirmButtonText: 'OK',
        });
      },
    });
  }

  skipSurvey(): void {
    this.concluida = true;
  }
}
