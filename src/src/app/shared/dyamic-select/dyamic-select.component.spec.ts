import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DyamicSelectComponent } from './dyamic-select.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('DyamicSelectComponent', () => {
  let component: DyamicSelectComponent;
  let fixture: ComponentFixture<DyamicSelectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ DyamicSelectComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DyamicSelectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
