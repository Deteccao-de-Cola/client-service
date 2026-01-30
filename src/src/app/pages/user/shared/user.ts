import { Aluno } from "./Aluno";
import { Professor } from "./Professor";

export interface User {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  password: string;
  createdAt: string | null;
  updatedAt: string | null;
  CPF?: string | null;
  dataNascimento?: string | null;
  status: number;
  lastIpAddress?: string | null;
  fotoPerfil?: string | null;
  aluno?:Aluno;
  professor?:Professor;
  selected?: boolean;
}
