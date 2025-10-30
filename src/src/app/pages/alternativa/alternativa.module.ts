import { NgModule } from '@angular/core';
import { AlternativaRoutingModule } from './alternativa-routing.module';
import { CreateAlternativaComponent } from './create-alternativa/create-alternativa.component';
import { UpdateAlternativaComponent } from './update-alternativa/update-alternativa.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ListAlternativaComponent } from './list-alternativa/list-alternativa.component';
import { CommonModule } from '@angular/common';
import { AlternativaComponent } from './alternativa.component';
import { DynamicTableModule } from 'src/app/shared/dynamic-table/dynamic-table.module';
import { DyamicSelectModule } from 'src/app/shared/dyamic-select/dyamic-select.module';
import { CollapseAccordionModule } from 'src/app/shared/collapse-accordion/collapse-accordion.module';
import { CKEditorModule } from '@ckeditor/ckeditor5-angular';
import { StripHtmlModule } from 'src/app/shared/strip-html/strip-html.module';

@NgModule({
  declarations: [
    AlternativaComponent,
    CreateAlternativaComponent,
    UpdateAlternativaComponent,
    ListAlternativaComponent
  ],
  imports: [
    AlternativaRoutingModule,
    ReactiveFormsModule,
    CommonModule,
    FormsModule,
    DynamicTableModule,
    DyamicSelectModule,
    CKEditorModule,
    StripHtmlModule,
    CollapseAccordionModule
  ],
  exports: [
    CreateAlternativaComponent,
    UpdateAlternativaComponent,
    ListAlternativaComponent
  ]
})
export class AlternativaModule { }