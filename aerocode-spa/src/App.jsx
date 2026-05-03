import { useState } from 'react';
import { useApp } from './viewmodels/AppViewModel';

import Notificacao from './views/Notificacao';
import Sidebar from './views/Sidebar';
import Setup from './views/Setup';
import Login from './views/Login';
import Dashboard from './views/Dashboard';
import Aeronaves from './views/Aeronaves';
import Pecas from './views/Pecas';
import Etapas from './views/Etapas';
import Testes from './views/Testes';
import Relatorios from './views/Relatorios';
import Funcionarios from './views/Funcionarios';

function AppInner() {
  const vm = useApp();
  const [pagina, setPagina] = useState('dashboard');
  const { state } = vm;

  // Nenhum user cadastrado
  if (state.funcionarios.length === 0) {
    return (
      <>
        <Notificacao />
        <Setup onDone={() => { }} />
      </>
    );
  }

  // Tem user, mas nao esta logado
  if (!state.usuarioLogado) {
    return (
      <>
        <Notificacao />
        <Login />
      </>
    );
  }

  // dashboard apos login
  const paginas = {
    dashboard: <Dashboard setPagina={setPagina} />,
    aeronaves: <Aeronaves />,
    pecas: <Pecas />,
    etapas: <Etapas />,
    testes: <Testes />,
    relatorios: <Relatorios />,
    funcionarios: vm.podeAcessar('funcionarios') ? <Funcionarios /> : <div style={{ padding: 20, color: '#c00' }}>Acesso restrito ao Administrador.</div>,
  };
  return (
    <>
      <Notificacao />
      <div className="d-flex vh-100">
        <Sidebar paginaAtual={pagina} setPagina={setPagina} />
        <main className="flex-grow-1 overflow-auto p-4 bg-light">
          {paginas[pagina] || paginas.dashboard}
        </main>
      </div>
    </>
  );
}

export default AppInner;
