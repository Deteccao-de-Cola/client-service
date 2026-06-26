import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListProvaComponent } from './list-prova/list-prova.component';
import { CreateProvaComponent } from './create-prova/create-prova.component';
import { CommonModule } from '@angular/common';
import { SelectQuestionsComponent } from './select-questions/select-questions.component';
import { UpdateProvaComponent } from './update-prova/update-prova.component';
import { ContestListComponent } from './list-student-contest/contest-list.component';
import { SolveContestComponent } from './solve-contest/solve-contest.component';
import { SolvedContestsComponent } from './solved-contests/solved-contests.component';
import { GetSolvedByTrainComponent } from './contest-user-status/get-solved-by-train.component';
import { DashboardProvaComponent } from './dashboard-prova/dashboard-prova.component';
import { ImportProvaComponent } from './import-prova/import-prova.component';
import { SurveyComponent } from './survey/survey.component';

const routes: Routes = [
  {
    path: '',
    component: ListProvaComponent
  },
  {
    path : 'dashboard',
    component: DashboardProvaComponent,
    data: {animtion: 'openClosePage'}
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
    path: 'import',
    component: ImportProvaComponent,
    data: {animtion: 'openClosePage'}
  },
  {
    path : 'list-contests',
    component: ContestListComponent,
    data: {animtion: 'openClosePage'}
  },
  {
    path : 'solve/:id',
    component: SolveContestComponent,
    data: {animtion: 'openClosePage'}
  },
  {
    path : 'my-contests',
    component: SolvedContestsComponent,
    data: {animtion: 'openClosePage'}
  },
  {
    path : 'solved/:idAplicacao',
    component: GetSolvedByTrainComponent,
    data: {animtion: 'openClosePage'}
  },
  {
    path : 'survey/:idAplicacao',
    component: SurveyComponent,
    data: {animtion: 'openClosePage'}
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes),    CommonModule  ],
  exports: [RouterModule]
})
export class ProvaRoutingModule { }
