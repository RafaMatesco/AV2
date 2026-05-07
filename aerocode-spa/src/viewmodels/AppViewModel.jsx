import React, { createContext, useContext, useReducer, useCallback } from 'react';
import {
  criarFuncionario, criarAeronave, criarPeca, criarEtapa, criarTeste,
  autenticar, podeAcessarModulo, podeEscrever, calcularProgresso, Permissao, StatusEtapa
} from '../models';

const estadoInicial = {
  usuarioLogado: null,
  notificacao: null,

  funcionarios: [
    { id: 'm1', nome: 'Carlos Admin',      usuario: 'admin',      senha: '1234', permissao: Permissao.ADMIN,      ativo: true  },
    { id: 'm2', nome: 'Ana Engenheira',    usuario: 'engenheiro', senha: '1234', permissao: Permissao.ENGENHEIRO, ativo: true  },
    { id: 'm3', nome: 'Bruno Técnico',     usuario: 'tecnico',    senha: '1234', permissao: Permissao.TECNICO,    ativo: true  },
    { id: 'm4', nome: 'Diana (Inativa)',   usuario: 'diana',      senha: '1234', permissao: Permissao.TECNICO,    ativo: false },
  ],

  aeronaves: [
    { id: 'a1', codigo: 'AC-001', modelo: 'Embraer E175',  cliente: 'LATAM Airlines',  status: 'Em Produção' },
    { id: 'a2', codigo: 'AC-002', modelo: 'Boeing 737 MAX', cliente: 'Gol Transportes', status: 'Concluída'   },
    { id: 'a3', codigo: 'AC-003', modelo: 'Airbus A320neo', cliente: 'Azul Linhas',     status: 'Suspensa'    },
  ],

  pecas: [
    { id: 'p1', aeronaveId: 'a1', nome: 'Trem de Pouso Dianteiro',  fornecedor: 'AeroSupply',   prazo: '2026-06-10', status: 'Pendente'     },
    { id: 'p2', aeronaveId: 'a1', nome: 'Motor CFM56',              fornecedor: 'CFM Intl.',    prazo: '2026-05-30', status: 'Em Andamento' },
    { id: 'p3', aeronaveId: 'a1', nome: 'Painel Aviónico Principal', fornecedor: 'Honeywell',   prazo: '2026-04-20', status: 'Concluída'    },
    { id: 'p4', aeronaveId: 'a2', nome: 'Winglet Esquerdo',         fornecedor: 'Boeing Parts', prazo: '2026-03-15', status: 'Concluída'    },
    { id: 'p5', aeronaveId: 'a3', nome: 'APU Garrett',              fornecedor: 'Garrett Inc.', prazo: '2026-07-01', status: 'Pendente'     },
  ],

  etapas: [
    { id: 'e1', aeronaveId: 'a1', funcionarioId: 'm3', nome: 'Montagem da Fuselagem',     status: StatusEtapa.CONCLUIDA,    data: '2026-04-01' },
    { id: 'e2', aeronaveId: 'a1', funcionarioId: 'm2', nome: 'Instalação dos Motores',    status: StatusEtapa.EM_ANDAMENTO, data: '2026-04-15' },
    { id: 'e3', aeronaveId: 'a1', funcionarioId: null, nome: 'Pintura Externa',           status: StatusEtapa.PENDENTE,     data: '2026-05-07' },
    { id: 'e4', aeronaveId: 'a2', funcionarioId: 'm3', nome: 'Revisão Final de Sistemas', status: StatusEtapa.CONCLUIDA,    data: '2026-03-20' },
    { id: 'e5', aeronaveId: 'a3', funcionarioId: 'm2', nome: 'Inspeção Estrutural',       status: StatusEtapa.PENDENTE,     data: '2026-05-07' },
  ],

  testes: [
    { id: 't1', aeronaveId: 'a1', nome: 'Teste Hidráulico',        resultado: 'Aprovado',  data: '2026-04-10' },
    { id: 't2', aeronaveId: 'a1', nome: 'Teste de Pressurização',  resultado: 'Pendente',  data: '2026-05-07' },
    { id: 't3', aeronaveId: 'a1', nome: 'Teste Elétrico Geral',    resultado: 'Reprovado', data: '2026-04-22' },
    { id: 't4', aeronaveId: 'a2', nome: 'Teste de Voo Estático',   resultado: 'Aprovado',  data: '2026-03-18' },
    { id: 't5', aeronaveId: 'a3', nome: 'Inspeção de Componentes', resultado: 'Pendente',  data: '2026-05-07' },
  ],
};

function updateDados(state, action) {
  switch (action.type) {
    case 'SET_NOTIFICACAO':
      return { ...state, notificacao: action.payload };
    case 'CLEAR_NOTIFICACAO':
      return { ...state, notificacao: null };
    case 'LOGIN':
      return { ...state, usuarioLogado: action.payload };
    case 'LOGOUT':
      return { ...state, usuarioLogado: null };

    // Funcionários
    case 'ADD_FUNCIONARIO':
      return { ...state, funcionarios: [...state.funcionarios, action.payload] };
    case 'UPDATE_FUNCIONARIO':
      return { ...state, funcionarios: state.funcionarios.map(f => f.id === action.payload.id ? action.payload : f) };
    case 'TOGGLE_FUNCIONARIO':
      console.log(state);

      return { ...state, funcionarios: state.funcionarios.map(f => f.id === action.payload ? { ...f, ativo: !f.ativo } : f) };

    // Aeronaves
    case 'ADD_AERONAVE':
      return { ...state, aeronaves: [...state.aeronaves, action.payload] };
    case 'UPDATE_AERONAVE':
      return { ...state, aeronaves: state.aeronaves.map(a => a.id === action.payload.id ? action.payload : a) };
    case 'DELETE_AERONAVE':
      return { ...state, aeronaves: state.aeronaves.filter(a => a.id !== action.payload) };

    // Peças
    case 'ADD_PECA':
      return { ...state, pecas: [...state.pecas, action.payload] };
    case 'UPDATE_PECA':
      return { ...state, pecas: state.pecas.map(p => p.id === action.payload.id ? action.payload : p) };
    case 'DELETE_PECA':
      return { ...state, pecas: state.pecas.filter(p => p.id !== action.payload) };

    // Etapas
    case 'ADD_ETAPA':
      return { ...state, etapas: [...state.etapas, action.payload] };
    case 'UPDATE_ETAPA':
      return { ...state, etapas: state.etapas.map(e => e.id === action.payload.id ? action.payload : e) };
    case 'DELETE_ETAPA':
      return { ...state, etapas: state.etapas.filter(e => e.id !== action.payload) };

    // Testes
    case 'ADD_TESTE':
      return { ...state, testes: [...state.testes, action.payload] };
    case 'UPDATE_TESTE':
      return { ...state, testes: state.testes.map(t => t.id === action.payload.id ? action.payload : t) };

    default:
      return state;
  }
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, setState] = useReducer(updateDados, estadoInicial);

  const notificar = useCallback((tipo, mensagem) => {
    setState({ type: 'SET_NOTIFICACAO', payload: { tipo, mensagem } });
    setTimeout(() => setState({ type: 'CLEAR_NOTIFICACAO' }), 3500);
  }, []);

  const vm = {
    state,

    fazerLogin(usuario, senha) {
      if (state.funcionarios.length === 0) return 'setup';
      const func = autenticar(state.funcionarios, usuario, senha);
      if (func) {
        setState({ type: 'LOGIN', payload: func });
        return 'ok';
      }
      notificar('erro', 'Usuário ou senha inválidos.');
      return 'erro';
    },
    fazerLogout() {
      setState({ type: 'LOGOUT' });
    },
    podeAcessar: (modulo) => podeAcessarModulo(state.usuarioLogado, modulo),
    podeEscrever: () => podeEscrever(state.usuarioLogado),

    // Setup inicial
    criarAdmin(dados) {
      try {
        const admin = criarFuncionario({ ...dados, permissao: Permissao.ADMIN });
        setState({ type: 'ADD_FUNCIONARIO', payload: admin });
        notificar('sucesso', 'Administrador criado! Faça login.');
        return true;
      } catch (e) { notificar('erro', e.message); return false; }
    },

    // Funcionários
    adicionarFuncionario(dados) {
      try {
        const f = criarFuncionario(dados);
        setState({ type: 'ADD_FUNCIONARIO', payload: f });
        notificar('sucesso', 'Funcionário cadastrado.');
        return true;
      } catch (e) { notificar('erro', e.message); return false; }
    },
    atualizarFuncionario(f) {
      setState({ type: 'UPDATE_FUNCIONARIO', payload: f });
      notificar('sucesso', 'Funcionário atualizado.');
    },
    toggleFuncionario(id) {
      setState({ type: 'TOGGLE_FUNCIONARIO', payload: id });
    },

    // Aeronaves
    adicionarAeronave(dados) {
      try {
        const a = criarAeronave(dados);
        setState({ type: 'ADD_AERONAVE', payload: a });
        notificar('sucesso', 'Aeronave cadastrada.');
        return true;
      } catch (e) { notificar('erro', e.message); return false; }
    },
    atualizarAeronave(a) {
      setState({ type: 'UPDATE_AERONAVE', payload: a });
      notificar('sucesso', 'Aeronave atualizada.');
    },
    excluirAeronave(id) {
      setState({ type: 'DELETE_AERONAVE', payload: id });
      notificar('sucesso', 'Aeronave excluída.');
    },

    // Peças
    adicionarPeca(dados) {
      try {
        const p = criarPeca(dados);
        setState({ type: 'ADD_PECA', payload: p });
        notificar('sucesso', 'Peça cadastrada.');
        return true;
      } catch (e) { notificar('erro', e.message); return false; }
    },
    atualizarPeca(p) {
      setState({ type: 'UPDATE_PECA', payload: p });
      notificar('sucesso', 'Peça atualizada.');
    },
    excluirPeca(id) {
      setState({ type: 'DELETE_PECA', payload: id });
    },

    // Etapas
    adicionarEtapa(dados) {
      try {
        const e = criarEtapa(dados);
        setState({ type: 'ADD_ETAPA', payload: e });
        notificar('sucesso', 'Etapa adicionada.');
        return true;
      } catch (e) { notificar('erro', e.message); return false; }
    },
    atualizarEtapa(e) {
      setState({ type: 'UPDATE_ETAPA', payload: e });
    },
    moverEtapa(id, novoStatus) {
      const etapa = state.etapas.find(e => e.id === id);
      if (etapa) setState({ type: 'UPDATE_ETAPA', payload: { ...etapa, status: novoStatus } });
    },
    excluirEtapa(id) {
      setState({ type: 'DELETE_ETAPA', payload: id });
    },

    // Testes
    adicionarTeste(dados) {
      try {
        const t = criarTeste(dados);
        setState({ type: 'ADD_TESTE', payload: t });
        notificar('sucesso', 'Teste cadastrado.');
        return true;
      } catch (e) { notificar('erro', e.message); return false; }
    },
    atualizarTeste(t) {
      setState({ type: 'UPDATE_TESTE', payload: t });
      notificar('sucesso', 'Resultado registrado.');
    },

    // Dados calculados (ViewModel processa para View)
    getProgresso: (aeronaveId) => calcularProgresso(state.etapas, aeronaveId),
    getEtapasDaAeronave: (aeronaveId) => state.etapas.filter(e => e.aeronaveId === aeronaveId),
    getPecasDaAeronave: (aeronaveId) => state.pecas.filter(p => p.aeronaveId === aeronaveId),
    getTestesDaAeronave: (aeronaveId) => state.testes.filter(t => t.aeronaveId === aeronaveId),

    // Dashboard
    getMetricas() {
      return {
        totalAeronaves: state.aeronaves.length,
        pecasPendentes: state.pecas.filter(p => p.status === 'Pendente').length,
        etapasAndamento: state.etapas.filter(e => e.status === StatusEtapa.EM_ANDAMENTO).length,
        testesReprovados: state.testes.filter(t => t.resultado === 'Reprovado').length,
        totalFuncionarios: state.funcionarios.filter(f => f.ativo).length,
      };
    },
  };

  return <AppContext.Provider value={vm}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}
