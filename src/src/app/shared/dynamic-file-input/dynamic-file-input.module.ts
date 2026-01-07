import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DynamicFileInputComponent } from './dynamic-file-input.component';

@NgModule({
  declarations: [
    DynamicFileInputComponent
  ],
  imports: [
    CommonModule,

  ],
  exports: [
    DynamicFileInputComponent
  ]
})
export class DynamicFileInputModule { }
