import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TreeviewExpandOnlyComponent } from './treeview-expand-only.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('TreeviewExpandOnlyComponent', () => {
  let component: TreeviewExpandOnlyComponent;
  let fixture: ComponentFixture<TreeviewExpandOnlyComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ TreeviewExpandOnlyComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TreeviewExpandOnlyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
