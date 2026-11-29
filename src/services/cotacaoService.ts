import axios from 'axios';

export interface CotacaoDolar {
    valor: number;
}

interface RespostaAwesomeApi {
    USDBRL: {
        bid: string;
    };
}

const URL_COTACAO = 'https://economia.awesomeapi.com.br/json/last/USD-BRL';

export const buscarCotacaoDolar = () =>
    axios.get<RespostaAwesomeApi>(URL_COTACAO).then((r): CotacaoDolar => ({
        valor: Number(r.data.USDBRL.bid),
    }));