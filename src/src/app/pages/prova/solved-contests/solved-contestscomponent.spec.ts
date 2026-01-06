import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';

import { ContestListComponent } from './contest-list.component';
import { ProvaService } from '../shared/prova.service';

describe('ContestListComponent', () => {
  let component: ContestListComponent;
  let fixture: ComponentFixture<ContestListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ContestListComponent ],
      imports: [
        RouterTestingModule,
        HttpClientTestingModule,
        FormsModule
      ],
      providers: [
        ProvaService
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContestListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load provas on init', () => {
    spyOn(component, 'loadProvas');
    component.ngOnInit();
    expect(component.loadProvas).toHaveBeenCalled();
  });

  it('should calculate prova status correctly', () => {
    const prova1 = { dataHoraInicio: null, dataHoraFim: null, questoesRespondidas: 0 };
    expect(component.getProvaStatus(prova1)).toBe('Não Iniciada');

    const prova2 = { dataHoraInicio: new Date(), dataHoraFim: null, questoesRespondidas: 5 };
    expect(component.getProvaStatus(prova2)).toBe('Em Andamento');

    const prova3 = { dataHoraInicio: new Date(), dataHoraFim: new Date(), questoesRespondidas: 10 };
    expect(component.getProvaStatus(prova3)).toBe('Finalizada');
  });

  it('should calculate progress correctly', () => {
    const provas = [
      { answered_count: 5, totalQuestoes: 10 },
      { answered_count: 0, totalQuestoes: 10 },
      { answered_count: 10, totalQuestoes: 10 }
    ];

    const processed = component.processProvasList(provas);

    expect(processed[0].progresso).toBe(50);
    expect(processed[1].progresso).toBe(0);
    expect(processed[2].progresso).toBe(100);
  });

  it('should get correct page numbers', () => {
    component.currentPage = 3;
    component.totalPages = 10;
    
    const pages = component.getPages();
    
    expect(pages.length).toBeLessThanOrEqual(5);
    expect(pages).toContain(3);
  });
});
