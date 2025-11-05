import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListQuestaoComponent } from './list-questao.component';

describe('ListQuestaoComponent', () => {
  let component: ListQuestaoComponent;
  let fixture: ComponentFixture<ListQuestaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListQuestaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListQuestaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
