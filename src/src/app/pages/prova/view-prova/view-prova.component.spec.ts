import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ViewProvaComponent } from './view-prova.component';

describe('ViewProvaComponent', () => {
  let component: ViewProvaComponent;
  let fixture: ComponentFixture<ViewProvaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ ViewProvaComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ViewProvaComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
