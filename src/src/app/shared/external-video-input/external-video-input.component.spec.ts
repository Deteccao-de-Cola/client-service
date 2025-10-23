import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExternalVideoInputComponent } from './external-video-input.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ExternalVideoInputComponent', () => {
  let component: ExternalVideoInputComponent;
  let fixture: ComponentFixture<ExternalVideoInputComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ ExternalVideoInputComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExternalVideoInputComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
