import { NavLink, Link } from 'react-router-dom';
import { ShoppingBag, Menu, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { cart } = useCart();
  const { user, logout } = useAuth();

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  const linkClass = ({ isActive }) => 
    `flex items-center gap-2 px-4 py-2 rounded-full transition-all ${
      isActive ? 'bg-white text-primary font-bold' : 'text-white hover:bg-primary-dark'
    }`;

  return (
    <nav className="bg-primary text-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <span className="bg-white text-primary w-8 h-8 flex items-center justify-center rounded-lg">R</span>
          RoxoFood
        </Link>

        {/* Links Desktop */}
        <div className="hidden md:flex items-center gap-4">
          <NavLink to="/" className={linkClass}>
            Início
          </NavLink>
          <NavLink to="/cardapio" className={linkClass}>
            <Menu size={18} /> Cardápio
          </NavLink>
        </div>

        {/* Ações Direita */}
        <div className="flex items-center gap-4">
          
          {/* Login/User Display */}
          {user ? (
            <div className="flex items-center gap-3">
              <span className="text-sm hidden sm:inline">Olá, {user.name}</span>
              <button onClick={logout} className="text-xs border border-white/30 px-2 py-1 rounded hover:bg-white/10">
                Sair
              </button>
            </div>
          ) : (
            <Link to="/login" className="flex items-center gap-1 text-sm hover:underline">
              <User size={18} /> <span className="hidden sm:inline">Entrar</span>
            </Link>
          )}

          {/* Cart Icon */}
          <Link to="/carrinho" className="relative p-2 hover:bg-primary-dark rounded-full transition-colors">
            <ShoppingBag size={24} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-secondary text-primary text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-primary">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}

