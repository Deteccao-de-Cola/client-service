export interface Questao {
  id: number;
  nome: string;
  descricao: string;
  opcaoCorreta: number;
  dificuldade?: 'FACIL' | 'MEDIA' | 'DIFICIL' | 'MUITO_DIFICIL' | null;
  idProva: number;
  prova?: any;
  alternativas?: any[];
  responde?: any[];
}

export const DIFICULDADE_OPTIONS = [
  { value: 'FACIL', label: 'Fácil' },
  { value: 'MEDIA', label: 'Média' },
  { value: 'DIFICIL', label: 'Difícil' },
  { value: 'MUITO_DIFICIL', label: 'Muito Difícil' }
];