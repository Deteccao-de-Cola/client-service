import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvaItemComponent } from './prova-item.component';

describe('ProvaItemComponent', () => {
  let component: ProvaItemComponent;
  let fixture: ComponentFixture<ProvaItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ProvaItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProvaItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
