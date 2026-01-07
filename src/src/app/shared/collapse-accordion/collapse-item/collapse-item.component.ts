import { Component, Input } from '@angular/core';
@Component({
  selector: 'app-collapse-item',
  templateUrl: './collapse-item.component.html',
  styleUrls: ['./collapse-item.component.scss']
})
export class CollapseItemComponent {
  constructor(){}
  @Input() name:string;
  collapse = "";
  @Input() isCollapsed = false;

  toggleCollapsable() {
    if(this.isCollapsed === false){
      this.collapse = "show";
      this.isCollapsed = true;
    }
    else{
      this.collapse = "";
      this.isCollapsed = false;
    }
  }

}
