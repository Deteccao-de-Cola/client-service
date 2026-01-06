import { Component, EventEmitter, Inject, LOCALE_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProvaService } from '../shared/prova.service';
import { List } from 'src/app/shared/models/list';
import { DynamicTableComponent } from 'src/app/shared/dynamic-table/dynamic-table.component';
import { ListTableService } from 'src/app/services/list-table/list-table.service';
import { BaseService } from 'src/app/shared/base.service';
import { FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-contest-list',
  templateUrl: './contest-list.component.html',
  styleUrls: ['./contest-list.component.scss']
})
export class ContestListComponent extends DynamicTableComponent {
  selectedListEmitter: EventEmitter<number[]>;
  itemSelectedList: any[];
  ListData: List;
  page: number;
  query: string;
  namedRoute: string;
  itemName: string;
  
  constructor(
    @Inject(LOCALE_ID) public locale: string,
    public listTableService: ListTableService,
    public baseService: BaseService,
    public router: ActivatedRoute,
    private fb: FormBuilder,
    private provaService: ProvaService
  ) {
    super(locale, listTableService, baseService, router);
  }

  
  customId = "idProva";
  searchable = ["titulo"];
  tableName = "Provas";
  filter = ['dataHoraAplicacao'];
  urlFragment = "provas";
  isHtml = false;
  roleName = "prova";
  createUrl = "create-prova";
  isCollapsed = true;

  provaForms = this.fb.group({
    idArea: [null],
    idAssunto: [null],
  });

  get idAssunto() { return this.provaForms.get('idAssunto'); }

  remapFilterParams($ev) {
    this.idAssunto.setValue($ev['assunto'].map(x => x.data));
    this.getData(this.page, this.query);
  }

  getData(page: number, query = '') {
    console.log('get data params', query);
    
    this.provaService.listAll('provas', page, query, 'titulo', this.provaForms.value).subscribe(
      (resp) => {
        this.items = resp;
        this.showLoad = false;
        console.log("TESTE", this.items)
        this.convertData(this.page, this.query);
        this.dataLoaded = Promise.resolve(true);
      }
    );
  }
}