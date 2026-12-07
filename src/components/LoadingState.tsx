// Componente reutilizável para indicar que uma página ainda está aguardando dados.

import { Box, CircularProgress } from '@mui/material';

// Centraliza o indicador circular e aplica espaçamento vertical, mantendo o mesmo estado visual nas telas que o reutilizam.
export function LoadingState() {
    return (
        <Box sx={{ textAlign: 'center', py: 6 }}>
            <CircularProgress />
        </Box>
    );
}