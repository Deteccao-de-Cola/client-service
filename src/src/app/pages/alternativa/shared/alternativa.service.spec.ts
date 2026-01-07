import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { AlternativaService } from './alternativa.service';

describe('AlternativaService', () => {
  let service: AlternativaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule]
    });
    service = TestBed.inject(AlternativaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
