import { Component, Inject, LOCALE_ID } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { ListTableService } from 'src/app/services/list-table/list-table.service';
import { BaseService } from 'src/app/shared/base.service';
import { DynamicTableComponent } from 'src/app/shared/dynamic-table/dynamic-table.component';
import { ProvaService } from '../shared/prova.service';

@Component({
  selector: 'app-list-prova',
  templateUrl: './list-prova.component.html',
  styleUrls: ['./list-prova.component.scss']
})
export class ListProvaComponent extends DynamicTableComponent {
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
  isCollapsed: boolean = true;

  provaForms = this.fb.group({
    idArea: [null],
    idAssunto: [null],
  });

  get idAssunto() { return this.provaForms.get('idAssunto'); }

  remapFilterParams($ev) {
    this.idAssunto.setValue($ev['assunto'].map(x => x.data));
    this.getData(this.page, this.query);
  }

  getData(page: number, query: string = '') {
    console.log('get data params', query);
    
    this.provaService.listAll('provas', page, query, 'titulo', this.provaForms.value).subscribe(
      (resp) => {
        this.items = resp;
        this.showLoad = false;
        this.convertData(this.page, this.query);
        this.dataLoaded = Promise.resolve(true);
      }
    );
  }
}