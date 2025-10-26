import { TestBed } from '@angular/core/testing';

import { ListTableService } from './list-table.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ListTableService', () => {
  let service: ListTableService;

  beforeEach(() => {
    TestBed.configureTestingModule({imports: [HttpClientTestingModule],});
    service = TestBed.inject(ListTableService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
