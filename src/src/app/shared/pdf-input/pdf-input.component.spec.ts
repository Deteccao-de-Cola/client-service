import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PdfInputComponent } from './pdf-input.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('PdfInputComponent', () => {
  let component: PdfInputComponent;
  let fixture: ComponentFixture<PdfInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ PdfInputComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PdfInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
