import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RolesComponent } from './role.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('RoleComponent', () => {
  let component: RolesComponent;
  let fixture: ComponentFixture<RolesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ RolesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RolesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
