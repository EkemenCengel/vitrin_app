const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const productRoutes = require('./routes/products');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB bağlantısı
mongoose.connect('mongodb://localhost:27017/urun_vitrin')
    .then(() => console.log('✅ MongoDB bağlantısı başarılı (urun_vitrin)'))
    .catch((err) => console.error('❌ MongoDB bağlantı hatası:', err));

// Routes
app.use('/api/products', productRoutes);

// Ana sayfa
app.get('/', (req, res) => {
    res.json({
        message: 'Ürün Vitrin API',
        endpoints: {
            products: '/api/products'
        }
    });
});

// Sunucuyu başlat
app.listen(PORT, () => {
    console.log(`🚀 Sunucu http://localhost:${PORT} adresinde çalışıyor`);
});
