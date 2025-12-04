import 'package:flutter/material.dart';
import 'providers/cart_provider.dart';
import 'pages/login_page.dart';
import 'pages/home_page.dart';
import 'pages/checkout_page.dart';
import 'utils/globals.dart';

void main() {
  runApp(const CartStateContainer(child: MyApp()));
}

class MyApp extends StatelessWidget {
  const MyApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      scaffoldMessengerKey: rootScaffoldMessengerKey,
      title: 'Mobile Food',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        primaryColor: const Color(0xFF7E22CE), // purple-700
        scaffoldBackgroundColor: const Color(0xFFF9FAFB), // Gray 50
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF7E22CE),
          primary: const Color(0xFF7E22CE),
          secondary: const Color(0xFFF3E8FF), // purple-100
        ),
        useMaterial3: true,
      ),
      // DEMONSTRAÇÃO: Rotas Nomeadas
      initialRoute: '/',
      routes: {
        '/': (context) => const LoginPage(),
        '/home': (context) => const HomePage(),
        '/checkout': (context) => const CheckoutPage(),
      },
    );
  }
}
