import 'package:flutter_test/flutter_test.dart';
import 'package:urun_vitrin_app/main.dart';

void main() {
  testWidgets('App starts correctly', (WidgetTester tester) async {
    await tester.pumpWidget(const UrunVitrinApp());
    expect(find.text('Ürün Vitrin'), findsOneWidget);
  });
}
