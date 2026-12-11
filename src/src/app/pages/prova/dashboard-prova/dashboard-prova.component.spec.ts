import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { DashboardProvaComponent } from './dashboard-prova.component';
import { GuardPipe } from 'src/app/shared/guard-pipe/guard-pipe';

describe('DashboardProvaComponent', () => {
  let component: DashboardProvaComponent;
  let fixture: ComponentFixture<DashboardProvaComponent>;

  beforeEach(async () => {
    // o GuardPipe lê as permissões do localStorage
    localStorage.setItem('permissions', '[]');
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      declarations: [ DashboardProvaComponent, GuardPipe ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardProvaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    localStorage.removeItem('permissions');
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
