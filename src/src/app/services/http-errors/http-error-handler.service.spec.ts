import { TestBed } from '@angular/core/testing';

import { HttpErrorHandlerService } from './http-error-handler.service';
import { SafePipeModule } from 'src/app/shared/safe-pipe/safe-pipe.module';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ErrorHandlerService', () => {
  let service: HttpErrorHandlerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      
    });
    service = TestBed.inject(HttpErrorHandlerService,

    );
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
