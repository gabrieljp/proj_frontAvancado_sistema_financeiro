// Formulário de cadastro e edição de pessoas. Valida os campos e delega a persistência à página que o abriu.

import { useState } from 'react';
import type { FormEvent } from 'react';
import {
    Alert,
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    FormControlLabel,
    Stack,
    Switch,
    TextField,
    Typography,
} from '@mui/material';
import type { Pessoa } from '../types';
import type { DadosPessoa } from '../services/pessoaService';

// Converte a sequência de siglas em um array, reutilizado nas opções do seletor e na validação da UF.
const estados =
    'AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(
        ' ',
    );

// Contrato entre página e formulário: pessoa existente é opcional; salvando e erro refletem a gravação;
// onSalvar recebe os dados validados e onCancelar solicita o fechamento da janela.
interface PessoaFormProps {
    pessoa?: Pessoa;
    salvando: boolean;
    erro: string | null;
    onSalvar: (dados: DadosPessoa) => Promise<void>;
    onCancelar: () => void;
}

// Recebe as propriedades por desestruturação. O único estado próprio armazena falhas de validação local;
// o estado da gravação e o erro da API continuam sob responsabilidade da página.
export default function PessoaForm({
    pessoa,
    salvando,
    erro,
    onSalvar,
    onCancelar,
}: PessoaFormProps) {
    const [erroValidacao, setErroValidacao] = useState<string | null>(null);

    // Intercepta o envio HTML para evitar recarregamento e ignora novos envios durante a gravação.
    // FormData lê os controles por name; a função texto converte os valores e remove espaços nas extremidades.
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (salvando) return;
        const formulario = new FormData(event.currentTarget);
        const texto = (campo: string) =>
            String(formulario.get(campo) ?? '').trim();
        // Monta o objeto enviado à API com nome, situação e endereço.
        // O interruptor marcado envia on, convertido para booleano pela comparação do campo ativo.
        const dados: DadosPessoa = {
            nome: texto('nome'),
            ativo: formulario.get('ativo') === 'on',
            endereco: {
                logradouro: texto('logradouro'),
                numero: texto('numero'),
                complemento: texto('complemento'),
                bairro: texto('bairro'),
                cep: texto('cep'),
                cidade: texto('cidade'),
                estado: texto('estado'),
            },
        };
        // Reúne os campos obrigatórios. Se algum ficar vazio após trim, mostra a mensagem e interrompe o envio;
        // o complemento não participa dessa lista porque é opcional.
        const obrigatorios = [
            dados.nome,
            dados.endereco.logradouro,
            dados.endereco.numero,
            dados.endereco.bairro,
            dados.endereco.cep,
            dados.endereco.cidade,
            dados.endereco.estado,
        ];
        if (obrigatorios.some((valor) => !valor)) {
            setErroValidacao(
                'Preencha os campos obrigatórios. Espaços em branco não são aceitos.',
            );
            return;
        }
        // Confere o formato completo do CEP e a presença da UF na lista de estados.
        // O CEP pode ter oito dígitos, com ou sem hífen entre o quinto e o sexto.
        if (
            !/^\d{5}-?\d{3}$/.test(dados.endereco.cep) ||
            !estados.includes(dados.endereco.estado)
        ) {
            setErroValidacao(
                'Confira o CEP (8 dígitos) e selecione uma UF válida.',
            );
            return;
        }
        // Com os dados válidos, limpa a mensagem local e chama onSalvar.
        // A página trata o resultado e as falhas dessa Promise, enquanto o formulário permanece responsável pelos campos.
        setErroValidacao(null);
        void onSalvar(dados);
    };

    return (
        // Mantém o formulário em uma janela identificada pelo título para leitores de tela.
        // O fechamento fica bloqueado durante a gravação e o título muda entre criação e edição.
        <Dialog
            open
            fullWidth
            maxWidth="sm"
            onClose={salvando ? undefined : onCancelar}
            aria-labelledby="pessoa-form-titulo"
        >
            <form onSubmit={handleSubmit}>
                <DialogTitle id="pessoa-form-titulo">
                    {pessoa ? 'Editar pessoa' : 'Nova pessoa'}
                </DialogTitle>
                <DialogContent dividers>
                    <Stack spacing={2}>
                        {/* Mostra uma mensagem apenas se houver falha e dá prioridade ao erro local em relação ao erro recebido da API. */}
                        {(erroValidacao || erro) && (
                            <Alert severity="error">
                                {erroValidacao || erro}
                            </Alert>
                        )}
                        {/* Campos usam name para a leitura via FormData e defaultValue para preencher os dados existentes.
                            required e maxLength orientam a validação HTML; disabled bloqueia os controles durante salvando. */}
                        <TextField
                            name="nome"
                            label="Nome"
                            defaultValue={pessoa?.nome ?? ''}
                            required
                            autoFocus
                            fullWidth
                            disabled={salvando}
                            slotProps={{ htmlInput: { maxLength: 150 } }}
                        />
                        {/* Agrupa os dados do endereço. Os pares de campos ficam em coluna em telas estreitas e em linha a partir de sm;
                            o CEP também recebe validação HTML, e a UF usa um seletor nativo com uma opção inicial vazia. */}
                        <Typography variant="subtitle1" component="h2">
                            Endereço
                        </Typography>
                        <TextField
                            name="logradouro"
                            label="Logradouro"
                            defaultValue={pessoa?.endereco.logradouro ?? ''}
                            required
                            fullWidth
                            disabled={salvando}
                            slotProps={{ htmlInput: { maxLength: 150 } }}
                        />
                        <Stack
                            direction={{ xs: 'column', sm: 'row' }}
                            spacing={2}
                        >
                            <TextField
                                name="numero"
                                label="Número"
                                defaultValue={pessoa?.endereco.numero ?? ''}
                                required
                                fullWidth
                                disabled={salvando}
                                slotProps={{ htmlInput: { maxLength: 20 } }}
                            />
                            <TextField
                                name="complemento"
                                label="Complemento"
                                defaultValue={
                                    pessoa?.endereco.complemento ?? ''
                                }
                                fullWidth
                                disabled={salvando}
                                slotProps={{ htmlInput: { maxLength: 100 } }}
                            />
                        </Stack>
                        <Stack
                            direction={{ xs: 'column', sm: 'row' }}
                            spacing={2}
                        >
                            <TextField
                                name="bairro"
                                label="Bairro"
                                defaultValue={pessoa?.endereco.bairro ?? ''}
                                required
                                fullWidth
                                disabled={salvando}
                                slotProps={{ htmlInput: { maxLength: 100 } }}
                            />
                            <TextField
                                name="cep"
                                label="CEP"
                                defaultValue={pessoa?.endereco.cep ?? ''}
                                required
                                fullWidth
                                disabled={salvando}
                                helperText="00000-000 ou 8 dígitos"
                                slotProps={{
                                    htmlInput: {
                                        maxLength: 9,
                                        pattern: '[0-9]{5}-?[0-9]{3}',
                                        inputMode: 'numeric',
                                    },
                                }}
                            />
                        </Stack>
                        <Stack
                            direction={{ xs: 'column', sm: 'row' }}
                            spacing={2}
                        >
                            <TextField
                                name="cidade"
                                label="Cidade"
                                defaultValue={pessoa?.endereco.cidade ?? ''}
                                required
                                fullWidth
                                disabled={salvando}
                                slotProps={{ htmlInput: { maxLength: 100 } }}
                            />
                            <TextField
                                name="estado"
                                label="Estado (UF)"
                                select
                                defaultValue={pessoa?.endereco.estado ?? ''}
                                required
                                fullWidth
                                disabled={salvando}
                                slotProps={{
                                    select: { native: true },
                                    inputLabel: { shrink: true },
                                }}
                            >
                                <option value="">Selecione</option>
                                {/* Cria uma opção por UF. A sigla é usada como chave estável do React, valor do campo e texto visível. */}
                                {estados.map((estado) => (
                                    <option key={estado} value={estado}>
                                        {estado}
                                    </option>
                                ))}
                            </TextField>
                        </Stack>
                        {/* Associa o texto ao interruptor de situação. O cadastro novo começa ativo;
                            na edição, defaultChecked preserva também o valor false já salvo. */}
                        <FormControlLabel
                            label="Pessoa ativa para novos lançamentos"
                            control={
                                <Switch
                                    name="ativo"
                                    defaultChecked={pessoa?.ativo ?? true}
                                    disabled={salvando}
                                />
                            }
                        />
                        <Typography variant="caption" color="text.secondary">
                            * Campos obrigatórios. O complemento é opcional.
                        </Typography>
                    </Stack>
                </DialogContent>
                {/* Reúne Cancelar e o botão de envio. Durante salvando, as ações ficam bloqueadas e o botão informa o processamento. */}
                <DialogActions sx={{ p: 2 }}>
                    <Button onClick={onCancelar} disabled={salvando}>
                        Cancelar
                    </Button>
                    <Button
                        type="submit"
                        variant="contained"
                        disabled={salvando}
                    >
                        {salvando ? 'Salvando...' : 'Salvar pessoa'}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
}
