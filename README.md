# 🛍️ Ürün Vitrin - Full-Stack E-Ticaret Uygulaması

Bu proje, modern web ve mobil teknolojilerinin birlikte kullanıldığı, 3 katmanlı mimariye (Backend, Web Admin, Mobil İstemci) sahip bir full-stack e-ticaret vitrin uygulamasıdır.

## 🚀 Teknolojiler ve Mimari

Sistem üç ana bileşenden oluşmaktadır:

1.  **Backend (REST API)** - `Node.js`, `Express.js`, `MongoDB`
2.  **Web Admin Paneli** - `React.js` (Vite, Axios, Tailwind/Custom CSS)
3.  **Mobil Uygulama** - `Flutter` (Dart, HTTP, Provider/State Management)

---

## 📂 Proje Yapısı

```bash
urun_vitrin/
├── backend/          # Express.js REST API & MongoDB Modelleri
├── admin-panel/      # React.js SPA (Ürün Yönetimi ve Dashboard)
└── flutter_app/      # Flutter Mobil Uygulaması (Son Kullanıcı Vitrini)
```

---

## ⚙️ Kurulum ve Çalıştırma Eğitimleri

Projeyi lokalinizde çalıştırmak için aşağıdaki adımları sırasıyla uygulayın.

### 1. Backend API (Node.js & MongoDB)

Backend servisi, veritabanı bağlantısı ve REST endpoint'lerini sağlar.

1. `backend` klasörüne gidin:
   ```bash
   cd backend
   ```
2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
3. MongoDB'nin bilgisayarınızda kurulu ve çalışıyor olduğundan emin olun (`localhost:27017`).
4. Örnek başlangıç verilerini (seed data) veritabanına ekleyin (İlk kurulumda 1 kez):
   ```bash
   node seed.js
   ```
5. Sunucuyu başlatın:
   ```bash
   npm start
   ```
   *Not:* API `http://localhost:3000` adresinde çalışacaktır.

### 2. React Admin Panel (Web)

Admin paneli üzerinden yeni ürün eklenebilir, mevcut ürünler güncellenebilir veya silinebilir. Dashboard üzerinden istatistikler takip edilebilir.

1. Yeni bir terminal açın ve `admin-panel` klasörüne gidin:
   ```bash
   cd admin-panel
   ```
2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
   *Not:* Admin paneline `http://localhost:5173` adresinden ulaşabilirsiniz.

### 3. Flutter Mobil Uygulaması

Son kullanıcıların ürünlere eriştiği, filtreleme yapabildiği ve sonsuz kaydırma (infinite scroll) destekli modern mobil arayüz.

1. Yeni bir terminal açın ve `flutter_app` klasörüne gidin:
   ```bash
   cd flutter_app
   ```
2. Gerekli paketleri indirin:
   ```bash
   flutter pub get
   ```
3. Uygulamayı bağlı bir Android Emülatöründe (veya Chrome'da) çalıştırın:
   ```bash
   flutter run
   ```

---

## ✨ Öne Çıkan Özellikler

*   **MongoDB & Mongoose:** Esnek ürün şeması (`name`, `price`, `category`, `rating`, `inStock`, `oldPrice`).
*   **Pagination & Infinite Scroll:** Backend tarafında `page` ve `limit` parametreleriyle sayfalama desteği. Flutter uygulamasında "Aşağı kaydırdıkça yükle" (Infinite Scroll) mekanizması.
*   **Tam CRUD İşlemleri:** React admin panelinden ürün ekleme, silme ve güncelleme işlemleri.
*   **Responsive Tasarım:** Flutter uygulamasında ekran genişliğine göre grid sütun sayısını otomatik ayarlayan (LayoutBuilder) responsive mimari.
*   **Dashboard:** React tarafında anlık stok analizi, kategori dağılımı ve ortalama puan takibi.
*   **Gelişmiş UX:** Pull-to-refresh (yukarıdan çekerek yenileme), Grid/List görünüm değiştirme, şık hata ve yükleme durum yönetimleri.

---

## 🤝 Katkıda Bulunma

Bu proje eğitim ve pratik amacıyla geliştirilmiştir. Pull request'ler ve yeni feature tavsiyeleri (ör. Sepet sistemi, Kullanıcı yetkilendirmesi) bekliyoruz!
