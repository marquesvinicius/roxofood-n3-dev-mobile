import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, total } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-4">
        <div className="bg-secondary/50 p-6 rounded-full mb-4">
          <Trash2 size={48} className="text-primary" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Seu carrinho está vazio</h2>
        <p className="text-gray-500 mb-6">Que tal experimentar nossos lanches deliciosos?</p>
        <Link to="/cardapio/lanches" className="bg-primary text-white px-6 py-3 rounded-full font-bold hover:bg-primary-dark transition-colors">
          Ver Cardápio
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <h2 className="text-3xl font-bold text-primary mb-8">Seu Pedido</h2>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Lista de Itens */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex gap-4 items-center">
              <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg hidden sm:block" />
              
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{item.name}</h3>
                <p className="text-primary font-bold">R$ {item.price.toFixed(2).replace('.', ',')}</p>
              </div>

              <div className="flex items-center gap-3 bg-gray-50 rounded-lg p-1">
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="p-1 hover:bg-white rounded-md transition-colors"
                >
                  <Minus size={16} className="text-gray-600" />
                </button>
                <span className="text-sm font-bold w-4 text-center">{item.quantity}</span>
                <button 
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="p-1 hover:bg-white rounded-md transition-colors"
                >
                  <Plus size={16} className="text-gray-600" />
                </button>
              </div>

              <button 
                onClick={() => removeFromCart(item.id)}
                className="text-red-400 hover:text-red-600 p-2"
                title="Remover"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>

        {/* Resumo */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl shadow-lg border border-secondary sticky top-24">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Resumo</h3>
            
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>R$ {total.toFixed(2).replace('.', ',')}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Entrega</span>
                <span className="text-green-600 font-medium">Grátis</span>
              </div>
              <div className="h-px bg-gray-100 my-2"></div>
              <div className="flex justify-between text-xl font-bold text-primary">
                <span>Total</span>
                <span>R$ {total.toFixed(2).replace('.', ',')}</span>
              </div>
            </div>

            <Link 
              to="/checkout" 
              className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary-dark transition-colors flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Finalizar Pedido <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

