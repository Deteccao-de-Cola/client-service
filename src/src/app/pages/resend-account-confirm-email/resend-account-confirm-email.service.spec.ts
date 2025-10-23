import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ResendAccountConfirmEmailService } from './resend-account-confirm-email.service';

describe('ResendAccountConfirmEmailService', () => {
  let service: ResendAccountConfirmEmailService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(ResendAccountConfirmEmailService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
