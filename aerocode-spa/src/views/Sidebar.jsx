// VIEW - Sidebar de navegação
import { useApp } from '../viewmodels/AppViewModel';

const modulos = [
  { key: 'dashboard', label: 'Dashboard' },
  { key: 'aeronaves', label: 'Aeronaves' },
  { key: 'relatorios', label: 'Relatórios' },
  { key: 'funcionarios', label: 'Funcionários' },
];

const modulosAeronaves = [
  { key: 'pecas', label: 'Peças' },
  { key: 'etapas', label: 'Etapas' },
  { key: 'testes', label: 'Testes' },
]

export default function Sidebar({ paginaAtual, setPagina }) {
  const vm = useApp();
  const usuario = vm.state.usuarioLogado;

  return (
    <div className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark vh-100" style={{ width: '250px' }}>
      <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none" onClick={e => e.preventDefault()}>
        <span className="fs-4 fw-bold">AeroCode</span>
      </a>
      <hr />
      <ul className="nav nav-pills flex-column mb-auto gap-1">
        {modulos.map(m => {
          if (m.key === 'aeronaves') {
            const isAeronavesActive = paginaAtual === m.key || modulosAeronaves.some(a => a.key === paginaAtual);
            return (
              <li className="nav-item dropdown" key={m.key}>
                <button
                  className={`nav-link dropdown-toggle text-start w-100 ${isAeronavesActive ? 'active' : 'text-white'}`}
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {m.label}
                </button>
                <ul className="dropdown-menu dropdown-menu-dark shadow w-100">
                  <li>
                    <a className={`dropdown-item ${paginaAtual === m.key ? 'active' : ''}`} href="#" onClick={(e) => { e.preventDefault(); setPagina(m.key); }}>
                      Visão Geral
                    </a>
                  </li>
                  <li><hr className="dropdown-divider" /></li>
                  {modulosAeronaves.map(a => {
                    return (
                      <li key={a.key}>
                        <a
                          className={`dropdown-item ${paginaAtual === a.key ? 'active' : ''}`}
                          href="#"
                          onClick={(e) => { e.preventDefault(); setPagina(a.key); }}
                        >
                          {a.label}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              </li>
            );
          }
          if (m.key === 'funcionarios' && !vm.podeAcessar('funcionarios')) return null;
          return (
            <li className="nav-item" key={m.key}>
              <button
                className={`nav-link text-start w-100 ${paginaAtual === m.key ? 'active' : 'text-white'}`}
                onClick={() => setPagina(m.key)}
              >
                {m.label}
              </button>
            </li>
          );
        })}
      </ul>
      <hr />
      <div>
        <div className="mb-2 lh-sm">
          <strong>{usuario?.nome}</strong><br />
          <small className="text-light opacity-75">{usuario?.permissao}</small>
        </div>
        <button className="btn btn-danger w-100" onClick={() => vm.fazerLogout()}>Sair</button>
      </div>
    </div>
  );
}
