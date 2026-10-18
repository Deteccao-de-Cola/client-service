import { Component, Input, Output, EventEmitter, Renderer2 } from '@angular/core';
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

export class SelectableQuestaoListComponent extends BaseListComponent {
  constructor(public baseService: BaseService, private fb: FormBuilder, private questaoService: QuestaoService, private renderer: Renderer2) {
    super(baseService);
  }
  @Input() areaConhecimento: string | null = null;
  @Output() selectedQuestionsEvent = new EventEmitter<number[]>;

  itemName = 'descricao';
  namedRoute = 'questao';
  isCollapsed = true;
  questaosData: List;
  questaosMeta: Meta;
  page = 1;
  query = '';
  showPreview = false;
  questaoForm = this.fb.group({
    page: 0,
    per_page: 15,
    descricao: [''],
    areaConhecimento: [null as string | null]
  });

  remapFilterParams() {
    this.getData(this.page, this.query);
  }

  get descricao() { return this.questaoForm.get('descricao'); }
  get pageForms() { return this.questaoForm.get('page'); }
  get per_page() { return this.questaoForm.get('per_page'); }

  get filteredSelectedList() {
    if (!this.areaConhecimento) return this.itemSelectedList;
    return this.itemSelectedList.filter(item => item.areaConhecimento === this.areaConhecimento);
  }

  ngOnInit() {
    this.questaoForm.get('areaConhecimento').setValue(this.areaConhecimento);
    this.getData(this.page, this.query);
  }

  getData(page: number, query: string) {
    this.descricao.setValue(this.query);
    this.pageForms.setValue(this.page);
    this.per_page.setValue(15);
    this.questaoForm.get('areaConhecimento').setValue(this.areaConhecimento);

    this.questaoService.listAll(this.namedRoute, page, query, this.itemName, this.questaoForm.value).subscribe(
      (resp) => {
        this.ListData = resp;
      }
    );
  }
}
