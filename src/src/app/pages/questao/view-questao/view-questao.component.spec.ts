import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ViewQuestaoComponent } from './view-questao.component';

describe('ViewQuestaoComponent', () => {
  let component: ViewQuestaoComponent;
  let fixture: ComponentFixture<ViewQuestaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ ViewQuestaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewQuestaoComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
