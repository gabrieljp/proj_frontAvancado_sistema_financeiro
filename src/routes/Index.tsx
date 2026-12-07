// Centraliza a navegação por URL e associa cada caminho ao componente de sua página.

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from '../components/AppLayout';
import Home from '../pages/Home';
import Lancamentos from '../pages/Lancamentos';
import LancamentoForm from '../pages/LancamentoForm';
import LancamentoDetalhe from '../pages/LancamentoDetalhe';
import Pessoas from '../pages/Pessoas';
import Sobre from '../pages/Sobre';

// BrowserRouter sincroniza a navegação com o histórico do navegador.
// As rotas filhas compartilham AppLayout e aparecem na região Outlet desse layout.
export function AppRoutes() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<AppLayout />}>
                    {/* A rota index corresponde à página inicial; as demais identificam lista, cadastro, detalhes e páginas de apoio.
                        O segmento :id é dinâmico e é lido com useParams na página de detalhes. */}
                    <Route index element={<Home />} />
                    <Route path="lancamentos" element={<Lancamentos />} />
                    <Route path="lancamentos/novo" element={<LancamentoForm />} />
                    <Route path="lancamentos/:id" element={<LancamentoDetalhe />} />
                    <Route path="pessoas" element={<Pessoas />} />
                    <Route path="sobre" element={<Sobre />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}