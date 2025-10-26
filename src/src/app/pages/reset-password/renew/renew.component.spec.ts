import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RenewComponent } from './renew.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('RenewComponent', () => {
  let component: RenewComponent;
  let fixture: ComponentFixture<RenewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        ReactiveFormsModule
      ],
      declarations: [ RenewComponent ],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            params: of({}),
            queryParams: of({}),
            snapshot: {
              params: {},
              queryParams: {},
              data: {}
            }
          }
        }
      ],
      schemas: [ NO_ERRORS_SCHEMA ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RenewComponent);
    component = fixture.componentInstance;
    // Don't call detectChanges() here
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});