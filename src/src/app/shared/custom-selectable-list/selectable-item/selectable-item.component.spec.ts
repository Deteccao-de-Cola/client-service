import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectableItemComponent } from './selectable-item.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('SelectableItemComponent', () => {
  let component: SelectableItemComponent;
  let fixture: ComponentFixture<SelectableItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],      
      declarations: [ SelectableItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectableItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
