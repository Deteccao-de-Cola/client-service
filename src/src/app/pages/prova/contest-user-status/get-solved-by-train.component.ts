import { Component } from '@angular/core';
import Chart from 'chart.js/auto';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ProvaService } from '../shared/prova.service';
import { Questao } from '../shared/prova';
import { QuestaoService } from '../../questao/shared/questao.service';

@Component({
  selector: 'get-solved-by-train',
  templateUrl: './get-solved-by-train.component.html',
  styleUrls: ['./get-solved-by-train.component.scss']
})
export class GetSolvedByTrainComponent {
  collapsed = true;
  questionList: Questao[];
  chartNames: string[];
  state: boolean[] = [];
  correctAnswer: string[] = [];
  userChoices: string[] = [];
  idAplicacao: number;
  idProva: number;
  totalQuestions: number;
  graphLoaded = false;
  contestResults: any;

  constructor(
    private questaoService: QuestaoService,
    private route: ActivatedRoute,
    private router: Router,
    private provaService: ProvaService
  ) {}

  ngOnInit() {
    this.idAplicacao = Number(this.route.snapshot.paramMap.get('idAplicacao'));

    this.provaService.getResults(this.idAplicacao).subscribe((resp) => {
      this.contestResults = resp['data'];
      this.idProva = resp['data']['idProva'];

      if (resp['data']?.['stats']) {
        this.renderResultStats(resp['data']['stats']);
      }

      this.provaService.getQuestionIdsFromContest(this.idProva).subscribe((qResp) => {
        const questionIds = qResp['data'].map((x) => x.id);

        this.questaoService.getQuestionListByUserResponse(questionIds, this.idAplicacao).subscribe((subResp) => {
          if (subResp['error'] && subResp['error'] !== "") {
            Swal.fire({
              position: 'center',
              icon: 'error',
              title: subResp['error'],
            }).then(() => {
              this.router.navigate(['/all-provas']);
            });
            return;
          }

          this.questionList = subResp['data'];
          this.totalQuestions = this.questionList.length;
          this.finalResult(subResp);
          this.generateCorrectAnswers(subResp);

          localStorage.removeItem("train-questions");
        });
      });
    });
  }

  generateCorrectAnswers(resp) {
    for (const question of resp['data']) {
      const qId = question['id'];

      const correctAlt = question['alternativas']?.find((x) => x.alternativaCorreta);
      if (correctAlt) {
        this.correctAnswer[qId] = correctAlt['descricao'];
      }

      if (question['respostas']?.[0]) {
        const userAlt = question['alternativas']?.find(
          (x) => x.id === question['respostas'][0]['resposta']
        );
        if (userAlt) {
          this.userChoices[qId] = userAlt['descricao'];
        }
      }
    }
  }

  calculateStudentMark(resp) {
    let correct = 0, incorrect = 0, unanswered = 0;
    for (const x of resp['data']) {
      const chosen = x['respostas']?.[0]?.resposta;
      if (chosen == null) {
        unanswered++;
      } else if (x['alternativas']?.find((a) => a.id === chosen)?.alternativaCorreta) {
        correct++;
      } else {
        incorrect++;
      }
    }
    const total = resp['data'].length;
    return [correct, incorrect, unanswered, total];
  }

  finalResult(resp) {
    const [correct, incorrect, unanswered, total] = this.calculateStudentMark(resp);

    new Chart('resultChart', {
      type: 'doughnut',
      data: {
        labels: ['Certas', 'Erradas', 'Não respondidas'],
        datasets: [{
          label: 'Resultado',
          data: [correct, incorrect, unanswered],
          backgroundColor: [
            'rgb(75, 192, 192)',
            'rgb(255, 36, 0)',
            'rgb(180, 180, 180)',
          ],
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: { position: 'top' },
          title: {
            display: true,
            text: `Total: ${correct}/${total} questões corretas`
          }
        }
      }
    });
  }

  renderResultStats(stats) {
    if (stats.questionResults) {
      const results = stats.questionResults;
      const correct = results.filter(r => r.correct === 1).length;
      const total = results.length;

      console.log(`Statistics: ${correct}/${total} correct answers`);
    }
  }

  isAnswerCorrect(item: any): boolean {
    const chosen = item.respostas?.[0]?.resposta;
    return item.alternativas?.find((a) => a.id === chosen)?.alternativaCorreta ?? false;
  }

  getPercentages(data) {
    const array = [];
    
    if (!data || data.length === 0) {
      return [0, 100];
    }

    if (data.length > 1) {
      data.forEach(item => {
        const total = item.Total || item.total || 0;
        const corrects = item.Corrects || item.corrects || 0;
        const percentage = total > 0 ? (corrects * 100) / total : 0;
        array.push(percentage);
      });
    } else {
      const item = data[0];
      const total = item.Total || item.total || 0;
      const corrects = item.Corrects || item.corrects || 0;
      const percentage = total > 0 ? (corrects * 100) / total : 0;
      array.push(percentage);
      array.push(100 - percentage);
    }
    
    return array;
  }

}