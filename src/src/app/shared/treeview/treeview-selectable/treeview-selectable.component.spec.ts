import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeviewSelectableComponent } from './treeview-selectable.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('TreeviewSelectableComponent', () => {
  let component: TreeviewSelectableComponent;
  let fixture: ComponentFixture<TreeviewSelectableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ TreeviewSelectableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TreeviewSelectableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
