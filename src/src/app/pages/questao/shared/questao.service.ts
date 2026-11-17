import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Questao } from './questao';

@Injectable({
  providedIn: 'root'
})
export class QuestaoService {
  constructor(private http: HttpClient) { }
  private API_URL = environment.API_URL;

  listAll(endpoint: string, page: number, query: string, fieldName: string, filters?: any): Observable<any> {
    let params = new HttpParams()
      .set('page', page.toString())
      .set('descricao', query || '');

    if (filters?.idProva) {
      params = params.set('idProva', filters.idProva);
    }

    if (filters?.areaConhecimento) {
      params = params.set('areaConhecimento', filters.areaConhecimento);
    }

    return this.http.get<any>(this.API_URL + 'questoes', { params });
  }

  getAll(): Observable<Questao[]> {
    return this.http.get<Questao[]>(this.API_URL + 'questoes');
  }

  getDataById(id: number): Observable<any> {
    return this.http.get<Questao>(this.API_URL + 'questoes/' + id);
  }

  create(formData: any): Observable<any> {
    return this.http.post<Questao>(this.API_URL + 'questoes', formData);
  }

  updateDataInputs(id: number, formData: any): Observable<any> {
    return this.http.put<Questao>(this.API_URL + 'questoes/' + id, formData);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.API_URL + 'questoes/' + id);
  }

  verifyUnique(descricao: string): Observable<any> {
    return this.http.post(this.API_URL + 'questoes/verify-unique', { descricao });
  }

  getStudentQuestions(filters?: any): Observable<any> {
    let params = new HttpParams();
    
    if (filters?.descricao) params = params.set('descricao', filters.descricao);
    if (filters?.idProva) params = params.set('idProva', filters.idProva);
    if (filters?.questionType) params = params.set('questionType', filters.questionType);
    if (filters?.questionMode) params = params.set('questionMode', filters.questionMode);

    return this.http.get(this.API_URL + 'questoes/student', { params });
  }

  submitAnswer(questaoId: number, selectedId: number, idAplicacao: number): Observable<any> {
    return this.http.post(this.API_URL + `questoes/${questaoId}/answer`, {
      selectedId,
      idAplicacao
    });
  }

  getQuestionFromExam(idAplicacao: number, idQuestao: number): Observable<any> {
    return this.http.get(this.API_URL + `questoes/exam/${idAplicacao}/question/${idQuestao}`);
  }

  getQuestionListByUserResponse(questionList: number[], idAplicacao: number): Observable<any> {
    return this.http.post(this.API_URL + 'questoes/list/by-response', {
      questionList: [questionList.join(',')],
      idAplicacao
    });
  }

  getSingleQuestionResponse(questionId: number): Observable<any> {
    return this.http.post(this.API_URL + 'questoes/response/single', {
      questionList: [questionId.toString()]
    });
  }

  getCorrection(questaoId: number): Observable<any> {
    return this.http.get(this.API_URL + `questoes/${questaoId}/correction`);
  }

  pickCorrection(questaoId: number, correctionId: number): Observable<any> {
    return this.http.post(this.API_URL + `questoes/${questaoId}/select-correction`, {
      idCorrecao: correctionId
    });
  }
}