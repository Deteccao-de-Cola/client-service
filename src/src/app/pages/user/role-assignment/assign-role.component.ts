// src/app/components/assign-multiple-roles/assign-multiple-roles.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Role, RoleAssignmentService } from '../shared/role-assignment.service';
import { User } from '../shared/user';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-assign-role',
  templateUrl: './assign-role.component.html',
  styleUrls: ['./assign-role.component.scss']
})
export class AssignMultipleRolesComponent implements OnInit {
  roleForm: FormGroup;
  roles: Role[] = [];
  allUsers: User[] = [];
  usersInRole: User[] = [];
  selectedRole: Role | null = null;
  loading = false;
  loadingUsers = false;
  saving = false;

  usersPage: any;
  page = 1;
  query = '';

  selectedUserIds: Set<number> = new Set();

  constructor(
    private fb: FormBuilder,
    private userService: RoleAssignmentService 
  ) {
    this.roleForm = this.fb.group({
      roleId: [null, Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadRoles();
    this.getData(1, '');
  }

  loadRoles(): void {
    this.userService.getRoles().subscribe((roles) => {
      this.roles = roles['data'];
    });
  }

  getData(page: number, query: string): void {
    this.loadingUsers = true;
    this.userService.getUsers(page, query).subscribe((resp) => {
        this.usersPage = resp;
        this.page = page;
        // a seleção fica em selectedUserIds, então sobrevive à troca de página/pesquisa
        this.allUsers = resp['data'].map(user => ({ ...user, selected: this.selectedUserIds.has(user.id) }));
        this.loadingUsers = false;
    });
  }

  searchDatabase(query: string): void {
    this.query = query;
    this.getData(1, query);
  }

  changePage(page: number): void {
    this.getData(page, this.query);
  }

  onRoleChange(event: any): void {
    const roleId = event.target.value;
    if (roleId) {
      this.loadUsersFromRole(Number(roleId));
    } else {
      this.usersInRole = [];
      this.selectedUserIds.clear();
      this.updateUserSelections();
    }
  }

  loadUsersFromRole(roleId: number): void {
    this.loading = true;
    this.selectedRole = this.roles.find(r => r.id === roleId) || null;

    this.userService.geUsersFromRole(roleId).subscribe((users) => {
      this.usersInRole = users;
      this.selectedUserIds = new Set(users.map((u: User) => u.id));
    
      this.updateUserSelections();
      
      this.loading = false;
      
    });
  }

  updateUserSelections(): void {
    this.allUsers = this.allUsers.map(user => ({
      ...user,
      selected: this.selectedUserIds.has(user.id)
    }));
  }

  toggleUserSelection(user: User): void {
    if (this.selectedUserIds.has(user.id)) {
      this.selectedUserIds.delete(user.id);
    } else {
      this.selectedUserIds.add(user.id);
    }
    user.selected = !user.selected;
  }

  get allUsersSelected(): boolean {
    return this.allUsers.length > 0 && 
           this.allUsers.every(user => this.selectedUserIds.has(user.id));
  }

  get someUsersSelected(): boolean {
    const selectedCount = this.allUsers.filter(user => this.selectedUserIds.has(user.id)).length;
    return selectedCount > 0 && selectedCount < this.allUsers.length;
  }

  saveRoleAssignments(): void {
    const roleId = this.roleForm.get('roleId')?.value;
    
    if (!roleId) {
      Swal.fire({
        icon: 'warning',
        title: 'Aviso',
        text: 'Por favor, selecione um papel',
        confirmButtonColor: '#cb0c9f'
      });
      return;
    }

    this.saving = true;
    const userIdsArray = Array.from(this.selectedUserIds);

    this.userService.assignMultipleRoles(roleId, userIdsArray).subscribe(() => {
        this.saving = false;
        this.loadUsersFromRole(Number(roleId));

        Swal.fire({
          icon: 'success',
          title: 'Sucesso',
          text: `Papeis atribuidos com sucesso`,
          timer: 4000,
          showConfirmButton: false,
          position: 'top-end'
        });
    });
  }

  resetSelections(): void {
    this.roleForm.reset();
    this.selectedRole = null;
    this.usersInRole = [];
    this.selectedUserIds.clear();
    this.updateUserSelections();
  }

  getSelectedCount(): number {
    return this.selectedUserIds.size;
  }
}