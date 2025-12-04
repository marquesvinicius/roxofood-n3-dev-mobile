import 'package:flutter/material.dart';
import '../models/cart_item.dart';
import '../models/product.dart';
import '../utils/globals.dart';

// InheritedWidget para passar dados para baixo na árvore
class CartProvider extends InheritedWidget {
  final List<CartItem> cart;
  final Function(Product) addToCart;
  final Function(int) removeFromCart;
  final Function(int, int) updateQuantity;
  final VoidCallback clearCart;
  final double total;

  const CartProvider({
    super.key,
    required super.child,
    required this.cart,
    required this.addToCart,
    required this.removeFromCart,
    required this.updateQuantity,
    required this.clearCart,
    required this.total,
  });

  static CartProvider? of(BuildContext context) {
    return context.dependOnInheritedWidgetOfExactType<CartProvider>();
  }

  @override
  bool updateShouldNotify(CartProvider oldWidget) {
    return true; // Notifica widgets filhos sempre que reconstruir
  }
}

// Widget Stateful que segura o estado real do carrinho
class CartStateContainer extends StatefulWidget {
  final Widget child;

  const CartStateContainer({super.key, required this.child});

  @override
  State<CartStateContainer> createState() => _CartStateContainerState();
}

class _CartStateContainerState extends State<CartStateContainer> {
  List<CartItem> cart = [];

  void addToCart(Product product) {
    setState(() {
      final existingIndex = cart.indexWhere((item) => item.product.id == product.id);
      if (existingIndex >= 0) {
        cart[existingIndex].quantity++;
      } else {
        cart.add(CartItem(product: product));
      }
    });
    
    // Feedback visual usando a chave global
    rootScaffoldMessengerKey.currentState?.hideCurrentSnackBar();
    rootScaffoldMessengerKey.currentState?.showSnackBar(
      SnackBar(
        content: Text('${product.name} adicionado!'), 
        duration: const Duration(seconds: 1),
        backgroundColor: const Color(0xFF7E22CE),
      ),
    );
  }

  void removeFromCart(int productId) {
    setState(() {
      cart.removeWhere((item) => item.product.id == productId);
    });
  }

  void updateQuantity(int productId, int quantity) {
    if (quantity < 1) {
      removeFromCart(productId);
      return;
    }
    setState(() {
      final index = cart.indexWhere((item) => item.product.id == productId);
      if (index >= 0) {
        cart[index].quantity = quantity;
      }
    });
  }

  void clearCart() {
    setState(() {
      cart.clear();
    });
  }

  double get total => cart.fold(0, (sum, item) => sum + (item.product.price * item.quantity));

  @override
  Widget build(BuildContext context) {
    return CartProvider(
      cart: cart,
      addToCart: addToCart,
      removeFromCart: removeFromCart,
      updateQuantity: updateQuantity,
      clearCart: clearCart,
      total: total,
      child: widget.child,
    );
  }
}

