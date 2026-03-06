import { useState, useEffect } from 'react';
import { getProducts, deleteProduct } from '../services/api';

function ProductList({ onEdit }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        try {
            setLoading(true);
            const res = await getProducts();
            setProducts(res.data);
            setError(null);
        } catch (err) {
            setError('Ürünler yüklenemedi');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id, name) => {
        if (window.confirm(`"${name}" ürününü silmek istediğinizden emin misiniz?`)) {
            try {
                await deleteProduct(id);
                setProducts(products.filter(p => p._id !== id));
            } catch (err) {
                alert('Ürün silinirken hata oluştu');
                console.error(err);
            }
        }
    };

    if (loading) return <div className="loading">⏳ Yükleniyor...</div>;
    if (error) return <div className="error">❌ {error}</div>;

    return (
        <div className="product-list">
            <div className="list-header">
                <h2>📋 Ürün Listesi</h2>
                <span className="product-count">{products.length} ürün</span>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>Görsel</th>
                            <th>Ürün Adı</th>
                            <th>Kategori</th>
                            <th>Fiyat</th>
                            <th>Puan</th>
                            <th>Stok</th>
                            <th>İşlemler</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map(product => (
                            <tr key={product._id}>
                                <td>
                                    <img
                                        src={product.imageUrl || 'https://via.placeholder.com/50'}
                                        alt={product.name}
                                        className="product-thumb"
                                    />
                                </td>
                                <td className="product-name">{product.name}</td>
                                <td>
                                    <span className="category-badge">{product.category}</span>
                                </td>
                                <td className="price">
                                    <span className="current-price">₺{product.price}</span>
                                    {product.oldPrice && (
                                        <span className="old-price">₺{product.oldPrice}</span>
                                    )}
                                </td>
                                <td>
                                    <span className="rating">⭐ {product.rating}</span>
                                </td>
                                <td>
                                    <span className={`stock-badge ${product.inStock ? 'in-stock' : 'out-stock'}`}>
                                        {product.inStock ? 'Stokta' : 'Tükendi'}
                                    </span>
                                </td>
                                <td className="actions">
                                    <button className="btn-edit" onClick={() => onEdit(product)}>
                                        ✏️ Düzenle
                                    </button>
                                    <button className="btn-delete" onClick={() => handleDelete(product._id, product.name)}>
                                        🗑️ Sil
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default ProductList;
