import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { UserProfileFormsComponent } from './user-profile-forms.component';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('UserProfileFormsComponent', () => {
  let component: UserProfileFormsComponent;
  let fixture: ComponentFixture<UserProfileFormsComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule,
        ReactiveFormsModule  // Add this
      ],
      declarations: [ UserProfileFormsComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(UserProfileFormsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});