// Consulta um lançamento pelo parâmetro da rota, apresenta seus dados e oferece exclusão com confirmação.

import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
    Typography, Paper, Stack, Button, Chip,
    Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions,
} from '@mui/material';
import {
    buscarLancamento, excluirLancamento, listarPessoas, listarCategorias,
} from '../services/lancamentoService';
import type { Lancamento, Pessoa, Categoria } from '../types';
import { LoadingState } from '../components/LoadingState';
import { ErrorState } from '../components/ErrorState';

export default function LancamentoDetalhe() {
    // Lê :id da URL e prepara a navegação. Os estados separam dados carregados, falhas, abertura da confirmação e exclusão em andamento.
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [lancamento, setLancamento] = useState<Lancamento | null>(null);
    const [pessoas, setPessoas] = useState<Pessoa[]>([]);
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [loading, setLoading] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [confirmando, setConfirmando] = useState(false);
    const [excluindo, setExcluindo] = useState(false);

    // Sempre que o ID muda, busca o lançamento e as listas que permitem mostrar os nomes de pessoa e categoria.
    // Sem ID, não inicia a consulta; uma falha registra a mensagem da página.
    useEffect(() => {
        if (!id) return;
        Promise.all([buscarLancamento(id), listarPessoas(), listarCategorias()])
            .then(([l, p, c]) => {
                setLancamento(l);
                setPessoas(p);
                setCategorias(c);
            })
            .catch(() => setErro('Lançamento não encontrado ou API indisponível.'))
            .finally(() => setLoading(false));
    }, [id]);

    // Envia a exclusão somente com ID disponível. No sucesso retorna à listagem;
    // na falha fecha a confirmação e informa o erro. finally encerra o processamento em ambos os casos.
    const handleExcluir = async () => {
        if (!id) return;
        setExcluindo(true);
        try {
            await excluirLancamento(id);
            navigate('/lancamentos');
        } catch {
            setConfirmando(false);
            setErro('Não foi possível excluir o lançamento.');
        } finally {
            setExcluindo(false);
        }
    };

    // Mostra o carregamento primeiro e, depois, trata erro ou ausência de registro com a possibilidade de voltar à lista.
    if (loading) return <LoadingState />;

    if (erro || !lancamento) {
        return (
            <ErrorState
                mensagem={erro ?? 'Lançamento não encontrado.'}
                onVoltar={() => navigate('/lancamentos')}
            />
        );
    }

    // Resolve os nomes pelos IDs relacionados. A função de data formata o valor no padrão brasileiro
    // e usa Não pago quando a data está vazia ou ausente.
    const pessoa = pessoas.find((p) => p.id === lancamento.pessoaId)?.nome ?? '—';
    const categoria = categorias.find((c) => c.id === lancamento.categoriaId)?.nome ?? '—';
    const formatarData = (d?: string) =>
        d ? new Date(d + 'T00:00:00').toLocaleDateString('pt-BR') : 'Não pago';

    return (
        // Apresenta descrição, tipo, valor, vínculos, vencimento, pagamento e observação em uma superfície centralizada.
        // Valores ausentes de nome ou observação usam um marcador visual no lugar de causar falha.
        <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h4">{lancamento.descricao}</Typography>
                <Chip
                    label={lancamento.tipo}
                    color={lancamento.tipo === 'RECEITA' ? 'success' : 'error'}
                />
            </Stack>

            <Stack spacing={1.5}>
                <Typography variant="h5">
                    {lancamento.valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
                </Typography>
                <Typography><strong>Pessoa:</strong> {pessoa}</Typography>
                <Typography><strong>Categoria:</strong> {categoria}</Typography>
                <Typography><strong>Vencimento:</strong> {formatarData(lancamento.dataVencimento)}</Typography>
                <Typography><strong>Pagamento:</strong> {formatarData(lancamento.dataPagamento)}</Typography>
                <Typography><strong>Observação:</strong> {lancamento.observacao || '—'}</Typography>
            </Stack>

            {/* Voltar navega à listagem; Excluir apenas abre a janela de confirmação, sem apagar o registro neste primeiro clique. */}
            <Stack direction="row" spacing={2} sx={{ justifyContent: 'flex-end', mt: 4 }}>
                <Button onClick={() => navigate('/lancamentos')}>Voltar</Button>
                <Button variant="contained" color="error" onClick={() => setConfirmando(true)}>
                    Excluir
                </Button>
            </Stack>

            {/* A confirmação avisa que a exclusão é definitiva. Cancelar fecha a janela;
                a confirmação chama handleExcluir e bloqueia seu botão enquanto excluindo está ativo. */}
            <Dialog open={confirmando} onClose={() => setConfirmando(false)}>
                <DialogTitle>Excluir lançamento?</DialogTitle>
                <DialogContent>
                    <DialogContentText>Esta ação não pode ser desfeita.</DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setConfirmando(false)}>Cancelar</Button>
                    <Button color="error" onClick={handleExcluir} disabled={excluindo}>
                        {excluindo ? 'Excluindo...' : 'Excluir'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Paper>
    );
}