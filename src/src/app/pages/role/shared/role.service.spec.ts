import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { RoleService } from './role.service'; // <- Sem 's'

describe('RoleService', () => {
  let service: RoleService; // <- Sem 's'

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [RoleService] // <- Sem 's'
    });
    service = TestBed.inject(RoleService); // <- Sem 's'
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});