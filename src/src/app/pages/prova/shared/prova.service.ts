import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Prova } from './prova';
import { List } from 'src/app/services/list/list';

@Injectable({
  providedIn: 'root'
})
export class ProvaService {
  constructor(private http: HttpClient) { }
  private API_URL = environment.API_URL;

  listAll(urlFragment: string, page: number, query: string, searchable: string, forms?: any): Observable<List> {
    let queryParams = new HttpParams();
    queryParams = queryParams.append("titulo", query);
    queryParams = queryParams.append("page", page);
    queryParams = queryParams.append("per_page", 15);
    
    if (forms && forms.idAssunto) {
      queryParams = queryParams.append("idAssunto[]", forms.idAssunto === null ? '' : forms.idAssunto);
    }

    // filtros de lista (várias opções marcadas): turmas[]=A&turmas[]=B
    ['turmas', 'areas'].forEach(campo => {
      (forms?.[campo] ?? []).forEach((valor: string) => {
        queryParams = queryParams.append(campo + '[]', valor);
      });
    });

    // filtros de valor único: só vão se estiverem preenchidos
    ['anoAplicacao', 'serie', 'periodo'].forEach(campo => {
      if (forms?.[campo]) {
        queryParams = queryParams.append(campo, forms[campo]);
      }
    });

    return this.http.get<List>(this.API_URL + urlFragment, { params: queryParams });
  }

  // Valores que os filtros da listagem podem assumir (anos, séries, períodos e áreas das provas)
  getFiltros(): Observable<any> {
    return this.http.get<any>(this.API_URL + 'provas/filtros');
  }

  verifyUnique(titulo: string): Observable<any> {
    return this.http.post<any>(this.API_URL + 'provas/verify-unique', { titulo });
  }

  create(provaData: any): Observable<any> {
    return this.http.post<Prova>(this.API_URL + 'provas', provaData);
  }

  getDataById(id: number): Observable<any> {
    return this.http.get<Prova>(this.API_URL + 'provas/' + id);
  }

  updateDataInputs(id: number, formData: any): Observable<any> {
    return this.http.put<Prova>(this.API_URL + 'provas/' + id, formData);
  }

  delete(id: number): Observable<any> {
    return this.http.delete<any>(this.API_URL + 'provas/' + id);
  }

  getQuestionIdsFromContest(idProva: number): Observable<any> {
    return this.http.get<any>(this.API_URL + 'provas/' + idProva + '/questions');
  }

  getContestByUserId(): Observable<any> {
    return this.http.get<any>(this.API_URL + 'provas/user/solved');
  }

  getUserContest(idAplicacao: number): Observable<any> {
    return this.http.get<any>(this.API_URL + 'provas/' + idAplicacao + '/user-contest');
  }

  initProva(idAplicacao: number): Observable<any> {
    return this.http.post<any>(this.API_URL + 'provas/init', { idAplicacao });
  }

  checkProvaStatus(idAplicacao: number): Observable<any> {
    return this.http.post<any>(this.API_URL + 'provas/status', { idAplicacao });
  }

  saveProvaEndTime(idAplicacao: number): Observable<any> {
    return this.http.post<any>(this.API_URL + 'provas/finalize', { idAplicacao });
  }

  getResults(idAplicacao: number): Observable<any> {
    return this.http.post<any>(this.API_URL + 'provas/results', { idAplicacao });
  }

  storeAplicacao(idProva: number, data: any): Observable<any> {
    return this.http.post<any>(this.API_URL + 'provas/' + idProva + '/aplicacoes', data);
  }

  updateAplicacao(idProva: number, idAplicacao: number, data: any): Observable<any> {
    return this.http.put<any>(this.API_URL + 'provas/' + idProva + '/aplicacoes/' + idAplicacao, data);
  }

  deleteAplicacao(idProva: number, idAplicacao: number): Observable<any> {
    return this.http.delete<any>(this.API_URL + 'provas/' + idProva + '/aplicacoes/' + idAplicacao);
  }

  listAllProvas(): Observable<any> {
    return this.http.get<any>(this.API_URL + 'provas');
  }
  
  updateQuestionsInputs(id:number, formData:any): Observable<any> {
    return this.http.post<Prova>(this.API_URL+'provas/'+id+'/questions',formData ,{ headers: { 'X-Skip-Interceptor': 'true' } });
  }

  getAll(): Observable<Prova[]> {
    return this.http.get<Prova[]>(this.API_URL + 'provas');
  }

  listUserContests(): Observable<any> {
    return this.http.get<any>(this.API_URL + 'provas/user/solved');
  }

  generateReportJaccard(examId, jaccardIndex): Observable<any> {
    return this.http.get<any>(this.API_URL + 'api/detection/jaccard',{params: {examId: examId, jaccardIndex: jaccardIndex}});
  }

  collectUsersResponses(examId){
    return this.http.get<any>(this.API_URL + 'provas/answers',{params: {examId: examId}});
  }

  generateReportDemearauLevenshtein(examId, jaccardIndex): Observable<any> {
    return this.http.get<any>(this.API_URL + 'api/detection/damerau-levenshtein',{params: {examId: examId, jaccardIndex: jaccardIndex}});
  }

  generateUnifiedReport(examId, jaccardIndex, metric: 'jaccard' | 'dl' | 'both' | 'kmeans' = 'both', force = false): Observable<any> {
    const params: any = { examId, jaccardIndex, metric };
    if (force) params.force = 1;
    return this.http.get<any>(this.API_URL + 'api/detection/comparison', { params });
  }

  getStatusProcessamento(processamentoId: number): Observable<any> {
    return this.http.get<any>(this.API_URL + `api/detection/status/${processamentoId}`);
  }

  getEntregaJaccardAnalytics(force = false): Observable<any> {
    const params: any = {};
    if (force) params.force = 1;
    return this.http.get<any>(this.API_URL + 'api/detection/entrega-jaccard', { params });
  }

  getTestePermutacaoEntregaJaccard(force = false, permutacoes = 2000): Observable<any> {
    const params: any = { permutacoes };
    if (force) params.force = 1;
    return this.http.get<any>(this.API_URL + 'api/detection/entrega-jaccard/permutacao', { params });
  }

  getAnaliseGeral(): Observable<any> {
    return this.http.get<any>(this.API_URL + 'api/detection/analise-geral');
  }

  importarCSV(formData: FormData): Observable<any> {
    return this.http.post<any>(this.API_URL + 'api/detection/importar-csv', formData, {
      reportProgress: true,
      observe: 'events',
    });
  }
}