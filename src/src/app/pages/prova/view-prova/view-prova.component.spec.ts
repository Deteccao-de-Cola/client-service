import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ViewProvaComponent } from './view-prova.component';

describe('ViewProvaComponent', () => {
  let component: ViewProvaComponent;
  let fixture: ComponentFixture<ViewProvaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ViewProvaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewProvaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
