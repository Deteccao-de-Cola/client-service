import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserStatusComponent } from './user-status.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('UserStatusComponent', () => {
  let component: UserStatusComponent;
  let fixture: ComponentFixture<UserStatusComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ UserStatusComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserStatusComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
