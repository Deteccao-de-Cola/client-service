import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateQuestaoComponent } from './update-questao.component';

describe('UpdateQuestaoComponent', () => {
  let component: UpdateQuestaoComponent;
  let fixture: ComponentFixture<UpdateQuestaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateQuestaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateQuestaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
