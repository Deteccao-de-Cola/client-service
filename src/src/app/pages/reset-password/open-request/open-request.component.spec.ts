import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OpenRequestComponent } from './open-request.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FormsModule } from '@angular/forms';

describe('OpenRequestComponent', () => {
  let component: OpenRequestComponent;
  let fixture: ComponentFixture<OpenRequestComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, FormsModule],
      declarations: [ OpenRequestComponent ]
    })
    .overrideComponent(OpenRequestComponent, {
      set: { template: '<div>Test</div>' }
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpenRequestComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});