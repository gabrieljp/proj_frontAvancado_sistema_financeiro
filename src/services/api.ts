// Cliente HTTP compartilhado pelos serviços que acessam os dados locais do sistema.

import axios from 'axios';

// Configura a URL base do json-server. Os demais serviços fornecem apenas caminhos como /pessoas e /lancamentos.
// A API simulada é iniciada separadamente com npm run api na porta 3001.
export const api = axios.create({
    baseURL: 'http://localhost:3001',
});