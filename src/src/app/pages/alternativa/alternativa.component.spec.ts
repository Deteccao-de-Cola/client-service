import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterTestingModule } from '@angular/router/testing';
import { AlternativaComponent } from './alternativa.component';

describe('AlternativaComponent', () => {
  let component: AlternativaComponent;
  let fixture: ComponentFixture<AlternativaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterTestingModule],
      declarations: [ AlternativaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AlternativaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
