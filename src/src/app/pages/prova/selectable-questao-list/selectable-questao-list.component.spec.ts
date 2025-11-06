import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SelectableQuestaoListComponent } from './selectable-questao-list.component';

describe('SelectableQuestaoListComponent', () => {
  let component: SelectableQuestaoListComponent;
  let fixture: ComponentFixture<SelectableQuestaoListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SelectableQuestaoListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectableQuestaoListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
