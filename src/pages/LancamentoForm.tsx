// Formulário de criação de receitas e despesas, conectado às pessoas e categorias da API simulada.

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Typography, Paper, TextField, MenuItem, Button, Stack, Alert,
} from '@mui/material';
import {
    listarPessoas, listarCategorias, criarLancamento,
} from '../services/lancamentoService';
import type { Pessoa, Categoria, TipoLancamento } from '../types';
import { LoadingState } from '../components/LoadingState';

export default function LancamentoForm() {
    // Prepara o retorno à listagem e guarda dados auxiliares, mensagens e o estado da gravação.
    const navigate = useNavigate();

    const [pessoas, setPessoas] = useState<Pessoa[]>([]);
    const [categorias, setCategorias] = useState<Categoria[]>([]);
    const [loading, setLoading] = useState(true);
    const [salvando, setSalvando] = useState(false);
    const [erro, setErro] = useState<string | null>(null);

    // Guarda cada valor digitado em um estado próprio. Os campos são controlados por value e onChange;
    // o valor monetário permanece como texto até ser convertido no envio.
    const [descricao, setDescricao] = useState('');
    const [tipo, setTipo] = useState<TipoLancamento>('DESPESA');
    const [valor, setValor] = useState('');
    const [dataVencimento, setDataVencimento] = useState('');
    const [pessoaId, setPessoaId] = useState('');
    const [categoriaId, setCategoriaId] = useState('');
    const [observacao, setObservacao] = useState('');

    // Busca pessoas e categorias em paralelo ao montar o formulário.
    // A lista de pessoas é filtrada para oferecer somente cadastros ativos.
    useEffect(() => {
        Promise.all([listarPessoas(), listarCategorias()])
            .then(([p, c]) => {
                setPessoas(p.filter((pessoa) => pessoa.ativo));
                setCategorias(c);
            })
            .catch(() => setErro('Não foi possível carregar pessoas e categorias.'))
            .finally(() => setLoading(false));
    }, []);

    // Limpa o erro anterior e valida a presença dos campos obrigatórios e o valor maior que zero.
    // Em uma falha, mostra a mensagem e retorna antes de chamar a API.
    const handleSubmit = async () => {
        setErro(null);

        if (!descricao.trim() || !valor || !dataVencimento || !pessoaId || !categoriaId) {
            setErro('Preencha todos os campos obrigatórios.');
            return;
        }
        if (Number(valor) <= 0) {
            setErro('O valor deve ser maior que zero.');
            return;
        }

        // Inicia a gravação, converte valor para número e envia o lançamento. O pagamento vazio representa pendência.
        // Após sucesso, volta à listagem; catch informa falha e finally libera o botão em qualquer resultado.
        setSalvando(true);
        try {
            await criarLancamento({
                descricao: descricao.trim(),
                tipo,
                valor: Number(valor),
                dataVencimento,
                dataPagamento: '',
                observacao,
                pessoaId,
                categoriaId,
            });
            navigate('/lancamentos');
        } catch {
            setErro('Não foi possível salvar o lançamento. Verifique se a API está rodando.');
        } finally {
            setSalvando(false);
        }
    };

    // Aguarda as listas auxiliares antes de mostrar os seletores do formulário.
    if (loading) return <LoadingState />;

    return (
        // Agrupa os campos em uma superfície centralizada. O alerta é condicional e os controles refletem os estados definidos acima.
        <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
            <Typography variant="h4" gutterBottom>Novo lançamento</Typography>

            <Stack spacing={2}>
                {erro && <Alert severity="error">{erro}</Alert>}

                {/* Conecta os campos à digitação do usuário. Os seletores usam os dados carregados e o vencimento usa um input de data
                    com rótulo elevado para não se sobrepor ao formato nativo. */}
                <TextField
                    label="Descrição"
                    value={descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    required
                />

                <TextField
                    select
                    label="Tipo"
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value as TipoLancamento)}
                >
                    <MenuItem value="RECEITA">Receita</MenuItem>
                    <MenuItem value="DESPESA">Despesa</MenuItem>
                </TextField>

                <TextField
                    label="Valor (R$)"
                    type="number"
                    value={valor}
                    onChange={(e) => setValor(e.target.value)}
                    required
                />

                <TextField
                    label="Data de vencimento"
                    type="date"
                    value={dataVencimento}
                    onChange={(e) => setDataVencimento(e.target.value)}
                    slotProps={{ inputLabel: { shrink: true } }}
                    required
                />

                <TextField
                    select
                    label="Pessoa"
                    value={pessoaId}
                    onChange={(e) => setPessoaId(e.target.value)}
                    required
                >
                    {pessoas.map((p) => (
                        <MenuItem key={p.id} value={p.id}>{p.nome}</MenuItem>
                    ))}
                </TextField>

                <TextField
                    select
                    label="Categoria"
                    value={categoriaId}
                    onChange={(e) => setCategoriaId(e.target.value)}
                    required
                >
                    {categorias.map((c) => (
                        <MenuItem key={c.id} value={c.id}>{c.nome}</MenuItem>
                    ))}
                </TextField>

                <TextField
                    label="Observação"
                    value={observacao}
                    onChange={(e) => setObservacao(e.target.value)}
                    multiline
                    rows={3}
                />

                {/* Cancelar retorna à listagem; Salvar chama handleSubmit e fica bloqueado enquanto a gravação está em andamento. */}
                <Stack direction="row" spacing={2} sx={{ justifyContent: 'flex-end' }}>
                    <Button onClick={() => navigate('/lancamentos')}>Cancelar</Button>
                    <Button variant="contained" onClick={handleSubmit} disabled={salvando}>
                        {salvando ? 'Salvando...' : 'Salvar'}
                    </Button>
                </Stack>
            </Stack>
        </Paper>
    );
}