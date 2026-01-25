import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListAlternativaComponent } from './list-alternativa.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';

describe('ListAlternativaComponent', () => {
  let component: ListAlternativaComponent;
  let fixture: ComponentFixture<ListAlternativaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, ReactiveFormsModule],
      declarations: [ ListAlternativaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListAlternativaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
