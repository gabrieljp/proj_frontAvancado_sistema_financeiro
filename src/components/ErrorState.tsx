// Padroniza a apresentação de falhas e permite que cada página forneça uma ação opcional de retorno.

import { Alert, Button, Stack } from '@mui/material';

// Recebe a mensagem obrigatória e, opcionalmente, a função que deve ser executada ao voltar.
interface ErrorStateProps {
    mensagem: string;
    onVoltar?: () => void;
}

// Sempre exibe o alerta de erro. O botão de retorno só aparece se onVoltar tiver sido fornecido pela página.
export function ErrorState({ mensagem, onVoltar }: ErrorStateProps) {
    return (
        <Stack spacing={2}>
            <Alert severity="error">{mensagem}</Alert>
            {onVoltar && (
                <div>
                    <Button onClick={onVoltar}>Voltar para a lista</Button>
                </div>
            )}
        </Stack>
    );
}