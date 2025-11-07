// src/app/components/assign-multiple-roles/assign-multiple-roles.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Role, RoleAssignmentService } from '../shared/role-assignment.service';
import { User } from '../shared/user';

@Component({
  selector: 'app-assign-role',
  templateUrl: './assign-role.component.html',
  styleUrls: ['./assign-role.component.scss']
})
export class AssignMultipleRolesComponent implements OnInit {
  assignForm: FormGroup;
  users: User[] = [];
  roles: Role[] = [];
  selectedRoles: string[] = [];
  loading = false;
  successMessage = '';
  errorMessage = '';
  usersList = []; 
  rolesList = []; 

  constructor(
    private fb: FormBuilder,
    private roleService: RoleAssignmentService
  ) {
    this.assignForm = this.fb.group({
      userId: ['', [Validators.required]],
      roleId: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.loadUsers();
    this.loadRoles();
  }

  loadUsers(): void {
    this.roleService.getUsers().subscribe({
      next: (users) => {
        console.log("users", users)  
        this.users = users
        
      },
      error: (err) => console.error('Erro ao carregar usuários', err)
    });
  }

  loadRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (roles) => this.roles = roles,
      error: (err) => console.error('Erro ao carregar papéis', err)
    });
  }

  onUserChange(): void {
    const userId = this.assignForm.get('userId')?.value;
    if (userId) {
      this.roleService.getUserRoles(userId).subscribe({
        next: (userRoles) => {
          this.selectedRoles = userRoles.map(role => role.name);
        },
        error: (err) => console.error('Erro ao carregar papéis do usuário', err)
      });
    }
  }

  toggleRole(roleName: string): void {
    const index = this.selectedRoles.indexOf(roleName);
    if (index > -1) {
      this.selectedRoles.splice(index, 1);
    } else {
      this.selectedRoles.push(roleName);
    }
  }

  isRoleSelected(roleName: string): boolean {
    return this.selectedRoles.includes(roleName);
  }

  onSubmit(): void {
      this.loading = true;
      this.successMessage = '';
      this.errorMessage = '';
      console.log("Xa", this.rolesList)
      console.log("Blau", this.usersList)
      const userId = this.assignForm.get('userId')?.value;

      this.roleService.assignMultipleRoles(userId, this.selectedRoles).subscribe({
        next: (response) => {
          this.loading = false;
          this.successMessage = 'Papéis sincronizados com sucesso!';
        },
        error: (err) => {
          this.loading = false;
          this.errorMessage = err.error?.message || 'Erro ao sincronizar papéis';
        }
      });
  }
}