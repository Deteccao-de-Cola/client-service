// src/app/services/role-assignment.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface User {
  id: number;
  name: string;
  email: string;
  roles?: Role[];
}

export interface Role {
  id: number;
  name: string;
}

@Injectable({
  providedIn: 'root'
})
export class RoleAssignmentService {
  private API_URL = environment.API_URL;

  constructor(private http: HttpClient) {}

  assignSingleRole(userId: number, roleId: number): Observable<any> {
    return this.http.post(`${this.API_URL}assign-single-role`, {
      userId,
      roleId
    });
  }

  assignMultipleRoles(roleId: number, userIds: number[]): Observable<any> {
    return this.http.post(`${this.API_URL}assign-roles`, {
      userId: userIds,  // Array of user IDs
      roleId: roleId    // Single role ID as integer
    });
  }

  getUsers(): Observable<any[]> {
    return this.http.get<User[]>(`${this.API_URL}users`);
  }

  getRoles(): Observable<Role[]> {
    return this.http.get<Role[]>(`${this.API_URL}roles`);
  }

  getUserRoles(userId: number): Observable<Role[]> {
    return this.http.get<Role[]>(`${this.API_URL}users/${userId}/roles`);
  }

  geUsersFromRole(roleId: number): any {
    return this.http.get<Role[]>(`${this.API_URL}role/assign-role`, {params: {'roleId' : roleId}});
  }
}