import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { SidebarComponent } from './sidebar.component';
import { ApiUrlPipeModule } from 'src/app/shared/api-url/api-url.module';
import { GuardPipeModule } from 'src/app/shared/guard-pipe/guard-pipe.module';
import { NO_ERRORS_SCHEMA } from '@angular/core';

describe('SidebarComponent', () => {
  let component: SidebarComponent;
  let fixture: ComponentFixture<SidebarComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule, ApiUrlPipeModule, GuardPipeModule],
      declarations: [ SidebarComponent ],
      schemas: [ NO_ERRORS_SCHEMA ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SidebarComponent);
    component = fixture.componentInstance;
    // Don't call detectChanges() here
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});