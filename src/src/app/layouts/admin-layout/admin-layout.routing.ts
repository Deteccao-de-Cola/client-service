import { RouterModule, Routes } from '@angular/router';

import { UserProfileComponent } from '../../pages/user/user-profile/user-profile.component';
import { NgModule } from '@angular/core';
import { UserComponent } from 'src/app/pages/user/user.component';
import { UserStatusComponent } from 'src/app/pages/user/user-status/user-status.component';
import { QuestaoRoutingModule } from 'src/app/pages/questao/questao-routing.module';
import { QuestaoComponent } from 'src/app/pages/questao/questao.component';
import { AlternativaComponent } from 'src/app/pages/alternativa/alternativa.component';


export const AdminLayoutRoutes: Routes = [
  {
    path: 'role',
      loadChildren: () => import('./../../pages/role/role-routing.module').then(m => m.RolesRoutingModule),
    },
    { path: 'user-profile',   component: UserProfileComponent },
    {
      path: 'permission',
      loadChildren: () => import('./../../pages/permission/permission-routing.module').then(m => m.PermissionRoutingModule)
    },
    {
      path: 'user',
      component: UserComponent,
      loadChildren: () => import('./../../pages/user/user.module').then(m => m.UserModule)
    },
    {
      path: 'user',
      component: UserComponent,
      loadChildren: () => import('./../../pages/user/user.module').then(m => m.UserModule)
    },
    {
      path: 'overview',
      component: UserStatusComponent,
      loadChildren: () => import('./../../pages/user/user.module').then(m => m.UserModule)
    },
    {
      path: 'questao',
      component: QuestaoComponent,
      loadChildren: () => import('./../../pages/questao/questao.module').then(m => m.QuestaoModule)
    },
    {
      path: 'prova',
      component: QuestaoComponent,
      loadChildren: () => import('./../../pages/prova/prova.module').then(m => m.ProvaModule)
    },
    {
      path: 'alternativa',
      component: AlternativaComponent,
      loadChildren: () => import('./../../pages/alternativa/alternativa.module').then(m => m.AlternativaModule)
    },
    
    
];

@NgModule({
  imports: [RouterModule.forChild(AdminLayoutRoutes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
