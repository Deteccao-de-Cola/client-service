import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListQuestaoComponent } from './list-questao/list-questao.component';
import { CreateQuestaoComponent } from './create-questao/create-questao.component';
import { UpdateQuestaoComponent } from './update-questao/update-questao.component';
import { CommonModule } from '@angular/common';

const routes: Routes = [
  {
    path: '',
    component: ListQuestaoComponent
  },
  {
    path: 'update/:id',
    component: UpdateQuestaoComponent,
    data: { animation: 'openClosePage' }
  },
  {
    path: 'create',
    component: CreateQuestaoComponent,
    data: { animation: 'openClosePage' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes), CommonModule],
  exports: [RouterModule]
})
export class QuestaoRoutingModule { }
