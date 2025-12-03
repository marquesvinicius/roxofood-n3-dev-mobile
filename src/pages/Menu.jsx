import { NavLink, Outlet } from 'react-router-dom';

export default function Menu() {
  const tabClass = ({ isActive }) =>
    `flex-1 text-center py-3 font-medium border-b-2 transition-colors ${
      isActive
        ? 'border-primary text-primary bg-secondary/20'
        : 'border-transparent text-gray-500 hover:text-primary hover:bg-gray-50'
    }`;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h2 className="text-3xl font-bold text-primary mb-8 text-center">Nosso Cardápio</h2>

      {/* Navegação de Categorias (Nested Routes Nav) */}
      <div className="flex rounded-t-xl overflow-hidden bg-white shadow-sm mb-8">
        <NavLink to="/cardapio/lanches" className={tabClass}>
          Lanches
        </NavLink>
        <NavLink to="/cardapio/bebidas" className={tabClass}>
          Bebidas
        </NavLink>
        <NavLink to="/cardapio/sobremesas" className={tabClass}>
          Sobremesas
        </NavLink>
      </div>

      {/* Aqui as rotas filhas serão renderizadas */}
      <div className="min-h-[400px]">
        <Outlet />
      </div>
    </div>
  );
}

