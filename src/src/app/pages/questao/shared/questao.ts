export interface Questao {
  id: number;
  nome: string;
  descricao: string;
  dificuldade?: 'FACIL' | 'MEDIA' | 'DIFICIL' | 'MUITO_DIFICIL' | null;
  areaConhecimento?: 'CN' | 'COD' | 'HUM' | 'MAT' | null;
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

export const AREA_CONHECIMENTO_OPTIONS = [
  { value: 'CN', label: 'Ciências da Natureza' },
  { value: 'COD', label: 'Codificação' },
  { value: 'HUM', label: 'Humanas' },
  { value: 'MAT', label: 'Matemática' }
];