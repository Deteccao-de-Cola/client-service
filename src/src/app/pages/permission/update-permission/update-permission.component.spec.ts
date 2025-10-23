import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdatePermissionComponent } from './update-permission.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('UpdatePermissionComponent', () => {
  let component: UpdatePermissionComponent;
  let fixture: ComponentFixture<UpdatePermissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ UpdatePermissionComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatePermissionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
