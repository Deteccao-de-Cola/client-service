import { TestBed } from '@angular/core/testing';

import { RolesPermissionsService } from './roles-permissions.service';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('RolesPermissionsService', () => {
  let service: RolesPermissionsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });
    service = TestBed.inject(RolesPermissionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
