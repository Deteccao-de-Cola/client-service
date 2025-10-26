import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UpdatePermissionComponent } from './update-permission.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('UpdatePermissionComponent', () => {
  let component: UpdatePermissionComponent;
  let fixture: ComponentFixture<UpdatePermissionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        ReactiveFormsModule  // Add this for FormGroup/FormControl
      ],
      declarations: [ UpdatePermissionComponent ],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({ id: '123' }),
            queryParams: of({}),
            snapshot: {
              params: { id: '123' },
              queryParams: {},
              data: {}
            }
          }
        }
      ],
      schemas: [ NO_ERRORS_SCHEMA ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdatePermissionComponent);
    component = fixture.componentInstance;
    // Don't call detectChanges() here
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});