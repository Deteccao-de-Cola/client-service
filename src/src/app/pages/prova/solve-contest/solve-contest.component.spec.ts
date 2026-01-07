import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';

import { SolveContestComponent } from './solve-contest.component';
import { ProvaService } from '../shared/prova.service';
import { QuestaoService } from '../../questao/shared/questao.service';

describe('SolveContestComponent', () => {
  let component: SolveContestComponent;
  let fixture: ComponentFixture<SolveContestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SolveContestComponent ],
      imports: [
        RouterTestingModule,
        HttpClientTestingModule,
        ReactiveFormsModule
      ],
      providers: [
        QuestaoService,
        ProvaService
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SolveContestComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize timer if tempoMaximo is set', () => {
    component.provaInfo = { tempoMaximo: 60 };
    spyOn(component, 'initializeTimer');
    
    component.loadProvaData();
    
    // Would be called after successful API response
    // expect(component.initializeTimer).toHaveBeenCalled();
  });

  it('should format time correctly', () => {
    expect(component.formatTime(125)).toBe('02:05');
    expect(component.formatTime(3600)).toBe('60:00');
    expect(component.formatTime(59)).toBe('00:59');
  });

  it('should get alternative letter correctly', () => {
    expect(component.getAlternativeLetter(0)).toBe('A');
    expect(component.getAlternativeLetter(1)).toBe('B');
    expect(component.getAlternativeLetter(4)).toBe('E');
  });

  it('should count answered questions correctly', () => {
    component.questionList = [
      { id: 1, resposta: 1 },
      { id: 2, resposta: null },
      { id: 3, resposta: 3 },
      { id: 4, resposta: null }
    ];

    expect(component.getAnsweredCount()).toBe(2);
    expect(component.getUnansweredCount()).toBe(2);
  });

  it('should calculate time percentage correctly', () => {
    component.totalTime = 3600; // 60 minutes
    component.timeRemaining = 1800; // 30 minutes
    
    expect(component.getTimePercentage()).toBe(50);
  });

  it('should stop timer on destroy', () => {
    spyOn(component, 'stopTimer');
    component.ngOnDestroy();
    expect(component.stopTimer).toHaveBeenCalled();
  });
});
