import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListProvaComponent } from './list-prova.component';

describe('ListProvaComponent', () => {
  let component: ListProvaComponent;
  let fixture: ComponentFixture<ListProvaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ListProvaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListProvaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
