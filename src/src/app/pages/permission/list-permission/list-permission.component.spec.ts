import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListPermissionComponent } from './list-permission.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ListPermissionComponent', () => {
  let component: ListPermissionComponent;
  let fixture: ComponentFixture<ListPermissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ ListPermissionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListPermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
