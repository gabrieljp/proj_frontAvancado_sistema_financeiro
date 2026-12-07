// Reúne as operações HTTP usadas pela listagem, pelo cadastro e pelos detalhes de lançamentos.

import { api } from './api';
import type { Lancamento, Pessoa, Categoria } from '../types';

// As três consultas GET retornam somente o corpo JSON da resposta Axios.
// Pessoas e categorias são carregadas para preencher seletores e resolver os nomes dos vínculos.
export const listarLancamentos = () =>
    api.get<Lancamento[]>('/lancamentos').then((r) => r.data);

export const listarPessoas = () =>
    api.get<Pessoa[]>('/pessoas').then((r) => r.data);

export const listarCategorias = () =>
    api.get<Categoria[]>('/categorias').then((r) => r.data);

// Cria uma movimentação com POST. Omit remove id do tipo de entrada porque o identificador é gerado pela API.
export const criarLancamento = (dados: Omit<Lancamento, 'id'>) =>
    api.post<Lancamento>('/lancamentos', dados).then((r) => r.data);

// Consulta um único registro pelo ID recebido da rota de detalhes.
export const buscarLancamento = (id: string) =>
    api.get<Lancamento>(`/lancamentos/${id}`).then((r) => r.data);

// Remove o registro identificado pelo ID. A confirmação da ação é responsabilidade da página de detalhes.
export const excluirLancamento = (id: string) =>
    api.delete(`/lancamentos/${id}`);