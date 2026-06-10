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
    this.idProva = Number(this.route.snapshot.queryParamMap.get('idProva'));

    this.provaService.getQuestionIdsFromContest(this.idProva).subscribe((resp) => {
      const questionIds = resp['data'].map((x) => x.id);

      this.questaoService.getQuestionListByUserResponse(questionIds, this.idProva).subscribe((subResp) => {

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

    this.provaService.getResults(this.idAplicacao).subscribe((resp) => {
      this.contestResults = resp['data'];
      
      if (resp['data']) {
        if (resp['data']['stats']) {
          this.renderResultStats(resp['data']['stats']);
        }
      }
    });
  }

  generateCorrectAnswers(resp) {
    for (const question of resp['data']) {

      const correctAlt = question['alternativas']?.find(
        (x) => x.idAlternativa === question['opcaoCorreta']
      );
      
      if (correctAlt) {
        this.correctAnswer[question['idQuestao']] = correctAlt['descricao'];
      }

      // Find user's chosen answer
      if (question['responde'] && question['responde'][0]) {
        const userAlt = question['alternativas']?.find(
          (x) => x.idAlternativa === question['responde'][0]['resposta']
        );
        
        if (userAlt) {
          this.userChoices[question['idQuestao']] = userAlt['descricao'];
        }
      }
    }
    console.log('Correct answers:', this.correctAnswer);
    console.log('User choices:', this.userChoices);
  }

  calculateStudentMark(resp) {
    const totalCorretas = resp['data']
      .map((x) => {
        const hasResponse = x['responde'] && x['responde'][0] !== undefined;
        const isCorrect = hasResponse && x['opcaoCorreta'] === x['responde'][0]['resposta'];
        return isCorrect ? 1 : 0;
      })
      .reduce((partialSum, a) => partialSum + a, 0);
    
    const total = resp['data'].length;
    return [totalCorretas, total];
  }

  finalResult(resp) {
    const [correct, total] = this.calculateStudentMark(resp);
    const incorrect = total - correct;

    new Chart('resultChart', {
      type: 'doughnut',
      data: {
        labels: ['Certas', 'Erradas'],
        datasets: [{
          label: 'Resultado',
          data: [correct, incorrect],
          backgroundColor: [
            'rgb(75, 192, 192)',
            'rgb(255, 36, 0)',
          ],
          borderWidth: 0,
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'top',
          },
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