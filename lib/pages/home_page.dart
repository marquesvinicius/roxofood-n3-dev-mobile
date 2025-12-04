import 'package:flutter/material.dart';
import '../providers/cart_provider.dart';
import 'menu_tab.dart';
import 'cart_tab.dart';

class HomePage extends StatefulWidget {
  const HomePage({super.key});

  @override
  State<HomePage> createState() => _HomePageState();
}

class _HomePageState extends State<HomePage> {
  int _currentIndex = 0;

  final List<Widget> _tabs = [
    const MenuTab(),
    const CartTab(),
  ];

  @override
  Widget build(BuildContext context) {
    final cartProvider = CartProvider.of(context);
    final cartCount = cartProvider?.cart.fold(0, (sum, item) => sum + item.quantity) ?? 0;

    return Scaffold(
      appBar: AppBar(
        title: Text(_currentIndex == 0 ? 'Cardápio' : 'Carrinho'),
        backgroundColor: const Color(0xFF7E22CE),
        foregroundColor: Colors.white,
        actions: [
          if (_currentIndex == 0)
            IconButton(
              icon: Badge(
                label: Text(cartCount.toString()),
                isLabelVisible: cartCount > 0,
                child: const Icon(Icons.shopping_cart),
              ),
              onPressed: () {
                setState(() {
                  _currentIndex = 1;
                });
              },
            )
        ],
      ),
      body: _tabs[_currentIndex],
      // DEMONSTRAÇÃO: BottomNavigationBar
      bottomNavigationBar: BottomNavigationBar(
        currentIndex: _currentIndex,
        onTap: (index) => setState(() => _currentIndex = index),
        selectedItemColor: const Color(0xFF7E22CE),
        items: const [
          BottomNavigationBarItem(icon: Icon(Icons.restaurant), label: 'Menu'),
          BottomNavigationBarItem(icon: Icon(Icons.shopping_cart), label: 'Carrinho'),
        ],
      ),
    );
  }
}

