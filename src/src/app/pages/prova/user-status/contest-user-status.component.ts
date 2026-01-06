import { Component, Input, OnInit } from '@angular/core';
import { TreeviewItem, TreeviewConfig } from 'ngx-treeview';
import { QuestaoService } from '../../questao/shared/questao.service';
import { ProvaService } from '../shared/prova.service';

interface ContestStats {
  total: number;
  hits: number;
  mistakes: number;
}

interface SubjectNode {
  id: number;
  name: string;
  stats?: ContestStats;
  children?: SubjectNode[];
}

@Component({
  selector: 'contest-user-status',
  templateUrl: './contest-user-status.component.html',
  styleUrls: ['./contest-user-status.component.scss']
})
export class ContestUserStatusComponent implements OnInit {
  @Input() contestId: number;
  
  itemTreeView: TreeviewItem[] = [];
  configTreeView: any;
  treeMap: any[] = [];
  withChild: number = 1;

  constructor(private provaService: ProvaService) {}

  ngOnInit() {
    this.configTreeView = this.treeViewConfig();
    this.loadContestStatistics();
  }

  loadContestStatistics() {
    // Get contest results and build tree structure
    this.provaService.getResults(this.contestId).subscribe((resp) => {
      if (resp && resp['data']) {
        const stats = resp['data']['stats'];
        const questionResults = resp['data']['questionResults'];
        
        // Build a simple tree structure with overall statistics
        const itemsArray = this.buildTreeFromResults(stats, questionResults);
        this.itemTreeView = itemsArray;
      }
    }, error => {
      console.error('Error loading contest statistics:', error);
      // Create empty tree on error
      this.itemTreeView = [this.createRootItem()];
    });
  }

  buildTreeFromResults(stats: any, questionResults: any[]): TreeviewItem[] {
    const items: TreeviewItem[] = [];
    
    // Create root item with overall statistics
    const rootStats = {
      total: questionResults?.length || 0,
      hits: questionResults?.filter(q => q.correct === 1).length || 0,
      mistakes: 0
    };
    rootStats.mistakes = rootStats.total - rootStats.hits;

    const rootItem = new TreeviewItem({
      text: 'Todas as Questões',
      value: {
        data: this.contestId,
        root: true,
        name: 'Todas as Questões',
        total: rootStats.total,
        hits: rootStats.hits,
        mistakes: rootStats.mistakes
      },
      checked: false,
      collapsed: false,
      children: this.buildQuestionItems(questionResults)
    });

    items.push(rootItem);
    return items;
  }

  buildQuestionItems(questionResults: any[]): TreeviewItem[] {
    if (!questionResults || questionResults.length === 0) {
      return [];
    }

    return questionResults.map((question, index) => {
      const isCorrect = question.correct === 1;
      return new TreeviewItem({
        text: `Questão ${index + 1} - ${question.nome || 'Sem título'}`,
        value: {
          data: question.idQuestao,
          root: false,
          name: question.nome,
          total: 1,
          hits: isCorrect ? 1 : 0,
          mistakes: isCorrect ? 0 : 1
        },
        checked: false,
        collapsed: true
      });
    });
  }

  createRootItem(): TreeviewItem {
    return new TreeviewItem({
      text: 'Carregando...',
      value: {
        data: 0,
        root: true,
        name: 'Carregando estatísticas...',
        total: 0,
        hits: 0,
        mistakes: 0
      },
      checked: false,
      collapsed: false
    });
  }

  treeViewConfig() {
    return {
      hasAllCheckBox: false,
      hasFilter: false,
      hasCollapseExpand: true,
      decoupleChildFromParent: false,
      maxHeight: 500
    };
  }

  mapChildrenSubjects(children: any[], level: number): TreeviewItem[] {
    if (!children || children.length === 0) {
      return [];
    }

    return children.map(child => {
      const stats = child.stats || { total: 0, hits: 0, mistakes: 0 };
      
      return new TreeviewItem({
        text: child.name || 'Sem nome',
        value: {
          data: child.id,
          root: false,
          name: child.name,
          total: stats.total,
          hits: stats.hits,
          mistakes: stats.mistakes
        },
        checked: false,
        collapsed: true,
        children: child.children ? this.mapChildrenSubjects(child.children, level + 1) : []
      });
    });
  }

  onSelectedChange(event: any) {
    console.log('Selection changed:', event);
  }
}