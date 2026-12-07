// Modelos TypeScript compartilhados entre páginas, componentes e serviços. Descrevem os dados, sem gerar validação no navegador.

// Restringe o tipo financeiro aos dois valores previstos no projeto.
export type TipoLancamento = 'RECEITA' | 'DESPESA';

// Agrupa os campos de endereço da pessoa; complemento é opcional e os demais campos compõem o cadastro completo.
export interface Endereco {
    logradouro: string;
    numero: string;
    complemento?: string;
    bairro: string;
    cep: string;
    cidade: string;
    estado: string;
}

// Representa a classificação de uma movimentação por identificador e nome.
export interface Categoria {
    id: string;
    nome: string;
}

// Representa o cadastro vinculado aos lançamentos, incluindo sua situação e o endereço incorporado.
export interface Pessoa {
    id: string;
    nome: string;
    ativo: boolean;
    endereco: Endereco;
}

// Descreve a movimentação financeira. Os IDs relacionam pessoa e categoria;
// pagamento e observação são opcionais, e as datas são transportadas como strings pela API.
export interface Lancamento {
    id: string;
    descricao: string;
    tipo: TipoLancamento;
    dataVencimento: string;
    dataPagamento?: string;
    valor: number;
    observacao?: string;
    categoriaId: string;
    pessoaId: string;
}