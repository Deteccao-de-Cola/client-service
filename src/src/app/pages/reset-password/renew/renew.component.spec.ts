import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RenewComponent } from './renew.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('RenewComponent', () => {
  let component: RenewComponent;
  let fixture: ComponentFixture<RenewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ RenewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RenewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
