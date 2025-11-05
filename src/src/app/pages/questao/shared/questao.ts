export interface Questao {
  id: number;
  nome: string; 
  descricao: string;
  opcaoCorreta: number;
  idProva: number; 
  prova?: any;
  alternativas?: any[];
  responde?: any[];
}