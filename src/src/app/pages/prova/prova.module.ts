import { NgModule } from '@angular/core';
import { ProvaRoutingModule } from './prova-routing.module';
import { CreateProvaComponent } from './create-prova/create-prova.component';
import { UpdateProvaComponent } from './update-prova/update-prova.component';
import {  FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ListProvaComponent } from './list-prova/list-prova.component';
import { CommonModule } from '@angular/common';
import { ProvaComponent } from './prova.component';
import { DynamicTableModule } from 'src/app/shared/dynamic-table/dynamic-table.module';
import { DyamicSelectModule } from 'src/app/shared/dyamic-select/dyamic-select.module';
import { CollapseAccordionModule } from 'src/app/shared/collapse-accordion/collapse-accordion.module';
import { FlatpickrModule } from 'angularx-flatpickr';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { SelectQuestionsComponent } from './select-questions/select-questions.component';
import { QuestaoModule } from 'src/app/pages/questao/questao.module'
import { ModalModule } from 'src/app/shared/modal/modal.module';
import { PreviewModalComponent } from './preview-modal/preview-modal.component';
import { ProvaItemComponent } from './shared/prova-item/prova-item.component';
import { DynamicVideoListModule } from 'src/app/shared/dynamic-video-list/dynamic-video-list.module';
import { TrucanteStringPipeModule } from 'src/app/shared/truncateStringPipe/trucante-string.module';
import { ViewProvaComponent } from './view-prova/view-prova.component';
import { TreeviewModule } from "ngx-treeview";
import { NgbCollapse, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { DynamicPaginatorModule } from 'src/app/shared/dynamic-paginator/dynamic-paginator.module';
import { GuardPipeModule } from 'src/app/shared/guard-pipe/guard-pipe.module';
import { SelectableQuestaoListComponent } from './selectable-questao-list/selectable-questao-list.component';
import { ContestListComponent } from './list-student-contest/contest-list.component';
import { SolveContestComponent } from './solve-contest/solve-contest.component';
import { SolvedContestsComponent } from './solved-contests/solved-contests.component';
import { GetSolvedByTrainComponent } from './contest-user-status/get-solved-by-train.component';
import { ContestUserStatusComponent } from './user-status/contest-user-status.component';
import { DashboardProvaComponent } from './dashboard-prova/dashboard-prova.component';
import { ImportProvaComponent } from './import-prova/import-prova.component';
import { SurveyComponent } from './survey/survey.component';

@NgModule({
  declarations: [
    ProvaComponent,
    CreateProvaComponent,
    UpdateProvaComponent,
    ListProvaComponent,
    SelectQuestionsComponent,
    PreviewModalComponent,
    ProvaItemComponent,
    ViewProvaComponent,
    SelectableQuestaoListComponent,
    ContestListComponent,
    SolveContestComponent,
    SolvedContestsComponent,
    GetSolvedByTrainComponent,
    ContestUserStatusComponent,
    DashboardProvaComponent,
    ImportProvaComponent,
    SurveyComponent,
  ],
  imports: [
    ProvaRoutingModule,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
    DynamicTableModule,
    DyamicSelectModule,
    CollapseAccordionModule,
    FlatpickrModule,
    CKEditorModule,
    ModalModule,
    TrucanteStringPipeModule,
    DynamicVideoListModule,
    TreeviewModule.forRoot(),
    QuestaoModule,
    DynamicPaginatorModule,
    GuardPipeModule,
    NgbNavModule,
    NgbCollapse,
  ],
  exports:[
    CreateProvaComponent,
    UpdateProvaComponent,
    ListProvaComponent
  ]
})
export class ProvaModule { }
