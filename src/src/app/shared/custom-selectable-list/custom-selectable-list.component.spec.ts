import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustomSelectableListComponent } from './custom-selectable-list.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('CustomSelectableListComponent', () => {
  let component: CustomSelectableListComponent;
  let fixture: ComponentFixture<CustomSelectableListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ CustomSelectableListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CustomSelectableListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
