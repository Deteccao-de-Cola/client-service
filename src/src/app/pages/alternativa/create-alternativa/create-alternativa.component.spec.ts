import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { CreateAlternativaComponent } from './create-alternativa.component';

describe('CreateAlternativaComponent', () => {
  let component: CreateAlternativaComponent;
  let fixture: ComponentFixture<CreateAlternativaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, ReactiveFormsModule],
      declarations: [ CreateAlternativaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateAlternativaComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
