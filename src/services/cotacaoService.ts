// Consulta a cotação USD/BRL na AwesomeAPI, separadamente da API local de cadastros e lançamentos.

import axios from 'axios';

// Define o formato simplificado usado pela Home: apenas o valor numérico da cotação.
export interface CotacaoDolar {
    valor: number;
}

// Descreve o trecho da resposta externa utilizado pelo serviço. bid chega como string dentro de USDBRL.
// Essa tipagem auxilia o desenvolvimento, mas não valida a resposta em tempo de execução.
interface RespostaAwesomeApi {
    USDBRL: {
        bid: string;
    };
}

// Mantém o endereço externo separado do cliente Axios configurado para localhost.
const URL_COTACAO = 'https://economia.awesomeapi.com.br/json/last/USD-BRL';

// Busca a resposta externa e converte bid para número antes de entregá-lo à página.
// Uma falha da requisição propaga a Promise rejeitada e é tratada pela Home.
export const buscarCotacaoDolar = () =>
    axios.get<RespostaAwesomeApi>(URL_COTACAO).then((r): CotacaoDolar => ({
        valor: Number(r.data.USDBRL.bid),
    }));