import { useState, useEffect } from 'react';
import { createProduct, updateProduct } from '../services/api';

const CATEGORIES = ['Elektronik', 'Giyim', 'Ev & Yaşam', 'Spor', 'Kitap', 'Oyuncak'];

function ProductForm({ product, onSave, onCancel }) {
    const [formData, setFormData] = useState({
        name: '',
        price: '',
        category: 'Elektronik',
        rating: '',
        imageUrl: '',
        inStock: true,
        oldPrice: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (product) {
            setFormData({
                name: product.name || '',
                price: product.price || '',
                category: product.category || 'Elektronik',
                rating: product.rating || '',
                imageUrl: product.imageUrl || '',
                inStock: product.inStock !== undefined ? product.inStock : true,
                oldPrice: product.oldPrice || ''
            });
        }
    }, [product]);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const data = {
                ...formData,
                price: Number(formData.price),
                rating: formData.rating ? Number(formData.rating) : 0,
                oldPrice: formData.oldPrice ? Number(formData.oldPrice) : null
            };

            if (product) {
                await updateProduct(product._id, data);
            } else {
                await createProduct(data);
            }
            onSave();
        } catch (err) {
            setError(product ? 'Ürün güncellenirken hata oluştu' : 'Ürün eklenirken hata oluştu');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="product-form">
            <h2>{product ? '✏️ Ürün Düzenle' : '➕ Yeni Ürün Ekle'}</h2>

            {error && <div className="form-error">❌ {error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Ürün Adı *</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        placeholder="Ürün adını girin"
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="price">Fiyat (₺) *</label>
                        <input
                            type="number"
                            id="price"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            required
                            min="0"
                            placeholder="0"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="oldPrice">Eski Fiyat (₺)</label>
                        <input
                            type="number"
                            id="oldPrice"
                            name="oldPrice"
                            value={formData.oldPrice}
                            onChange={handleChange}
                            min="0"
                            placeholder="Opsiyonel"
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="category">Kategori</label>
                        <select
                            id="category"
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        >
                            {CATEGORIES.map(cat => (
                                <option key={cat} value={cat}>{cat}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label htmlFor="rating">Puan (0-5)</label>
                        <input
                            type="number"
                            id="rating"
                            name="rating"
                            value={formData.rating}
                            onChange={handleChange}
                            min="0"
                            max="5"
                            step="0.1"
                            placeholder="0"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="imageUrl">Görsel URL</label>
                    <input
                        type="url"
                        id="imageUrl"
                        name="imageUrl"
                        value={formData.imageUrl}
                        onChange={handleChange}
                        placeholder="https://..."
                    />
                </div>

                <div className="form-group checkbox-group">
                    <label>
                        <input
                            type="checkbox"
                            name="inStock"
                            checked={formData.inStock}
                            onChange={handleChange}
                        />
                        Stokta Mevcut
                    </label>
                </div>

                <div className="form-actions">
                    <button type="submit" className="btn-save" disabled={loading}>
                        {loading ? '⏳ Kaydediliyor...' : (product ? '💾 Güncelle' : '➕ Ekle')}
                    </button>
                    <button type="button" className="btn-cancel" onClick={onCancel}>
                        ❌ İptal
                    </button>
                </div>
            </form>
        </div>
    );
}

export default ProductForm;
