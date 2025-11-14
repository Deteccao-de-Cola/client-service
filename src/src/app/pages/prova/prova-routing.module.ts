import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListProvaComponent } from './list-prova/list-prova.component';
import { CreateProvaComponent } from './create-prova/create-prova.component';
import { CommonModule } from '@angular/common';
import { SelectQuestionsComponent } from './select-questions/select-questions.component';
import { UpdateProvaComponent } from './update-prova/update-prova.component';
import { ContestListComponent } from './list-student-contest/contest-list.component';

const routes: Routes = [
  {
    path : '',
    component: ListProvaComponent
  },
  {
    path : 'select/questao/:id',
    component: SelectQuestionsComponent,
    data: {animtion: 'openClosePage'}
  },
  {
    path: 'update/:id',
    component: UpdateProvaComponent,
    data: {animtion: 'openClosePage'}
  },
  {
    path : 'create',
    component: CreateProvaComponent,
    data: {animtion: 'openClosePage'}
  },
  {
    path : 'list-contests',
    component: ContestListComponent,
    data: {animtion: 'openClosePage'}
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes),    CommonModule  ],
  exports: [RouterModule]
})
export class ProvaRoutingModule { }
