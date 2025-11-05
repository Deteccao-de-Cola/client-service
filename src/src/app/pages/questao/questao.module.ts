import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { QuestaoRoutingModule } from './questao-routing.module';
import { CreateQuestaoComponent } from './create-questao/create-questao.component';
import { UpdateQuestaoComponent } from './update-questao/update-questao.component';
import { ListQuestaoComponent } from './list-questao/list-questao.component';
import { QuestaoComponent } from './questao.component';
import {  FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ImageInputModule } from 'src/app/shared/image-input/image-input.module';
import { DyamicSelectModule } from 'src/app/shared/dyamic-select/dyamic-select.module';
import { FlatpickrModule } from 'angularx-flatpickr';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { DynamicTableModule } from 'src/app/shared/dynamic-table/dynamic-table.module';
import { ModalModule } from 'src/app/shared/modal/modal.module';
import { CollapseAccordionModule } from 'src/app/shared/collapse-accordion/collapse-accordion.module';
import { AlternativaModule } from '../alternativa/alternativa.module';
import { NgbCollapse, NgbCollapseModule, NgbNavModule } from '@ng-bootstrap/ng-bootstrap';
import { DynamicVideoListModule } from 'src/app/shared/dynamic-video-list/dynamic-video-list.module';
import { ViewQuestaoComponent } from './view-questao/view-questao.component';
import { TrucanteStringPipeModule } from 'src/app/shared/truncateStringPipe/trucante-string.module';
import { SafePipeModule } from 'src/app/shared/safe-pipe/safe-pipe.module';
import { NgbAccordionModule } from '@ng-bootstrap/ng-bootstrap';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { ExternalVideoPreviewModule } from 'src/app/shared/external-video-preview/external-video-preview.module';
import { VideoPreviewModule } from 'src/app/shared/video-preview/video-preview.module';
import { ApiUrlPipeModule } from 'src/app/shared/api-url/api-url.module';
import { LoaderModule } from 'src/app/shared/loader/loader.module';
import { CustomCheckBoxModule } from 'src/app/shared/custom-check-box/custom-check-box.module';
import { TreeviewModule } from 'ngx-treeview';
import { GuardPipeModule } from 'src/app/shared/guard-pipe/guard-pipe.module';
import { DynamicPaginatorModule } from 'src/app/shared/dynamic-paginator/dynamic-paginator.module';
import { SearchTableModule } from 'src/app/shared/search-table/search-table.module';
import { ProgressButtonModule } from 'src/app/shared/progress-button/progress-button.module';
import { QuestaoItemComponent } from './shared/questao-item/questao-item.component';
@NgModule({
  declarations: [
    QuestaoComponent,
    ListQuestaoComponent,
    CreateQuestaoComponent,
    UpdateQuestaoComponent,
    ViewQuestaoComponent,
    QuestaoItemComponent
  ],
  imports: [
    CommonModule,
    QuestaoRoutingModule,
    DyamicSelectModule,
    FormsModule,
    DynamicTableModule,
    ReactiveFormsModule,
    NgbAccordionModule,
    ImageInputModule,
    FlatpickrModule.forRoot(),
    CKEditorModule,
    ModalModule,
    CollapseAccordionModule,
    AlternativaModule,
    NgbCollapseModule,
    DynamicVideoListModule,
    TrucanteStringPipeModule,
    SafePipeModule,
    ExternalVideoPreviewModule,
    VideoPreviewModule,
    NgbDropdownModule,
    ApiUrlPipeModule,
    LoaderModule,
    CustomCheckBoxModule,
    NgbNavModule,
    NgbCollapse,
    TreeviewModule.forRoot(),
    GuardPipeModule,
    DynamicPaginatorModule,
    SearchTableModule,
    ProgressButtonModule,
    
  ],
  exports: [
    QuestaoComponent,
    ListQuestaoComponent,
    CreateQuestaoComponent,
    UpdateQuestaoComponent,
    ViewQuestaoComponent,
    QuestaoItemComponent
  ]
})
export class QuestaoModule { }
