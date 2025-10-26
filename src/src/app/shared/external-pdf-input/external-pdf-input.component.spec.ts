import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExternalPdfInputComponent } from './external-pdf-input.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { PdfPreviewModule } from '../pdf-preview/pdf-preview.module';

describe('ExternalPdfInputComponent', () => {
  let component: ExternalPdfInputComponent;
  let fixture: ComponentFixture<ExternalPdfInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, PdfPreviewModule],
      declarations: [ ExternalPdfInputComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExternalPdfInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
