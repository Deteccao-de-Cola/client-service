import { Component, EventEmitter, Inject, LOCALE_ID } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProvaService } from '../shared/prova.service';
import { List } from 'src/app/shared/models/list';
import { DynamicTableComponent } from 'src/app/shared/dynamic-table/dynamic-table.component';
import { ListTableService } from 'src/app/services/list-table/list-table.service';
import { BaseService } from 'src/app/shared/base.service';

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
    private provaService: ProvaService
  ) {
    super(locale, listTableService, baseService, router);
  }

  
  customId = "id";
  searchable = ["titulo"];
  tableName = "Provas Disponíveis";
  filter = [];
  urlFragment = "provas";
  isHtml = false;
  roleName = "prova";
  createUrl = "create-prova";
  isCollapsed = true;
  viewMode: 'available' | 'past' = 'available';

  setViewMode(mode: 'available' | 'past') {
    this.viewMode = mode;
    this.tableName = mode === 'available' ? 'Provas Disponíveis' : 'Provas Realizadas';
    this.dataLoaded = Promise.resolve(false);
    this.getData(1);
  }

  getData(page: number, query = '') {
    const endpoint = this.viewMode === 'available' ? 'provas/available' : 'provas/past';
    this.provaService.listAll(endpoint, page, query, 'titulo').subscribe(
      (resp) => {
        this.items = resp;
        this.showLoad = false;
        this.convertData();
        this.dataLoaded = Promise.resolve(true);
      }
    );
  }
}