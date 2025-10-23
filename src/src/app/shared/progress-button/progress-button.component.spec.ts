import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProgressButtonComponent } from './progress-button.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ProgressButtonComponent', () => {
  let component: ProgressButtonComponent;
  let fixture: ComponentFixture<ProgressButtonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ ProgressButtonComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProgressButtonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
