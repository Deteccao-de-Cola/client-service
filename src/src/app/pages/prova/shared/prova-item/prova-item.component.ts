import { Component, Input, Renderer2, SimpleChanges } from '@angular/core';
import { BaseItemComponent } from 'src/app/shared/base-item/base-item.component';
import { Prova } from '../prova';

@Component({
  selector: 'app-prova-item',
  templateUrl: './prova-item.component.html',
  styleUrls: ['./prova-item.component.scss']
})
export class ProvaItemComponent extends BaseItemComponent {
  constructor(private renderer: Renderer2) {
    super();
  }
  
  @Input() ItemData: Prova;
  isCollapsed = true;
  showPreview = false;

  showPreviewFunction() {
    this.showPreview = true;
    if (this.showPreview) {
      this.renderer.selectRootElement('#buttonOpenModal' + this.ItemData.idProva).click();
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (typeof this.selectedItems[0] === 'undefined') return;
    
    if (changes.selectedItems && this.selectedItems[0]['idProva'] !== this.ItemData?.idProva) {
      this.resetStates();
    } else {
      this.clicked = true;
    }
  }

  resetStates() {
    this.selectedItems = [];
    this.clicked = false;
  }
}