import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateQuestaoComponent } from './create-questao.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('CreateQuestaoComponent', () => {
  let component: CreateQuestaoComponent;
  let fixture: ComponentFixture<CreateQuestaoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ CreateQuestaoComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateQuestaoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
