import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core'; // <- Adicione

import { BaseListComponent } from './base-list.component';

describe('BaseListComponent', () => {
  let component: BaseListComponent;
  let fixture: ComponentFixture<BaseListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ BaseListComponent ],
      schemas: [NO_ERRORS_SCHEMA] // <- Adicione esta linha
    })
    .compileComponents();

    fixture = TestBed.createComponent(BaseListComponent);
    component = fixture.componentInstance;
    // Não chame detectChanges() ainda, inicialize os dados primeiro
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});