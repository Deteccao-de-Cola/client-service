import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { QuestaoItemComponent } from './questao-item.component';

describe('QuestaoItemComponent', () => {
  let component: QuestaoItemComponent;
  let fixture: ComponentFixture<QuestaoItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ QuestaoItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuestaoItemComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
