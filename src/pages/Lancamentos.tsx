// Lista as movimentações financeiras e permite abrir os detalhes de cada lançamento.

import { useEffect, useState } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import {
    Typography, Alert, Table, TableHead, TableRow,
    TableCell, TableBody, Paper, Chip, Box, TableContainer, Button,
} from '@mui/material';
import {
    listarLancamentos, listarPessoas, listarCategorias,
} from '../services/lancamentoService';
import type { Lancamento, Pessoa, Categoria } from '../types';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';

export default function Lancamentos() {
    // Obtém a navegação por código e mantém separadamente lançamentos, pessoas, categorias e estados da consulta.
    const navigate = useNavigate();

    const [lancamentos, setLancamentos] = useState<Lancamento[]>([]);
    const [pessoas, setPessoas] = useState<Pessoa[]>([]);
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState<string | null>(null);

    // Carrega as três listas em paralelo. Os nomes das relações são resolvidos com as listas auxiliares;
    // se qualquer consulta falhar, a página informa a falha e encerra o carregamento.
    useEffect(() => {
        Promise.all([listarLancamentos(), listarPessoas(), listarCategorias()])
            .then(([l, p, c]) => {
                setLancamentos(l);
                setPessoas(p);
                setCategorias(c);
            })
            .catch(() => setErro('Não foi possível carregar os lançamentos. Verifique se a API está rodando.'))
            .finally(() => setLoading(false));
    }, []);

    // Procura o nome correspondente ao ID armazenado no lançamento.
    // O acesso opcional e o valor alternativo evitam erro se uma pessoa ou categoria não estiver na lista.
    const nomePessoa = (id: string) => pessoas.find((p) => p.id === id)?.nome ?? '—';
    const nomeCategoria = (id: string) => categorias.find((c) => c.id === id)?.nome ?? '—';

    // Interrompe a renderização da tabela enquanto carrega ou quando a consulta terminou com erro.
    if (loading) return <LoadingState />;
    if (erro) return <ErrorState mensagem={erro} />;

    return (
        <>
            {/* Exibe o título e o acesso ao formulário de criação, usando RouterLink para a navegação interna. */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h4">Lançamentos</Typography>
                <Button variant="contained" component={RouterLink} to="/lancamentos/novo">
                    Novo lançamento
                </Button>
            </Box>

            {/* Distingue a lista vazia da lista com dados, mostrando uma orientação ou a tabela completa. */}
            {lancamentos.length === 0 ? (
                <Alert severity="info">Nenhum lançamento cadastrado.</Alert>
            ) : (
                <TableContainer component={Paper}>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Descrição</TableCell>
                                <TableCell>Pessoa</TableCell>
                                <TableCell>Categoria</TableCell>
                                <TableCell>Tipo</TableCell>
                                <TableCell>Vencimento</TableCell>
                                <TableCell align="right">Valor</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {/* Gera uma linha por lançamento; o clique abre a rota de detalhes com o respectivo ID.
                                A chave usa esse ID para identificar cada registro entre renderizações. */}
                            {lancamentos.map((l) => (
                                <TableRow
                                    key={l.id}
                                    hover
                                    sx={{ cursor: 'pointer' }}
                                    onClick={() => navigate(`/lancamentos/${l.id}`)}
                                >
                                    <TableCell>{l.descricao}</TableCell>
                                    <TableCell>{nomePessoa(l.pessoaId)}</TableCell>
                                    <TableCell>{nomeCategoria(l.categoriaId)}</TableCell>
                                    <TableCell>
                                        {/* Diferencia receitas e despesas por texto e cor. As células seguintes mostram o vencimento no padrão brasileiro
                                            e o valor em real; T00:00:00 interpreta a data como meia-noite local ao criar o objeto Date. */}
                                        <Chip
                                            size="small"
                                            label={l.tipo}
                                            color={l.tipo === 'RECEITA' ? 'success' : 'error'}
                                        />
                                    </TableCell>
                                    <TableCell>
                                        {new Date(l.dataVencimento + 'T00:00:00').toLocaleDateString('pt-BR')}
                                    </TableCell>
                                    <TableCell align="right">
                                        {l.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </>
    );
}