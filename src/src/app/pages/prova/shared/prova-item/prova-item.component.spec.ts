import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProvaItemComponent } from './prova-item.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('ProvaItemComponent', () => {
  let component: ProvaItemComponent;
  let fixture: ComponentFixture<ProvaItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ ProvaItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProvaItemComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
