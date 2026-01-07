import { TestBed } from '@angular/core/testing';

import { QuestaoService } from './questao.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('QuestaoService', () => {
  let service: QuestaoService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    })
    TestBed.configureTestingModule({});
    service = TestBed.inject(QuestaoService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
