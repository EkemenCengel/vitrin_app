import 'package:flutter/material.dart';
import 'screens/product_list_screen.dart';

void main() {
  runApp(const UrunVitrinApp());
}

class UrunVitrinApp extends StatelessWidget {
  const UrunVitrinApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Ürün Vitrin',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF3b82f6),
          brightness: Brightness.dark,
        ),
        fontFamily: 'Roboto',
      ),
      home: const ProductListScreen(),
    );
  }
}
