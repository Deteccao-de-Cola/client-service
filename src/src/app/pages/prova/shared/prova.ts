export interface Prova {
  idProva: number;
  id: number;
  titulo: string;
  tempoMaximo: number | null;
  dataHoraAplicacao: string | null;
  dataHoraInicio: string | null;
  dataHoraFim: string | null;
  salvarTempoResposta: boolean;
  questoes?: Questao[];
}

export interface Questao {
  id?: number;
  idQuestao: number;
  nome: string;
  descricao: string;
  opcaoCorreta: number;
  idProva: number;
  alternativas?: Alternativa[];
}

export interface Alternativa {
  idAlternativa: number;
  descricao: string;
  idQuestao: number;
}

export interface RespostaUsuario {
  cpf: number;
  idQuestao: number;
  resposta: number;
  dataHoraResposta: string;
}

export interface RealizaProva {
  cpf: number;
  idProva: number;
  dataHoraInicio: string | null;
  dataHoraFim: string | null;
  finalizada: boolean;
}

export interface ProvaStatus {
  iniciada: boolean;
  finalizada: boolean;
  dataHoraInicio: string | null;
  dataHoraFim: string | null;
}