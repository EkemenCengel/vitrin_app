const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products — Ürünleri listele (pagination destekli)
// Query parametreleri: ?category=X&search=Y&sort=price&page=1&limit=6
router.get('/', async (req, res) => {
    try {
        const { category, search, sort, page, limit } = req.query;
        let filter = {};

        // Kategori filtresi
        if (category) {
            filter.category = category;
        }

        // Arama filtresi
        if (search) {
            filter.name = { $regex: search, $options: 'i' };
        }

        // Sıralama
        let sortOption = {};
        if (sort) {
            sortOption[sort] = 1;
        }

        // Pagination
        const pageNum = parseInt(page) || 1;
        const limitNum = parseInt(limit) || 0; // 0 = tümü

        const total = await Product.countDocuments(filter);

        let query = Product.find(filter).sort(sortOption);

        if (limitNum > 0) {
            const skip = (pageNum - 1) * limitNum;
            query = query.skip(skip).limit(limitNum);
        }

        const products = await query;

        // Eğer limit varsa pagination bilgisi ile döndür
        if (limitNum > 0) {
            res.json({
                products,
                total,
                page: pageNum,
                totalPages: Math.ceil(total / limitNum)
            });
        } else {
            // Geriye uyumluluk: limit yoksa sadece dizi döndür
            res.json(products);
        }
    } catch (error) {
        res.status(500).json({ message: 'Ürünler getirilirken hata oluştu', error: error.message });
    }
});

// GET /api/products/:id — Tek ürün getir
router.get('/:id', async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Ürün bulunamadı' });
        }
        res.json(product);
    } catch (error) {
        res.status(500).json({ message: 'Ürün getirilirken hata oluştu', error: error.message });
    }
});

// POST /api/products — Yeni ürün ekle
router.post('/', async (req, res) => {
    try {
        const product = new Product(req.body);
        const savedProduct = await product.save();
        res.status(201).json(savedProduct);
    } catch (error) {
        res.status(400).json({ message: 'Ürün eklenirken hata oluştu', error: error.message });
    }
});

// PUT /api/products/:id — Ürün güncelle
router.put('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );
        if (!product) {
            return res.status(404).json({ message: 'Ürün bulunamadı' });
        }
        res.json(product);
    } catch (error) {
        res.status(400).json({ message: 'Ürün güncellenirken hata oluştu', error: error.message });
    }
});

// DELETE /api/products/:id — Ürün sil
router.delete('/:id', async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(404).json({ message: 'Ürün bulunamadı' });
        }
        res.json({ message: 'Ürün başarıyla silindi' });
    } catch (error) {
        res.status(500).json({ message: 'Ürün silinirken hata oluştu', error: error.message });
    }
});

module.exports = router;
