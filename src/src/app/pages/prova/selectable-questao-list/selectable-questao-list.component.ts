import { Component, Output, EventEmitter, Renderer2 } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { Meta } from '@angular/platform-browser';
import { List } from 'src/app/services/list/list';
import { BaseListComponent } from 'src/app/shared/base-selectable-list/base-selectable-list.component';
import { BaseService } from 'src/app/shared/base.service';
import { QuestaoService } from '../../questao/shared/questao.service';

@Component({
  selector: 'app-selectable-questao-list',
  templateUrl: './selectable-questao-list.component.html',
  styleUrls: ['./selectable-questao-list.component.scss']
})

export class SelectableQuestaoListComponent  extends BaseListComponent{
  constructor(public baseService: BaseService, private fb: FormBuilder, private questaoService : QuestaoService, private renderer: Renderer2,){
    super(baseService);
  }
  @Output() selectedQuestionsEvent = new EventEmitter<number[]>;

  itemName = 'nome'
  namedRoute = 'questao'
  isCollapsed=true;
  questaosData : List;
  questaosMeta : Meta;
  page:number = 1;
  query:string = '';
  showPreview:boolean = false;
  questaoForm = this.fb.group({
    page : 0,
    per_page : 15,
    nome: ['']
  });
  remapFilterParams($ev){
    this.getData(this.page , this.query)
  }
  get nome() {return this.questaoForm.get('nome');}
  get pageForms() {return this.questaoForm.get('page');}
  get per_page() {return this.questaoForm.get('per_page');}

  getData(page:number , query:string){
    this.nome.setValue(this.query)
    this.pageForms.setValue(this.page)
    this.per_page.setValue(15)

    this.questaoService.listAll(this.namedRoute, page, query, this.itemName, this.questaoForm.value).subscribe(
      (resp) => {
        console.log("ASDASDSAD", resp)
        this.ListData = resp
    })
  }
}
