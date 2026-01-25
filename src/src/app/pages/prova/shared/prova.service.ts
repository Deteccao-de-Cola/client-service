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

    return this.http.get<List>(this.API_URL + urlFragment, { params: queryParams });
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

  getUserContest(idProva: number): Observable<any> {
    return this.http.get<any>(this.API_URL + 'provas/' + idProva + '/user-contest');
  }

  initProva(idProva: number): Observable<any> {
    return this.http.post<any>(this.API_URL + 'provas/init', { idProva });
  }

  checkProvaStatus(idProva: number): Observable<any> {
    return this.http.post<any>(this.API_URL + 'provas/status', { idProva });
  }

  saveProvaEndTime(idProva: number): Observable<any> {
    return this.http.post<any>(this.API_URL + 'provas/finalize', { idProva });
  }

  getResults(idProva: number): Observable<any> {
    return this.http.post<any>(this.API_URL + 'provas/results', { idProva });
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

  /**
   * Unified comparison endpoint that can calculate both Jaccard and Damerau-Levenshtein metrics
   * @param examId - The exam ID to analyze
   * @param jaccardIndex - Threshold value for filtering results
   * @param metric - Which metric to calculate: 'jaccard', 'dl', or 'both' (default: 'both')
   * @returns Observable with comparison results including both metrics if requested
   */
  generateUnifiedReport(examId, jaccardIndex, metric: 'jaccard' | 'dl' | 'both' = 'both'): Observable<any> {
    return this.http.get<any>(this.API_URL + 'api/detection/comparison', {
      params: {
        examId: examId,
        jaccardIndex: jaccardIndex,
        metric: metric
      }
    });
  }
}