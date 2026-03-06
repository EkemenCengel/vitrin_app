import { useState, useEffect } from 'react';
import { getProducts } from '../services/api';

function Dashboard() {
    const [stats, setStats] = useState({
        totalProducts: 0,
        inStock: 0,
        outOfStock: 0,
        categories: {},
        avgRating: 0,
        totalValue: 0
    });

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await getProducts();
            const products = res.data;
            const categories = {};
            let totalRating = 0;
            let totalValue = 0;
            let inStock = 0;

            products.forEach(p => {
                categories[p.category] = (categories[p.category] || 0) + 1;
                totalRating += p.rating || 0;
                totalValue += p.price || 0;
                if (p.inStock) inStock++;
            });

            setStats({
                totalProducts: products.length,
                inStock,
                outOfStock: products.length - inStock,
                categories,
                avgRating: products.length > 0 ? (totalRating / products.length).toFixed(1) : 0,
                totalValue
            });
        } catch (error) {
            console.error('İstatistikler yüklenemedi:', error);
        }
    };

    return (
        <div className="dashboard">
            <h2>📊 Dashboard</h2>

            <div className="stats-grid">
                <div className="stat-card total">
                    <div className="stat-icon">📦</div>
                    <div className="stat-info">
                        <span className="stat-number">{stats.totalProducts}</span>
                        <span className="stat-label">Toplam Ürün</span>
                    </div>
                </div>

                <div className="stat-card success">
                    <div className="stat-icon">✅</div>
                    <div className="stat-info">
                        <span className="stat-number">{stats.inStock}</span>
                        <span className="stat-label">Stokta</span>
                    </div>
                </div>

                <div className="stat-card danger">
                    <div className="stat-icon">❌</div>
                    <div className="stat-info">
                        <span className="stat-number">{stats.outOfStock}</span>
                        <span className="stat-label">Stok Dışı</span>
                    </div>
                </div>

                <div className="stat-card info">
                    <div className="stat-icon">⭐</div>
                    <div className="stat-info">
                        <span className="stat-number">{stats.avgRating}</span>
                        <span className="stat-label">Ort. Puan</span>
                    </div>
                </div>

                <div className="stat-card warning">
                    <div className="stat-icon">💰</div>
                    <div className="stat-info">
                        <span className="stat-number">₺{stats.totalValue.toLocaleString()}</span>
                        <span className="stat-label">Toplam Değer</span>
                    </div>
                </div>
            </div>

            <div className="category-section">
                <h3>📂 Kategoriler</h3>
                <div className="category-grid">
                    {Object.entries(stats.categories).map(([cat, count]) => (
                        <div key={cat} className="category-card">
                            <span className="category-name">{cat}</span>
                            <span className="category-count">{count} ürün</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Dashboard;
