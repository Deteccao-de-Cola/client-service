import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateAlternativaComponent } from './create-alternativa.component';

describe('CreateAlternativaComponent', () => {
  let component: CreateAlternativaComponent;
  let fixture: ComponentFixture<CreateAlternativaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateAlternativaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateAlternativaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
