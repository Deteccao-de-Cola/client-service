import { Component, Input, Renderer2} from '@angular/core';
import { BaseItemComponent } from 'src/app/shared/base-item/base-item.component';
import { Questao } from '../questao';

@Component({
  selector: 'app-questao-item',
  templateUrl: './questao-item.component.html',
  styleUrls: ['./questao-item.component.scss']
})
export class QuestaoItemComponent extends BaseItemComponent{
  constructor(private renderer: Renderer2){
    super();
  }
  @Input() ItemData:Questao;
  isCollapsed = true
  showPreview = false

  showPreviewFunction(){
    this.showPreview = true
    if(this.showPreview){
      this.renderer.selectRootElement('#buttonOpenModal'+this.ItemData.id).click();
    }
  }


}
