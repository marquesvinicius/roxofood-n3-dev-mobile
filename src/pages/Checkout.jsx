import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

export default function Checkout() {
  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simula processamento
    setIsSuccess(true);
    setTimeout(() => {
      clearCart();
      navigate('/');
    }, 3000);
  };

  if (isSuccess) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4 animate-fade-in">
        <div className="bg-green-100 p-6 rounded-full mb-6">
          <CheckCircle size={64} className="text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-primary mb-2">Pedido Confirmado!</h2>
        <p className="text-gray-600 text-lg">Obrigado, {user?.name}. Seu pedido está sendo preparado.</p>
        <p className="text-sm text-gray-400 mt-4">Redirecionando para o início...</p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h2 className="text-2xl font-bold text-primary mb-6">Finalizar Pedido</h2>
      
      <div className="bg-white rounded-xl shadow-lg border border-secondary overflow-hidden">
        <div className="p-6 bg-primary/5 border-b border-secondary">
          <p className="text-gray-600">Logado como: <span className="font-bold text-primary">{user?.name}</span></p>
          <p className="text-gray-600 mt-1">Total a pagar: <span className="font-bold text-primary text-xl">R$ {total.toFixed(2).replace('.', ',')}</span></p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div>
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="bg-secondary text-primary w-6 h-6 rounded-full flex items-center justify-center text-sm">1</span>
              Endereço de Entrega
            </h3>
            <div className="grid gap-4">
              <input type="text" placeholder="Rua / Avenida" required className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-primary outline-none" />
              <div className="grid grid-cols-3 gap-4">
                <input type="text" placeholder="Número" required className="w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-primary outline-none" />
                <input type="text" placeholder="Bairro" required className="col-span-2 w-full p-3 bg-gray-50 rounded-lg border border-gray-200 focus:border-primary outline-none" />
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="bg-secondary text-primary w-6 h-6 rounded-full flex items-center justify-center text-sm">2</span>
              Pagamento
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <label className="border border-gray-200 p-4 rounded-lg cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors flex items-center gap-2">
                <input type="radio" name="payment" required className="accent-primary" />
                <span>PIX</span>
              </label>
              <label className="border border-gray-200 p-4 rounded-lg cursor-pointer hover:border-primary hover:bg-primary/5 transition-colors flex items-center gap-2">
                <input type="radio" name="payment" required className="accent-primary" />
                <span>Cartão</span>
              </label>
            </div>
          </div>

          <button 
            type="submit" 
            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-primary-dark transition-colors shadow-lg mt-4"
          >
            Confirmar Pedido
          </button>
        </form>
      </div>
    </div>
  );
}

