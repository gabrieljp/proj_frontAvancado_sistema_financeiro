// Reúne as operações HTTP de pessoas e devolve os registros recebidos da API à página.

import { api } from './api';
import type { Pessoa } from '../types';

// Representa os dados editáveis do cadastro sem o ID, que já existe na atualização ou é gerado pela API na criação.
export type DadosPessoa = Omit<Pessoa, 'id'>;

// Consulta a lista com GET. O sinal opcional permite que a página cancele a requisição ao sair ou recarregar.
export const listarPessoas = (signal?: AbortSignal) =>
    api.get<Pessoa[]>('/pessoas', { signal }).then((resposta) => resposta.data);

// Envia o cadastro com POST e retorna o registro salvo, incluindo seu identificador.
export const criarPessoa = (dados: DadosPessoa) =>
    api.post<Pessoa>('/pessoas', dados).then((resposta) => resposta.data);

// Envia todos os dados editáveis com PUT para o ID informado.
// encodeURIComponent codifica o identificador usado como segmento da URL.
export const atualizarPessoa = (id: string, dados: DadosPessoa) =>
    api
        .put<Pessoa>(`/pessoas/${encodeURIComponent(id)}`, dados)
        .then((resposta) => resposta.data);

// Envia apenas ativo com PATCH, preservando os demais dados do cadastro.
// Cada função extrai resposta.data para que a página receba o JSON, sem os metadados do Axios.
export const alterarSituacaoPessoa = (id: string, ativo: boolean) =>
    api
        .patch<Pessoa>(`/pessoas/${encodeURIComponent(id)}`, { ativo })
        .then((resposta) => resposta.data);
