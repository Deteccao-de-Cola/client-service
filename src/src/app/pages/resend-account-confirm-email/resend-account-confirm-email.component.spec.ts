import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ResendAccountConfirmEmailComponent } from './resend-account-confirm-email.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ProgressBarModule } from 'src/app/shared/progress-bar/progress-bar.module';

describe('ResendAccountConfirmEmailComponent', () => {
  let component: ResendAccountConfirmEmailComponent;
  let fixture: ComponentFixture<ResendAccountConfirmEmailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, ProgressBarModule],
      declarations: [ ResendAccountConfirmEmailComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ResendAccountConfirmEmailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
