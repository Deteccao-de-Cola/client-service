import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListRoleComponent } from './list-role.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ListRoleComponent', () => {
  let component: ListRoleComponent;
  let fixture: ComponentFixture<ListRoleComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ ListRoleComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListRoleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
