import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { DynamicTableByIdComponent } from './dynamic-table-by-id.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import { GuardPipeModule } from '../guard-pipe/guard-pipe.module';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('DynamicTableByIdComponent', () => {
  let component: DynamicTableByIdComponent;
  let fixture: ComponentFixture<DynamicTableByIdComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, GuardPipeModule],
      declarations: [ DynamicTableByIdComponent ],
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
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DynamicTableByIdComponent);
    component = fixture.componentInstance;
    // Don't call detectChanges() here
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});