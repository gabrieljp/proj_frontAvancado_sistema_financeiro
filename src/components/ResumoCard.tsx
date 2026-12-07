// Cartão reutilizável do dashboard para apresentar um título e um valor monetário.

import { Paper, Typography } from '@mui/material';

// Define os dados do cartão. A cor é opcional e aceita apenas as alternativas semânticas previstas no tema.
interface ResumoCardProps {
    titulo: string;
    valor: number;
    cor?: 'success.main' | 'error.main' | 'primary.main';
}

// Usa a cor principal quando nenhuma for informada e distribui o cartão no espaço disponível.
// O valor numérico é formatado em real, com separadores e símbolo no padrão brasileiro.
export function ResumoCard({ titulo, valor, cor = 'primary.main' }: ResumoCardProps) {
    return (
        <Paper sx={{ p: 3, flex: 1 }}>
            <Typography variant="subtitle2" color="text.secondary">
                {titulo}
            </Typography>
            <Typography variant="h4" sx={{ color: cor, mt: 1 }}>
                {valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </Typography>
        </Paper>
    );
}