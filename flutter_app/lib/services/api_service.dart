import 'dart:convert';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:http/http.dart' as http;
import '../models/product.dart';

class ProductResponse {
  final List<Product> products;
  final int total;
  final int page;
  final int totalPages;

  ProductResponse({
    required this.products,
    required this.total,
    required this.page,
    required this.totalPages,
  });
}

class ApiService {
  // Web: localhost | Android Emülatör: 10.0.2.2 | Fiziksel: IP:3000
  static String get baseUrl {
    if (kIsWeb) {
      return 'http://localhost:3000/api';
    }
    return 'http://10.0.2.2:3000/api';
  }

  // Ürünleri sayfalı getir
  static Future<ProductResponse> getProducts({
    String? category,
    int page = 1,
    int limit = 4,
  }) async {
    try {
      final params = <String, String>{
        'page': page.toString(),
        'limit': limit.toString(),
      };
      if (category != null && category.isNotEmpty) {
        params['category'] = category;
      }

      final uri = Uri.parse('$baseUrl/products').replace(queryParameters: params);

      final response = await http.get(
        uri,
        headers: {'Content-Type': 'application/json'},
      ).timeout(const Duration(seconds: 10));

      if (response.statusCode == 200) {
        final data = json.decode(response.body);
        final List<dynamic> productList = data['products'];
        return ProductResponse(
          products: productList.map((json) => Product.fromJson(json)).toList(),
          total: data['total'] ?? 0,
          page: data['page'] ?? 1,
          totalPages: data['totalPages'] ?? 1,
        );
      } else {
        throw Exception('Ürünler yüklenemedi: ${response.statusCode}');
      }
    } catch (e) {
      throw Exception('API bağlantı hatası: $e');
    }
  }
}
