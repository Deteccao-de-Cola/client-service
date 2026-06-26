import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SurveyService {
  private API_URL = environment.API_URL;

  constructor(private http: HttpClient) {}

  submitSurvey(data: { idAplicacao: number | null; respostas: any[] }): Observable<any> {
    return this.http.post<any>(this.API_URL + 'survey', data);
  }
}
