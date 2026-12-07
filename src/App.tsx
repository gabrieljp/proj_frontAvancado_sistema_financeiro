// Componente raiz da aplicação. As páginas e o layout são definidos no módulo de rotas.


import { AppRoutes } from './routes/Index';

// Renderiza o roteador, que escolhe qual página mostrar conforme o endereço atual.
export function App() {
  return <AppRoutes />;
}

export default App;

