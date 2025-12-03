import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

export default function Login() {
  const [name, setName] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Para onde ir depois de logar? (Padrão: cardápio ou de onde veio)
  const from = location.state?.from?.pathname || '/cardapio';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    
    login({ name });
    navigate(from, { replace: true });
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-md border border-secondary">
        <h2 className="text-2xl font-bold text-primary mb-2">Bem-vindo de volta</h2>
        <p className="text-gray-500 mb-6">Digite seu nome para continuar</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Seu Nome</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-3 rounded-lg border border-gray-200 focus:border-primary focus:ring-2 focus:ring-secondary outline-none transition-all"
              placeholder="Ex: João Silva"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-primary text-white py-3 rounded-lg font-bold hover:bg-primary-dark transition-colors"
          >
            Entrar
          </button>
        </form>
      </div>
    </div>
  );
}

