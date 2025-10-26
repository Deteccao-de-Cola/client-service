import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExternalVideoPreviewComponent } from './external-video-preview.component';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { SafePipeModule } from '../safe-pipe/safe-pipe.module';

describe('ExternalVideoPreviewComponent', () => {
  let component: ExternalVideoPreviewComponent;
  let fixture: ComponentFixture<ExternalVideoPreviewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HttpClientTestingModule,SafePipeModule],
      declarations: [ ExternalVideoPreviewComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExternalVideoPreviewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
