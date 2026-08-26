import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { forkJoin } from 'rxjs';
import { AuthService } from '../../services/api-auth/auth.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-guest-login',
  templateUrl: './guest-login.component.html',
  styleUrls: ['./guest-login.component.scss'],
})
export class GuestLoginComponent implements OnInit {
  loading = false;
  disabled = false;

  guestForm = this.fb.group({
    name:        ['', Validators.compose([Validators.required, Validators.maxLength(255)])],
    cpf:         [''],
    consentimento: [false, Validators.requiredTrue],
  });

  get name()          { return this.guestForm.get('name'); }
  get cpf()           { return this.guestForm.get('cpf'); }
  get consentimento() { return this.guestForm.get('consentimento'); }

  modalAberto = false;
  abrirTermos(event: Event) { event.preventDefault(); this.modalAberto = true; }
  fecharTermos()             { this.modalAberto = false; }

  constructor(
    private fb: FormBuilder,
    private router: Router,
    public authService: AuthService,
  ) {}

  ngOnInit(): void {
    this.authService.getIfIsLogged().subscribe({
      next: (resp) => {
        if (resp.body?.status === 'auth') {
          const isGuest = localStorage.getItem('isGuest') === 'true';
          if (isGuest) {
            this.router.navigate(['/prova/solve/9001']);
          } else {
            this.router.navigate(['/prova/dashboard']);
          }
        }
      },
      error: () => {}
    });
  }

  submitGuest(): void {
    if (this.guestForm.invalid || this.loading) return;

    this.loading  = true;
    this.disabled = true;

    this.authService.guestLogin(this.guestForm.value).subscribe({
      next: (resp: any) => {
        forkJoin({
          permissions: this.authService.getUserPermission(),
          userInfo:    this.authService.getLoggedUserInfo(),
        }).subscribe({
          next: (result) => {
            localStorage.setItem('permissions',
              JSON.stringify(result.permissions['data'].map((x: any) => x.name)));
            localStorage.setItem('userInfo', JSON.stringify(result.userInfo['data']));
            localStorage.setItem('isGuest', 'true');

            this.loading  = false;
            this.disabled = false;
            this.router.navigate(['/prova/solve', resp.idAplicacao ?? 9001]);
          },
          error: () => {
            this.loading  = false;
            this.disabled = false;
            Swal.fire({ icon: 'error', title: 'Erro', text: 'Não foi possível carregar as permissões.' });
          }
        });
      },
      error: (err) => {
        this.loading  = false;
        this.disabled = false;
        const msg = err?.error?.message ?? 'Não foi possível realizar o login. Tente novamente.';
        Swal.fire({ icon: 'error', title: 'Erro no login', text: msg });
      }
    });
  }
}
