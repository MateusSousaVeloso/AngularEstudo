export interface Aluno {
    id?: number;
    nome: string;
    idade: number;
    curso: string;
    turno: string;
    ativo: boolean;
    criadoEm?: string;
    atualizadoEm?: string;
}