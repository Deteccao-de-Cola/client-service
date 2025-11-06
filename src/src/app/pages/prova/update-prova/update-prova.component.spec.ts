import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpdateProvaComponent } from './update-prova.component';

describe('UpdateProvaComponent', () => {
  let component: UpdateProvaComponent;
  let fixture: ComponentFixture<UpdateProvaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UpdateProvaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpdateProvaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
