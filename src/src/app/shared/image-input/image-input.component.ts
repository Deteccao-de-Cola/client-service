import { Component, HostListener, Input } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

@Component({
  selector: 'app-image-input',
  templateUrl: './image-input.component.html',
  styleUrls: ['./image-input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: ImageInputComponent,
      multi: true
    }
  ]
})
export class ImageInputComponent implements ControlValueAccessor{
  constructor(  ) {
  }
  file:File;
  @Input() preview:any;
  onTouch: any = () => {}
  @Input() imgSrc:any
  @Input() progress = 0
  onChange:any;

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  writeValue(_value: any): void {  }
  registerOnChange(fn: any): void {this.onChange = fn;}
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  registerOnTouched(_fn: any): void {  }
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  setDisabledState?(_isDisabled: boolean): void {  }

  @HostListener('change', ['$event.target.files']) emitFiles( event: FileList ) {
    this.file = event && event.item(0);
    this.preview = ''

    if (this.file) {
      const reader = new FileReader();
      reader.readAsDataURL(this.file);

      reader.onload = () => {
        this.preview = reader.result as string;
      };
    }
    this.onChange(this.file);
    this.onTouch();
  }
}
