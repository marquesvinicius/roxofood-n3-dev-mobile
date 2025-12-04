import 'package:flutter/material.dart';
import '../data/menu_data.dart';
import '../providers/cart_provider.dart';

class MenuTab extends StatelessWidget {
  const MenuTab({super.key});

  @override
  Widget build(BuildContext context) {
    final cartProvider = CartProvider.of(context);

    // DEMONSTRAÇÃO: GridView
    return GridView.builder(
      padding: const EdgeInsets.all(16),
      gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
        crossAxisCount: 2, // 2 colunas
        childAspectRatio: 0.75, // Proporção altura/largura
        crossAxisSpacing: 16,
        mainAxisSpacing: 16,
      ),
      itemCount: menuData.length,
      itemBuilder: (context, index) {
        final product = menuData[index];
        return Card(
          clipBehavior: Clip.antiAlias,
          elevation: 2,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Imagem
              Expanded(
                child: Image.network(
                  product.image,
                  fit: BoxFit.cover,
                  width: double.infinity,
                  errorBuilder: (c, o, s) => Container(color: Colors.grey[200], child: const Icon(Icons.fastfood)),
                ),
              ),
              // Info
              Padding(
                padding: const EdgeInsets.all(8.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      product.name,
                      style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                    ),
                    const SizedBox(height: 4),
                    Text(
                      'R\$ ${product.price.toStringAsFixed(2)}',
                      style: const TextStyle(color: Color(0xFF7E22CE), fontWeight: FontWeight.bold),
                    ),
                  ],
                ),
              ),
              // Botão Adicionar
              SizedBox(
                width: double.infinity,
                child: TextButton(
                  onPressed: () => cartProvider?.addToCart(product),
                  style: TextButton.styleFrom(
                    foregroundColor: const Color(0xFF7E22CE),
                  ),
                  child: const Text('ADICIONAR'),
                ),
              )
            ],
          ),
        );
      },
    );
  }
}

