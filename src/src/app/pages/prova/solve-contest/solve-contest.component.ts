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

  
  timeRemaining = 0; 
  totalTime = 0;
  timerSubscription: Subscription | null = null;
  timerStarted = false;

  provaInfo: any = null;
  dataId: number = null;

  questionForm = this.fb.group({
    idQuestao: [null]
  });
  inicioUsuario: any;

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

  loadProvaData(): void {
    this.loadQuestions();
  }

  loadQuestions(): void {
    this.loading = true;
    this.provaService.getUserContest(this.dataId).subscribe({
      next: (resp) => {
        const data = resp?.data || resp;
        this.provaInfo = {
          tempoMaximo:     data.tempoMaximo,
          dataHoraInicio:  data.dataHoraInicio,
          salvarTempoResposta: data.salvarTempoResposta,
        };
        this.questionList = data?.questionList || data?.questoes || [];
        this.totalQuestions = this.questionList.length;
        this.inicioUsuario = data.dataHoraInicioUsuario;

        if (this.questionList.length > 0) {
          this.loadQuestion(this.questionList[0].idQuestao || this.questionList[0].id);
          if (this.provaInfo.tempoMaximo) {
            this.initializeTimer();
          }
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

  loadQuestion(questionId: number): void {
    this.questaoService.getQuestionFromExam(this.dataId, questionId).subscribe({
      next: (resp) => {
        const data = resp?.data || resp;
        this.currentQuestion = data;
        
        // if (!this.currentQuestion.idQuestao) {
        //   this.currentQuestion.idQuestao = this.currentQuestion.idQuestao;
        // }
        
        const currentId = this.currentQuestion['id'] || this.currentQuestion['idQuestao'];
        const index = this.questionList.findIndex(x =>
          ((x['idQuestao'] || x['id']) === currentId)
        );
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

  initializeTimer(): void {
    const tempoMaximoMinutos = this.provaInfo.tempoMaximo;
    this.totalTime = tempoMaximoMinutos * 60; // converte para segundos


    if (this.provaInfo.dataHoraInicio) {
      // dataHoraInicioUsuario

      const dataInicio = new Date(this.inicioUsuario);
      const agora = new Date();
      const tempoDecorrido = Math.floor((agora.getTime() - dataInicio.getTime()) / 1000);
      this.timeRemaining = Math.max(0, this.totalTime - tempoDecorrido);
      console.log({"Time remaining": this.timeRemaining, "Tempo decorrido:": tempoDecorrido, "Agora:": agora, "DatahoraInicio:": dataInicio, "AgoraT:":  agora.getTime(), "DataInicioTimeT":  dataInicio.getTime()})
    } else {
      this.timeRemaining = this.totalTime;
    }

    this.startTimer();
  }

  startTimer(): void {
    if (this.timerSubscription) {
      return; 
    }

    this.timerStarted = true;
    this.timerSubscription = interval(1000).subscribe(() => {
      if (this.timeRemaining > 0) {
        this.timeRemaining--;
        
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
        this.stopTimer();
        this.timeExpired();
      }
    });
  }

  stopTimer(): void {
    if (this.timerSubscription) {
      this.timerSubscription.unsubscribe();
      this.timerSubscription = null;
    }
  }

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

  formatTime(seconds: number): string {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  }

  getTimePercentage(): number {
    if (this.totalTime === 0) return 100;
    return (this.timeRemaining / this.totalTime) * 100;
  }

  prevInQueue(): void {
    const currentId = this.currentQuestion['id'] || this.currentQuestion['idQuestao'];
    const index = this.questionList.findIndex(x =>
      ((x['idQuestao'] || x['id']) === currentId)
    );
    if (index > 0) {
      const nextQuestion = this.questionList[index - 1];
      this.callActualQuestion(nextQuestion['idQuestao'] || nextQuestion['id']);
    }
  }

  /**
   * Navega para a próxima questão
   */
  nextInQueue(): void {
    const currentId = this.currentQuestion['id'] || this.currentQuestion['idQuestao'];
    const index = this.questionList.findIndex(x =>
      ((x['idQuestao'] || x['id']) === currentId)
    );
    if (index < this.totalQuestions - 1) {
      const nextQuestion = this.questionList[index + 1];
      this.callActualQuestion(nextQuestion['idQuestao'] || nextQuestion['id']);
    }
  }

  callActualQuestion(questionId: number): void {
    this.sendAnswerToServer().then(() => {
      this.loadQuestion(questionId);
    });
  }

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

  async endAttempt(): Promise<void> {
    this.submittingProva = true;
    this.stopTimer();

    try {
      await this.sendAnswerToServer();
      
      await this.provaService.saveProvaEndTime(this.dataId).toPromise();

      const isGuest = localStorage.getItem('isGuest') === 'true';
      Swal.fire({
        icon: 'success',
        title: 'Prova Finalizada!',
        text: isGuest
          ? 'Sua prova foi finalizada. Responda uma rápida pesquisa antes de ver o resultado!'
          : 'Sua prova foi finalizada com sucesso.',
        confirmButtonText: isGuest ? 'Responder Pesquisa' : 'Ver Resultado',
      }).then(() => {
        if (isGuest) {
          this.router.navigate(['/prova/survey', this.dataId]);
        } else {
          this.router.navigate(['/prova/solved/', this.dataId]);
        }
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

  getAlternativeLetter(index: number): string {
    return String.fromCharCode(65 + index); // A, B, C, D, E...
  }

  getAnsweredCount(): number {
    return this.questionList.filter(q => q.resposta != null).length;
  }

  getUnansweredCount(): number {
    return this.questionList.filter(q => q.resposta == null).length;
  }
}
