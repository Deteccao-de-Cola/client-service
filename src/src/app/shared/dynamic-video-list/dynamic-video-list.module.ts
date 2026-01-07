import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {  DynamicVideoListComponent } from './dynamic-video-list.component';
import { RouterModule } from '@angular/router';
import { DyamicSelectModule } from 'src/app/shared/dyamic-select/dyamic-select.module';
import { SearchTableModule } from '../search-table/search-table.module';
import { DynamicPaginatorModule } from '../dynamic-paginator/dynamic-paginator.module';

@NgModule({
  declarations: [
    DynamicVideoListComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,
    DyamicSelectModule,
    SearchTableModule,
    DynamicPaginatorModule
  ],
  exports:[
    DynamicVideoListComponent
  ]
})
export class DynamicVideoListModule { }
