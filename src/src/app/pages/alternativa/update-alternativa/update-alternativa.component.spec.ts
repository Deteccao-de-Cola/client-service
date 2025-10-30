import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateAlternativaComponent } from './update-alternativa.component';

describe('UpdateAlternativaComponent', () => {
  let component: UpdateAlternativaComponent;
  let fixture: ComponentFixture<UpdateAlternativaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateAlternativaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateAlternativaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
