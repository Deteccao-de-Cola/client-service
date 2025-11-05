import { Component, Input } from '@angular/core';
import { QuestaoService } from '../shared/questao.service';
import { Questao } from '../shared/questao';

@Component({
  selector: 'app-view-questao',
  templateUrl: './view-questao.component.html',
  styleUrls: ['./view-questao.component.scss']
})
export class ViewQuestaoComponent {
  constructor(private questaoService: QuestaoService){}
  @Input() dataId : number;
  QuestaoData:Questao;
  ngOnInit(){
    this.getData();
  }
  getData(){
    this.questaoService.getDataById(this.dataId).subscribe((response) =>{
      this.QuestaoData = response['data'];
    })
  }
}
