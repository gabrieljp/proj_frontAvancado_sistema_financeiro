// Dashboard inicial: resume os lançamentos da API local e mostra a cotação obtida de um serviço externo.

import { useEffect, useState } from 'react';
import { Typography, Stack, Box } from '@mui/material';
import { listarLancamentos } from '../services/lancamentoService';
import { buscarCotacaoDolar } from '../services/cotacaoService';
import type { CotacaoDolar } from '../services/cotacaoService';
import { ResumoCard } from '../components/ResumoCard';
import type { Lancamento } from '../types';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';


export default function Home() {
    // Separa os estados do resumo financeiro dos estados da cotação.
    // Assim, uma falha na consulta externa pode ser informada sem descartar o resumo carregado da API local.
    const [lancamentos, setLancamentos] = useState<Lancamento[]>([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [cotacao, setCotacao] = useState<CotacaoDolar | null>(null);
    const [erroCotacao, setErroCotacao] = useState<string | null>(null);

    // Ao montar a página, busca os lançamentos, guarda os dados e encerra o carregamento mesmo se a consulta falhar.
    useEffect(() => {
        listarLancamentos()
            .then(setLancamentos)
            .catch(() => setErro('Não foi possível carregar o resumo. Verifique se a API está rodando.'))
            .finally(() => setLoading(false));
    }, []);

    // Consulta o dólar em um efeito independente e registra sua própria mensagem de erro em caso de falha.
    useEffect(() => {
        buscarCotacaoDolar()
            .then(setCotacao)
            .catch(() => setErroCotacao('Não foi possível carregar a cotação do dólar.'));
    }, []);

    // Enquanto os lançamentos não chegam, exibe o indicador compartilhado. Se a consulta principal falhar, apresenta o erro no lugar do dashboard.
    if (loading) return <LoadingState />;
    if (erro) return <ErrorState mensagem={erro} />;


    // Filtra cada tipo e soma os valores para calcular receitas, despesas e saldo previsto.
    // O cálculo considera todos os lançamentos carregados, sem separar pagos de pendentes.
    const receitas = lancamentos
        .filter((l) => l.tipo === 'RECEITA')
        .reduce((soma, l) => soma + l.valor, 0);
    const despesas = lancamentos
        .filter((l) => l.tipo === 'DESPESA')
        .reduce((soma, l) => soma + l.valor, 0);
    const saldo = receitas - despesas;

    return (
        <>
            <Typography variant="h4" gutterBottom>Resumo financeiro</Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Visão geral de todos os lançamentos cadastrados.
            </Typography>

            {/* Distribui os cartões em coluna no celular e em linha em telas maiores.
                O saldo escolhe a cor conforme o sinal e a cotação só aparece quando a resposta externa foi recebida. */}
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2}>
                <ResumoCard titulo="Receitas" valor={receitas} cor="success.main" />
                <ResumoCard titulo="Despesas" valor={despesas} cor="error.main" />
                <ResumoCard titulo="Saldo" valor={saldo} cor={saldo >= 0 ? 'primary.main' : 'error.main'} />
                {cotacao && <ResumoCard titulo="Dólar hoje" valor={cotacao.valor} />}
            </Stack>

            {/* Apresenta a falha da cotação abaixo dos cartões, preservando o restante do resumo financeiro. */}
            {erroCotacao && (
                <Box sx={{ mt: 2 }}>
                    <ErrorState mensagem={erroCotacao} />
                </Box>
            )}
        </>
    );
}