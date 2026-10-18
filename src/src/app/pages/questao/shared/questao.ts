export interface Questao {
  id: number;
  descricao: string;
  observacao: string;
  dificuldade?: 'FACIL' | 'MEDIA' | 'DIFICIL' | 'MUITO_DIFICIL' | null;
  areaConhecimento?: string | null;
  provas?: any[];
  alternativas?: any[];
  respostas?: any[];
}

export const DIFICULDADE_OPTIONS = [
  { value: 'FACIL', label: 'Fácil' },
  { value: 'MEDIA', label: 'Média' },
  { value: 'DIFICIL', label: 'Difícil' },
  { value: 'MUITO_DIFICIL', label: 'Muito Difícil' }
];