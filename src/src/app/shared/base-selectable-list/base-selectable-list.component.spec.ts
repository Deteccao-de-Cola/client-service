import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BaseListComponent } from './base-selectable-list.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('BaseListComponent', () => {
  let component: BaseListComponent;
  let fixture: ComponentFixture<BaseListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({

      imports: [HttpClientTestingModule],
      declarations: [ BaseListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaseListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
