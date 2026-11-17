export interface Prova {
  idProva: number;
  id: number;
  titulo: string;
  anoAplicacao: number;
  serie: '1' | '2' | '3';
  periodo: 'matutino' | 'vespertino';
  bimestre: '1B' | '2B';
  turmas?: string[];
  tempoMaximo: number | null;
  salvarTempoResposta: boolean;
  aplicacoes?: AplicacaoProva[];
  questoes?: Questao[];
}

export interface AplicacaoProva {
  id: number;
  idProva: number;
  tipo: string;
  dataHoraInicio: string;
  dataHoraFim: string;
  titulo?: string;
  tempoMaximo?: number | null;
  salvarTempoResposta?: boolean;
}

export interface Questao {
  id?: number;
  idQuestao: number;
  descricao: string;
  observacao: string;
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
  idAplicacao: number;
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
