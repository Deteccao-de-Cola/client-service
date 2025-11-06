import { Component, Input } from '@angular/core';
import { FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { BaseService } from 'src/app/shared/base.service';
import { ProvaService } from '../shared/prova.service';
import { Prova } from '../shared/prova';

@Component({
  selector: 'app-select-questions',
  templateUrl: './select-questions.component.html',
  styleUrls: ['./select-questions.component.scss']
})
export class SelectQuestionsComponent {
  constructor(
    private fb: FormBuilder, 
    private baseService: BaseService, 
    private provaService: ProvaService, 
    private route: ActivatedRoute
  ) {}
  
  dataId: number;
  form!: FormGroup;
  loading = false;
  disabled = false;
  prova: Prova;
  selectedQuestions: number[];
  itemSelectedList = [];
  
  provaForm = this.fb.group({
    idQuestao: [null]
  });
  
  get idQuestao() {
    return this.provaForm.get('idQuestao');
  }

  getData(resp) {
    this.prova = resp;
    this.itemSelectedList = this.prova['questoes'] || [];
  }

  ngOnInit() {
    this.dataId = Number(this.route.snapshot.paramMap.get('id'));
    console.log(this.dataId);
    
    this.provaService.getDataById(this.dataId).subscribe((resp) => {
      this.getData(resp['data']);
    });
  }

  updateSelectedQuestions($event) {
    this.idQuestao.patchValue($event);
  }

  toggleSubmit() {
    if (this.loading == true) {
      this.loading = false;
      this.disabled = false;
    } else {
      this.loading = true;
      this.disabled = true;
    }
  }

  onSubmit() {
    this.toggleSubmit();
    
    
  }
}