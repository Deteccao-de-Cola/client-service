import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListAlternativaComponent } from './list-alternativa/list-alternativa.component';
import { UpdateAlternativaComponent } from './update-alternativa/update-alternativa.component';
import { CreateAlternativaComponent } from './create-alternativa/create-alternativa.component';
import { CommonModule } from '@angular/common';

const routes: Routes = [
  {
    path: '',
    component: ListAlternativaComponent
  },
  {
    path: 'update/:id',
    component: UpdateAlternativaComponent,
    data: { animation: 'openClosePage' }
  },
  {
    path: 'create',
    component: CreateAlternativaComponent,
    data: { animation: 'openClosePage' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule]
})
export class AlternativaRoutingModule { }