import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-external-video-preview',
  templateUrl: './external-video-preview.component.html',
  styleUrls: ['./external-video-preview.component.scss']
})
export class ExternalVideoPreviewComponent {
  constructor() {}
  @Input() url
}
