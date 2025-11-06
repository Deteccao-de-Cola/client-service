import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateProvaComponent } from './create-prova.component';

describe('CreateProvaComponent', () => {
  let component: CreateProvaComponent;
  let fixture: ComponentFixture<CreateProvaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreateProvaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CreateProvaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
