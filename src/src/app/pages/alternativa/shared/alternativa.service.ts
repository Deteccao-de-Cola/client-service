import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
import { Alternativa } from './alternativa';

@Injectable({
  providedIn: 'root'
})
export class AlternativaService {
  constructor(private http: HttpClient) { }
  private API_URL = environment.API_URL;

  listAllAlternativas() {
    return this.http.get<any>(this.API_URL + "/alternativas");
  }

  getAll() {
    return this.http.get<Alternativa[]>(this.API_URL + "alternativas");
  }

  getDataById(id: number): Observable<any> {
    return this.http.get<Alternativa>(this.API_URL + 'alternativas/' + id);
  }

  updateDataInputs(id: number, formData: any): Observable<any> {
    return this.http.put<Alternativa>(this.API_URL + 'alternativas/' + id, formData);
  }

  create(formData: any): Observable<any> {
    return this.http.post<Alternativa>(this.API_URL + 'alternativas', formData);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(this.API_URL + 'alternativas/' + id);
  }
}