import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreateProvaComponent } from './create-prova.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('CreateProvaComponent', () => {
  let component: CreateProvaComponent;
  let fixture: ComponentFixture<CreateProvaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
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
