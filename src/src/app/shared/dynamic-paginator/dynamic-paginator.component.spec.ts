import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicPaginatorComponent } from './dynamic-paginator.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('DynamicPaginatorComponent', () => {
  let component: DynamicPaginatorComponent;
  let fixture: ComponentFixture<DynamicPaginatorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ DynamicPaginatorComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicPaginatorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
