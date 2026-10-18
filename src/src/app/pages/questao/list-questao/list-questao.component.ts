import { Component, Inject } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { BaseService } from 'src/app/shared/base.service';
import { QuestaoService } from '../shared/questao.service';
import { DynamicTableComponent } from 'src/app/shared/dynamic-table/dynamic-table.component';
import { LOCALE_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ListTableService } from 'src/app/services/list-table/list-table.service';
import { AreaConhecimento } from 'src/app/shared/area-conhecimento/area-conhecimento';
import { AreaConhecimentoService } from 'src/app/shared/area-conhecimento/area-conhecimento.service';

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
    private questaoService: QuestaoService,
    private areaConhecimentoService: AreaConhecimentoService
  ) {
    super(locale, listTableService, baseService, router);
  }

  customId = "idQuestao";
  searchable = ["descricao"]; 
  tableName = "Questões";
  
  filter = [
    'createdAt', 
    'opcaoCorreta', 
    'idProva',
    'alternativas',
    'respostas'
  ];
  
  urlFragment = "questoes"; 
  isHtml = true;
  roleName = "questao";

  areaConhecimentoOptions: AreaConhecimento[] = [];

  questaoForm = this.fb.group({
    descricao: [''],
    idProva: [null],
    areaConhecimento: [null as string | null]
  });

  get descricao() { return this.questaoForm.get('descricao'); }
  get idProva() { return this.questaoForm.get('idProva'); }
  get areaConhecimento() { return this.questaoForm.get('areaConhecimento'); }

  public isCollapsed = true;
  showLoad = true;

  ngOnInit() {
    super.ngOnInit();
    this.areaConhecimentoService.getAll().subscribe(resp => {
      this.areaConhecimentoOptions = resp['data'];
    });
  }

  remapFilterParams($ev) {
    if ($ev?.prova) {
      this.idProva.setValue($ev['prova'].map(x => x.data));
    }
    this.getData(this.page, this.query);
  }

  getData(page: number, query: string) {
    this.questaoService.listAll('questoes', page, query, 'descricao', this.questaoForm.value).subscribe(
      (resp) => {
        this.items = resp;
        this.showLoad = false;
        this.convertData();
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