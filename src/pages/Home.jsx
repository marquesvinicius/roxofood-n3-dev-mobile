import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center p-6">
      <h1 className="text-5xl font-extrabold text-primary mb-6">
        Sabor em cada <span className="text-accent">detalhe</span>.
      </h1>
      <p className="text-gray-600 text-xl max-w-2xl mb-10">
        Experimente o melhor cardápio digital da cidade. Rápido, prático e com um visual incrível.
      </p>
      
      <Link 
        to="/cardapio" 
        className="bg-primary hover:bg-primary-dark text-white text-lg px-8 py-4 rounded-full font-semibold transition-all flex items-center gap-2 shadow-xl hover:shadow-2xl transform hover:-translate-y-1"
      >
        Ver Cardápio <ArrowRight />
      </Link>
    </div>
  );
}

