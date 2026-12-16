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
  isCollapsed = true;

  // Turmas possíveis (A a X), as mesmas do cadastro da prova
  readonly letrasTurma = 'ABCDEFGHIJKLMNOPQRSTUVWX'.split('');

  provaForms = this.fb.group({
    idArea: [null],
    idAssunto: [null],
    turmas: [[] as string[]],
    areas: [[] as string[]],
    anoAplicacao: [null as number | null],
    serie: [null as string | null],
    periodo: [null as string | null],
  });

  // Valores dos filtros, vindos do back (só o que existe nas provas)
  opcoes: { anos: number[]; series: string[]; periodos: string[]; areas: string[] } = {
    anos: [], series: [], periodos: [], areas: []
  };

  get idAssunto() { return this.provaForms.get('idAssunto'); }

  ngOnInit() {
    super.ngOnInit();
    this.provaService.getFiltros().subscribe(resp => {
      this.opcoes = resp['data'];
    });
  }

  // Campos de várias opções marcadas (checkbox): turmas e áreas
  marcada(campo: 'turmas' | 'areas', valor: string): boolean {
    return this.provaForms.get(campo).value.includes(valor);
  }

  alternar(campo: 'turmas' | 'areas', valor: string) {
    const marcadas = new Set<string>(this.provaForms.get(campo).value);
    if (marcadas.has(valor)) {
      marcadas.delete(valor);
    } else {
      marcadas.add(valor);
    }
    this.provaForms.get(campo).setValue([...marcadas].sort());
  }

  buscar() {
    this.page = 1;
    this.getData(1, this.query);
  }

  limpar() {
    this.provaForms.patchValue({ turmas: [], areas: [], anoAplicacao: null, serie: null, periodo: null });
    this.buscar();
  }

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
        this.convertData();
        this.dataLoaded = Promise.resolve(true);
      }
    );
  }
}