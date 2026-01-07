import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Permissions } from './../../roles-permissions/permissions/permissions';
import { environment } from '../../../../environments/environment'

@Injectable({
  providedIn: 'root'
})
export class PermissionsService {
  private API_URL = environment.API_URL;

  constructor(private http:HttpClient) { }

  getAll() {
    return this.http.get<Permissions[]>(this.API_URL+"permission-all");
  }
}
