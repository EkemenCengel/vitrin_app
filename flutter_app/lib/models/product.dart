class Product {
  final String id;
  final String name;
  final double price;
  final String category;
  final double rating;
  final String imageUrl;
  final bool inStock;
  final double? oldPrice;

  Product({
    required this.id,
    required this.name,
    required this.price,
    required this.category,
    required this.rating,
    required this.imageUrl,
    required this.inStock,
    this.oldPrice,
  });

  factory Product.fromJson(Map<String, dynamic> json) {
    return Product(
      id: json['_id'] ?? '',
      name: json['name'] ?? '',
      price: (json['price'] ?? 0).toDouble(),
      category: json['category'] ?? '',
      rating: (json['rating'] ?? 0).toDouble(),
      imageUrl: json['imageUrl'] ?? '',
      inStock: json['inStock'] ?? true,
      oldPrice: json['oldPrice'] != null ? (json['oldPrice']).toDouble() : null,
    );
  }
}
