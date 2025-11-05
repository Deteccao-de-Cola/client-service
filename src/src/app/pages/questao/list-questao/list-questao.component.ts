import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { BaseService } from 'src/app/shared/base.service';
import { QuestaoService } from '../shared/questao.service';
import { DynamicTableComponent } from 'src/app/shared/dynamic-table/dynamic-table.component';
import { LOCALE_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ListTableService } from 'src/app/services/list-table/list-table.service';

@Component({
  selector: 'app-list-questoes',
  templateUrl: './list-questao.component.html',
  styleUrls: ['./list-questao.component.scss']
})
export class ListQuestaoComponent extends DynamicTableComponent {
  constructor(
    @Inject(LOCALE_ID) public locale: string,
    public listTableService: ListTableService,
    public baseService: BaseService,
    public router: ActivatedRoute,
    private fb: FormBuilder,
    private questaoService: QuestaoService
  ) {
    super(locale, listTableService, baseService, router);
  }

  customId = "idQuestao";
  searchable = ["nome"]; 
  tableName = "Questões";
  
  filter = [
    'created_at', 
    'opcaoCorreta', 
    'idProva',
    'alternativas',
    'responde'
  ];
  
  urlFragment = "questoes"; 
  isHtml = true;
  roleName = "questao";

  questaoForm = this.fb.group({
    nome: [''], 
    idProva: [null] 
  });

  get nome() { return this.questaoForm.get('nome'); }
  get idProva() { return this.questaoForm.get('idProva'); }
  
  public isCollapsed = true;
  showLoad: boolean = true;

  remapFilterParams($ev) {
    if ($ev?.prova) {
      this.idProva.setValue($ev['prova'].map(x => x.data));
    }
    this.getData(this.page, this.query);
  }

  getData(page: number, query: string) {
    this.questaoService.listAll('questoes', page, query, 'nome', this.questaoForm.value).subscribe(
      (resp) => {
        this.items = resp;
        this.showLoad = false;
        this.convertData(this.page, this.query);
        this.dataLoaded = Promise.resolve(true);
      },
      error => {
        console.error('Error loading questions:', error);
        this.showLoad = false;
        this.dataLoaded = Promise.resolve(true);
      }
    );
  }
}