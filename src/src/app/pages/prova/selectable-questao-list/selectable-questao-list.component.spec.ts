import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { SelectableQuestaoListComponent } from './selectable-questao-list.component';

describe('SelectableQuestaoListComponent', () => {
  let component: SelectableQuestaoListComponent;
  let fixture: ComponentFixture<SelectableQuestaoListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, NgbModule],
      declarations: [ SelectableQuestaoListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SelectableQuestaoListComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
