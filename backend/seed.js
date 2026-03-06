const mongoose = require('mongoose');
const Product = require('./models/Product');

mongoose.connect('mongodb://localhost:27017/urun_vitrin')
    .then(() => console.log('MongoDB bağlantısı başarılı'))
    .catch((err) => console.error('MongoDB bağlantı hatası:', err));

const products = [
    {
        name: 'Kablosuz Kulaklık',
        price: 499,
        category: 'Elektronik',
        rating: 4.2,
        imageUrl: 'https://picsum.photos/seed/kulaklik/400/400',
        inStock: true,
        oldPrice: 699
    },
    {
        name: 'Akıllı Saat',
        price: 1299,
        category: 'Elektronik',
        rating: 4.5,
        imageUrl: 'https://picsum.photos/seed/saat/400/400',
        inStock: true,
        oldPrice: 1599
    },
    {
        name: 'Bluetooth Hoparlör',
        price: 349,
        category: 'Elektronik',
        rating: 3.8,
        imageUrl: 'https://picsum.photos/seed/hoparlor/400/400',
        inStock: true,
        oldPrice: null
    },
    {
        name: 'Spor Ayakkabı',
        price: 899,
        category: 'Spor',
        rating: 4.6,
        imageUrl: 'https://picsum.photos/seed/ayakkabi/400/400',
        inStock: true,
        oldPrice: 1199
    },
    {
        name: 'Yoga Matı',
        price: 199,
        category: 'Spor',
        rating: 4.0,
        imageUrl: 'https://picsum.photos/seed/yoga/400/400',
        inStock: true,
        oldPrice: null
    },
    {
        name: 'Kış Montu',
        price: 1499,
        category: 'Giyim',
        rating: 4.3,
        imageUrl: 'https://picsum.photos/seed/mont/400/400',
        inStock: false,
        oldPrice: 1999
    },
    {
        name: 'Çanta',
        price: 399,
        category: 'Giyim',
        rating: 3.9,
        imageUrl: 'https://picsum.photos/seed/canta/400/400',
        inStock: true,
        oldPrice: null
    },
    {
        name: 'Roman Kitap Seti',
        price: 159,
        category: 'Kitap',
        rating: 4.7,
        imageUrl: 'https://picsum.photos/seed/kitap/400/400',
        inStock: true,
        oldPrice: 249
    },
    {
        name: 'LED Masa Lambası',
        price: 279,
        category: 'Ev & Yaşam',
        rating: 4.1,
        imageUrl: 'https://picsum.photos/seed/lamba/400/400',
        inStock: true,
        oldPrice: null
    },
    {
        name: 'Lego Set',
        price: 599,
        category: 'Oyuncak',
        rating: 4.8,
        imageUrl: 'https://picsum.photos/seed/lego/400/400',
        inStock: true,
        oldPrice: 749
    }
];

async function seedDatabase() {
    try {
        await Product.deleteMany({});
        console.log('Mevcut ürünler silindi');

        const insertedProducts = await Product.insertMany(products);
        console.log(`${insertedProducts.length} ürün başarıyla eklendi`);

        mongoose.connection.close();
        console.log('Veritabanı bağlantısı kapatıldı');
    } catch (error) {
        console.error('Seed hatası:', error);
        mongoose.connection.close();
    }
}

seedDatabase();
