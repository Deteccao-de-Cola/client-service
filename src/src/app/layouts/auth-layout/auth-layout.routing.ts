import { Routes } from '@angular/router';

import { LoginComponent } from '../../pages/login/login.component';
import { RegisterComponent } from '../../pages/register/register.component';
import { ResetPasswordComponent } from 'src/app/pages/reset-password/reset-password.component';
import { ResendAccountConfirmEmailComponent } from '../../pages/resend-account-confirm-email/resend-account-confirm-email.component';
import { GuestLoginComponent } from '../../pages/guest-login/guest-login.component';

export const AuthLayoutRoutes: Routes = [
    { path: 'login',
      component: LoginComponent,
      data: { animation: 'openClosePage' }
    },
    { path: 'guest-login',
      component: GuestLoginComponent,
      data: { animation: 'openClosePage' }
    },
    { path: 'register',       component: RegisterComponent },
    { path: 'resend-account-confirm',       component: ResendAccountConfirmEmailComponent },

    {
      path: 'password-reset',
      component: ResetPasswordComponent,
      loadChildren: () => import('./../../pages/reset-password/reset-password-routing.module').then(m => m.ResetPasswordRoutingModule)
    },
];
