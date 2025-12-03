import { menuData } from '../data/menuData';
import ProductCard from '../components/ProductCard';

export default function MenuCategory({ type }) {
  const products = menuData[type] || [];

  if (products.length === 0) {
    return <div className="text-center text-gray-500 py-10">Nenhum item encontrado nesta categoria.</div>;
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-in">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

