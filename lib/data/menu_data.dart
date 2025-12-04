import '../models/product.dart';

final List<Product> menuData = [
  // Lanches
  const Product(
    id: 1, 
    name: 'Purple Smash', 
    description: 'Duplo smash burger, queijo cheddar, maionese de repolho roxo.', 
    price: 25.90, 
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&q=80',
    category: 'Lanches'
  ),
  const Product(
    id: 2, 
    name: 'Classic Burger', 
    description: 'Hambúrguer artesanal, alface, tomate e molho especial.', 
    price: 22.00, 
    image: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&q=80',
    category: 'Lanches'
  ),
  const Product(
    id: 3, 
    name: 'Bacon Supreme', 
    description: 'Muito bacon crocante, barbecue e cebola caramelizada.', 
    price: 29.90, 
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&q=80',
    category: 'Lanches'
  ),
  // Bebidas
  const Product(
    id: 4, 
    name: 'Limonada Suíça', 
    description: 'Refrescante e cremosa.', 
    price: 8.00, 
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=500&q=80',
    category: 'Bebidas'
  ),
  const Product(
    id: 5, 
    name: 'Refrigerante Artesanal', 
    description: 'Sabor uva roxa, produção da casa.', 
    price: 10.00, 
    image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&q=80',
    category: 'Bebidas'
  ),
  // Sobremesas
  const Product(
    id: 6, 
    name: 'Cheesecake de Amora', 
    description: 'Base crocante com calda de frutas roxas.', 
    price: 18.00, 
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=500&q=80',
    category: 'Sobremesas'
  ),
  const Product(
    id: 7, 
    name: 'Brownie', 
    description: 'Chocolate intenso com nozes.', 
    price: 12.00, 
    image: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?w=500&q=80',
    category: 'Sobremesas'
  ),
];

