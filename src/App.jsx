import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Menu from './pages/Menu';
import MenuCategory from './pages/MenuCategory';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import Login from './pages/Login';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 pb-20">
      <Navbar />
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        
        {/* Rota Aninhada: Cardápio */}
        <Route path="/cardapio" element={<Menu />}>
          {/* Redireciona /cardapio para /cardapio/lanches por padrão */}
          <Route index element={<Navigate to="lanches" replace />} />
          <Route path="lanches" element={<MenuCategory type="lanches" />} />
          <Route path="bebidas" element={<MenuCategory type="bebidas" />} />
          <Route path="sobremesas" element={<MenuCategory type="sobremesas" />} />
        </Route>

        <Route path="/carrinho" element={<Cart />} />
        
        {/* Rota Protegida */}
        <Route 
          path="/checkout" 
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          } 
        />
      </Routes>
      
      <footer className="bg-white border-t py-8 mt-12 text-center text-gray-500 text-sm">
        <p>&copy; 2024 RoxoFood. Atividade Avaliativa N3.</p>
      </footer>
    </div>
  );
}

export default App;
