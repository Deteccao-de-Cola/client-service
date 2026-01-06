import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-button',
  templateUrl: './progress-button.component.html',
  styleUrls: ['./progress-button.component.scss']
})
export class ProgressButtonComponent {
  @Input() loading = false;
  @Input() disabled = false;
  @Input() message: string;
  @Input() type = 'outline-button';
  @Input() color = 'primary';
  @Input() size = 'md';
}
