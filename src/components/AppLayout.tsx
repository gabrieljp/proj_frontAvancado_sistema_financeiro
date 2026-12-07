// Estrutura visual compartilhada por todas as páginas: cabeçalho, navegação, conteúdo e rodapé.

import { Link as RouterLink, Outlet } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container, Box } from '@mui/material';

// Define os destinos e rótulos do menu em uma única lista, usada para gerar os botões de navegação.
const links = [
    { to: '/', label: 'Home' },
    { to: '/lancamentos', label: 'Lançamentos' },
    { to: '/pessoas', label: 'Pessoas' },
    { to: '/sobre', label: 'Sobre' },
];

// Organiza a página como uma coluna com altura mínima de uma tela.
// O conteúdo ocupa o espaço disponível entre o cabeçalho e o rodapé.
export function AppLayout() {
    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <AppBar position="static">
                <Toolbar>
                    <Typography variant="h6" sx={{ flexGrow: 1 }}>
                        Sistema Financeiro
                    </Typography>
                    {/* Gera um botão por destino. RouterLink muda a rota sem solicitar um novo documento ao servidor. */}
                    {links.map((l) => (
                        <Button key={l.to} color="inherit" component={RouterLink} to={l.to}>
                            {l.label}
                        </Button>
                    ))}
                </Toolbar>
            </AppBar>

            {/* Reserva a região principal acessível da página. Outlet renderiza a rota filha selecionada. */}
            <Container component="main" sx={{ flex: 1, py: 4 }}>
                <Outlet />
            </Container>

            {/* Mostra o rodapé institucional com estilos locais do tema. */}
            <Box
                component="footer"
                sx={{ py: 2, textAlign: 'center', bgcolor: 'grey.900', color: 'grey.400' }}
            >
                © 2026 Sistema Financeiro – UNIESP
            </Box>
        </Box>
    );
}