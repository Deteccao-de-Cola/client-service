import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DyamicSelectComponent } from './dyamic-select.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('DyamicSelectComponent', () => {
  let component: DyamicSelectComponent;
  let fixture: ComponentFixture<DyamicSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ DyamicSelectComponent ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DyamicSelectComponent);
    component = fixture.componentInstance;
    // Don't call detectChanges() here yet
  });

  it('should create', () => {
    // Don't call detectChanges() for this basic test
    expect(component).toBeTruthy();
  });
});