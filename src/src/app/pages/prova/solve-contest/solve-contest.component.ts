import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProvaService } from '../shared/prova.service';
import Swal from 'sweetalert2';
import { interval, Subscription } from 'rxjs';
import { Questao } from '../shared/prova';
import { QuestaoService } from '../../questao/shared/questao.service';

@Component({
  selector: 'app-solve-contest',
  templateUrl: './solve-contest.component.html',
  styleUrls: ['./solve-contest.component.scss']
})
export class SolveContestComponent implements OnInit, OnDestroy {
  questionList: any[] = [];
  currentQuestion: Questao | null = null;
  totalQuestions = 0;
  currentQuestionCounter = 1;
  loading = false;
  isCollapsed = true;
  submittingProva = false;

  // Timer
  timeRemaining = 0; // em segundos
  totalTime = 0; // em segundos
  timerSubscription: Subscription | null = null;
  timerStarted = false;

  // Informações da prova
  provaInfo: any = null;
  dataId: number = null;

  questionForm = this.fb.group({
    idQuestao: [null]
  });

  constructor(
    public questaoService: QuestaoService,
    public route: ActivatedRoute,
    public fb: FormBuilder,
    public router: Router,
    public provaService: ProvaService
  ) {}

  get idQuestao() {
    return this.questionForm.get('idQuestao');
  }

  ngOnInit(): void {
    this.dataId = Number(this.route.snapshot.paramMap.get('id'));
    this.checkProvaStatus();
  }

  checkProvaStatus(): void {
    this.loading = true;
    this.provaService.checkProvaStatus(this.dataId).subscribe({
      next: (status) => {
        if (status.finalizada) {
          Swal.fire({
            icon: 'error',
            title: 'Prova Finalizada',
            text: 'Esta prova ja foi finalizada e nao pode ser acessada novamente.',
            confirmButtonText: 'Ver Resultado'
          }).then(() => {
            this.router.navigate(['/prova/solved/', this.dataId]);
          });
          return;
        }
        this.initProva();
      },
      error: (error) => {
        console.error('Erro ao verificar status da prova:', error);
        this.loading = false;
        Swal.fire({
          icon: 'error',
          title: 'Erro',
          text: 'Nao foi possivel verificar o status da prova.',
          confirmButtonText: 'OK'
        }).then(() => {
          this.router.navigate(['/prova/list-contests']);
        });
      }
    });
  }

  initProva(): void {
    this.provaService.initProva(this.dataId).subscribe({
      next: (response) => {
        if (response?.finalizada) {
          Swal.fire({
            icon: 'error',
            title: 'Prova Finalizada',
            text: 'Esta prova ja foi finalizada e nao pode ser refeita.',
            confirmButtonText: 'Ver Resultado'
          }).then(() => {
            this.router.navigate(['/prova/solved/', this.dataId]);
          });
          return;
        }
        this.loadProvaData();
      },
      error: (error) => {
        console.error('Erro ao iniciar prova:', error);
        if (error.status === 403) {
          Swal.fire({
            icon: 'error',
            title: 'Prova Finalizada',
            text: error.error?.message || 'Esta prova ja foi finalizada e nao pode ser refeita.',
            confirmButtonText: 'Ver Resultado'
          }).then(() => {
            this.router.navigate(['/prova/solved/', this.dataId]);
          });
        } else {
          this.loading = false;
          Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: 'Nao foi possivel iniciar a prova.',
            confirmButtonText: 'OK'
          });
        }
      }
    });
  }

  ngOnDestroy(): void {
    this.stopTimer();
  }

  /**
   * Carrega os dados da prova
   */
  loadProvaData(): void {
    this.loading = true;

    // Carrega informações da prova
    this.provaService.getDataById(this.dataId).subscribe({
      next: (response) => {
        this.provaInfo = response.data;
        
        // Inicia o timer se houver tempo máximo
        if (this.provaInfo.tempoMaximo) {
          this.initializeTimer();
        }

        // Carrega as questões
        this.loadQuestions();
      },
      error: (error) => {
        console.error('Erro ao carregar dados da prova:', error);
        this.loading = false;
        Swal.fire({
          icon: 'error',
          title: 'Erro',
          text: 'Não foi possível carregar os dados da prova.',
          confirmButtonText: 'OK'
        }).then(() => {
          //this.router.navigate(['/provas']);
        });
      }
    });
  }

  /**
   * Carrega as questões da prova
   */
  loadQuestions(): void {
    this.provaService.getUserContest(this.dataId).subscribe({
      next: (resp) => {
        // Ajusta para diferentes formatos de resposta
        const data = resp?.data || resp;
        this.questionList = data?.questionList || data?.questoes || [];
        this.totalQuestions = this.questionList.length;

        if (this.questionList.length > 0) {
          // Carrega a primeira questão
          this.loadQuestion(this.questionList[0].idQuestao || this.questionList[0].id);
        } else {
          this.loading = false;
          Swal.fire({
            icon: 'warning',
            title: 'Atenção',
            text: 'Esta prova não possui questões cadastradas.',
            confirmButtonText: 'OK'
          }).then(() => {
            //this.router.navigate(['/provas']);
          });
        }
      },
      error: (error) => {
        console.error('Erro ao carregar questoes:', error);
        this.loading = false;
        if (error.status === 403 && error.error?.finalizada) {
          Swal.fire({
            icon: 'error',
            title: 'Prova Finalizada',
            text: error.error?.message || 'Esta prova ja foi finalizada.',
            confirmButtonText: 'Ver Resultado'
          }).then(() => {
            this.router.navigate(['/prova/solved/', this.dataId]);
          });
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Erro',
            text: 'Nao foi possivel carregar as questoes.',
            confirmButtonText: 'OK'
          });
        }
      }
    });
  }

  /**
   * Carrega uma questão específica
   */
  loadQuestion(questionId: number): void {
    this.questaoService.getQuestionFromExam(this.dataId, questionId).subscribe({
      next: (resp) => {
        const data = resp?.data || resp;
        this.currentQuestion = data;
        
        // Padroniza o ID da questão
        // if (!this.currentQuestion.idQuestao) {
        //   this.currentQuestion.idQuestao = this.currentQuestion.idQuestao;
        // }
        
        const index = this.questionList.findIndex(x => 
          (x.id === this.currentQuestion.idQuestao)
        );
        console.log("INDEXXX", index ,this.questionList)
        this.currentQuestionCounter = index + 1;
        this.idQuestao.setValue(data?.resposta || null);
        this.loading = false;
      },
      error: (error) => {
        console.error('Erro ao carregar questão:', error);
        this.loading = false;
      }
    });
  }

  /**
   * Inicializa o timer
   */
  initializeTimer(): void {
    const tempoMaximoMinutos = this.provaInfo.tempoMaximo;
    this.totalTime = tempoMaximoMinutos * 60; // converte para segundos

    // Verifica se já existe tempo decorrido
    if (this.provaInfo.dataHoraInicio) {
      const dataInicio = new Date(this.provaInfo.dataHoraInicio);
      const agora = new Date();
      const tempoDecorrido = Math.floor((agora.getTime() - dataInicio.getTime()) / 1000);
      this.timeRemaining = Math.max(0, this.totalTime - tempoDecorrido);
    } else {
      this.timeRemaining = this.totalTime;
    }

    this.startTimer();
  }

  /**
   * Inicia o timer
   */
  startTimer(): void {
    if (this.timerSubscription) {
      return; // Timer já está rodando
    }

    this.timerStarted = true;
    this.timerSubscription = interval(1000).subscribe(() => {
      if (this.timeRemaining > 0) {
        this.timeRemaining--;
        
        // Aviso quando faltam 5 minutos
        if (this.timeRemaining === 300 && this.timeRemaining > 0) {
          Swal.fire({
            icon: 'warning',
            title: 'Atenção!',
            text: 'Faltam apenas 5 minutos para o fim da prova!',
            timer: 3000,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
          });
        }

        // Aviso quando falta 1 minuto
        if (this.timeRemaining === 60) {
          Swal.fire({
            icon: 'warning',
            title: 'Atenção!',
            text: 'Falta apenas 1 minuto para o fim da prova!',
            timer: 3000,
            showConfirmButton: false,
            toast: true,
            position: 'top-end'
          });
        }
      } else {
        // Tempo esgotado
        this.stopTimer();
        this.timeExpired();
      }
    });
  }

  /**
   * Para o timer
   */
  stopTimer(): void {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
      this.timerSubscription = null;
    }
  }

  /**
   * Ação quando o tempo expira
   */
  timeExpired(): void {
    Swal.fire({
      icon: 'warning',
      title: 'Tempo Esgotado!',
      text: 'O tempo da prova acabou. Sua prova será finalizada automaticamente.',
      confirmButtonText: 'OK',
      allowOutsideClick: false,
      allowEscapeKey: false
    }).then(() => {
      this.endAttempt();
    });
  }

  /**
   * Formata o tempo em MM:SS
   */
  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  /**
   * Retorna a porcentagem de tempo restante
   */
  getTimePercentage(): number {
    if (this.totalTime === 0) return 100;
    return (this.timeRemaining / this.totalTime) * 100;
  }

  /**
   * Navega para a questão anterior
   */
  prevInQueue(): void {
    const currentId = this.currentQuestion.idQuestao;
    const index = this.questionList.findIndex(x => 
      (x.idQuestao === currentId)
    );
    if (index > 0) {
      const nextQuestion = this.questionList[index - 1];
      this.callActualQuestion(nextQuestion.idQuestao);
    }
  }

  /**
   * Navega para a próxima questão
   */
  nextInQueue(): void {
    const currentId = this.currentQuestion.id;
    const index = this.questionList.findIndex(x => 
      (x.idQuestao === currentId)
    );
    console.log(index , this.totalQuestions, this.currentQuestion, 'questionList', this.questionList)
    if (index < this.totalQuestions - 1) {
      const nextQuestion = this.questionList[index + 1];
      this.callActualQuestion(nextQuestion.idQuestao || nextQuestion.id);
    }
  }

  /**
   * Carrega uma questão específica ao clicar
   */
  callActualQuestion(questionId: number): void {
    this.sendAnswerToServer().then(() => {
      this.loadQuestion(questionId);
    });
  }

  /**
   * Envia a resposta para o servidor
   */
  async sendAnswerToServer(): Promise<void> {
    if (!this.currentQuestion || !this.idQuestao.value || this.idQuestao.value === -1) {
      return Promise.resolve();
    }

    const currentAnswer = this.idQuestao.value;
    const currentQuestionId = this.currentQuestion['id'] || this.currentQuestion['idQuestao'];

    return new Promise((resolve, reject) => {
      this.questaoService
        .submitAnswer(currentQuestionId, currentAnswer, this.dataId)
        .subscribe({
          next: () => {
            const questionIndex = this.questionList.findIndex(
              x => (x.id === currentQuestionId || x.idQuestao === currentQuestionId)
            );
            if (questionIndex !== -1) {
              this.questionList[questionIndex]['resposta'] = currentAnswer;
            }
            resolve();
          },
          error: (error) => {
            console.error('Erro ao salvar resposta:', error);
            if (error.status === 403) {
              Swal.fire({
                icon: 'error',
                title: 'Prova Finalizada',
                text: error.error?.message || 'Esta prova ja foi finalizada. Nao e possivel alterar respostas.',
                confirmButtonText: 'Ver Resultado'
              }).then(() => {
                this.router.navigate(['/prova/solved/', this.dataId]);
              });
            }
            reject(error);
          }
        });
    });
  }

  /**
   * Remove a resposta da questão atual
   */
  removeAnswer(): void {
    this.idQuestao.setValue(null);
    const currentId = this.currentQuestion['id'] || this.currentQuestion['idQuestao'];
    const questionIndex = this.questionList.findIndex(
      x => (x.id === currentId) || (x.idQuestao === currentId)
    );
    if (questionIndex !== -1) {
      this.questionList[questionIndex]['resposta'] = null;
    }
  }

  /**
   * Confirma finalização da prova
   */
  confirmEndAttempt(): void {
    const unanswered = this.getUnansweredCount();
    
    let message = 'Deseja finalizar a prova?';
    if (unanswered > 0) {
      message = `Você ainda tem ${unanswered} questão(ões) não respondida(s). Deseja realmente finalizar a prova?`;
    }

    Swal.fire({
      title: 'Finalizar Prova',
      text: message,
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Sim, finalizar!',
      cancelButtonText: 'Cancelar',
      confirmButtonColor: '#5cb85c'
    }).then((result) => {
      if (result.isConfirmed) {
        this.endAttempt();
      }
    });
  }

  /**
   * Finaliza a prova
   */
  async endAttempt(): Promise<void> {
    this.submittingProva = true;
    this.stopTimer();

    try {
      await this.sendAnswerToServer();
      
      await this.provaService.saveProvaEndTime(this.dataId).toPromise();

      Swal.fire({
        icon: 'success',
        title: 'Prova Finalizada!',
        text: 'Sua prova foi finalizada com sucesso.',
        confirmButtonText: 'Ver Resultado'
      }).then(() => {
        this.router.navigate(['/prova/solved/', this.dataId]);
      });
    } catch (error) {
      console.error('Erro ao finalizar prova:', error);
      this.submittingProva = false;
      Swal.fire({
        icon: 'error',
        title: 'Erro',
        text: 'Não foi possível finalizar a prova. Tente novamente.',
        confirmButtonText: 'OK'
      });
    }
  }

  /**
   * Confirma saída sem finalizar
   */
  confirmExitProva(): void {
    Swal.fire({
      title: 'Sair da Prova',
      text: 'Suas respostas serão salvas. Você poderá continuar depois.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sim, sair',
      cancelButtonText: 'Cancelar'
    }).then((result) => {
      if (result.isConfirmed) {
        this.sendAnswerToServer().then(() => {
          this.router.navigate(['/provas']);
        });
      }
    });
  }

  /**
   * Retorna a letra da alternativa
   */
  getAlternativeLetter(index: number): string {
    return String.fromCharCode(65 + index); // A, B, C, D, E...
  }

  /**
   * Conta questões respondidas
   */
  getAnsweredCount(): number {
    return this.questionList.filter(q => q.resposta != null).length;
  }

  /**
   * Conta questões não respondidas
   */
  getUnansweredCount(): number {
    return this.questionList.filter(q => q.resposta === null).length;
  }
}
