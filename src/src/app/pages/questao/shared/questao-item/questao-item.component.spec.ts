import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { QuestaoItemComponent } from './questao-item.component';
import { TrucanteStringPipe } from 'src/app/shared/truncateStringPipe/trucante-string.pipe';

describe('QuestaoItemComponent', () => {
  let component: QuestaoItemComponent;
  let fixture: ComponentFixture<QuestaoItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ QuestaoItemComponent, TrucanteStringPipe ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuestaoItemComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
