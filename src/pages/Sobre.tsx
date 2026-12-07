// Página institucional que apresenta a finalidade acadêmica do sistema e os integrantes da equipe.

import { Typography, Paper, List, ListItem, ListItemText } from '@mui/material';

// Concentra os nomes da equipe em um array para alimentar a lista exibida abaixo.
const equipe = [
    'Gabriel Marcos Ferreira de Oliveira',
    'Lucas Emanuel de Oliveira Costa',
    'Miguel da Silva Lourenço',
    'Gustavo Chagas do Nascimento',
];

// Apresenta o texto do projeto e transforma cada nome em um item visual.
// A chave usa o nome para que o React identifique os elementos da lista.
export default function Sobre() {
    return (
        <Paper sx={{ p: 4 }}>
            <Typography variant="h4" gutterBottom>Sobre o projeto</Typography>
            <Typography sx={{ mb: 2 }}>
                Sistema de controle de lançamentos financeiros desenvolvido em React com
                TypeScript para a disciplina de Tecnologia para Frontend Avançado (UNIESP).
            </Typography>

            <Typography variant="h6">Equipe</Typography>
            <List dense>
                {equipe.map((nome) => (
                    <ListItem key={nome} disableGutters>
                        <ListItemText primary={nome} />
                    </ListItem>
                ))}
            </List>
        </Paper>
    );
}