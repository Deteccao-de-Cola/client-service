import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewQuestaoComponent } from './view-questao.component';

describe('ViewQuestaoComponent', () => {
  let component: ViewQuestaoComponent;
  let fixture: ComponentFixture<ViewQuestaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewQuestaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewQuestaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
