import { useState } from 'react';
import Dashboard from './components/Dashboard';
import ProductList from './components/ProductList';
import ProductForm from './components/ProductForm';
import './App.css';

function App() {
    const [currentPage, setCurrentPage] = useState('dashboard');
    const [editingProduct, setEditingProduct] = useState(null);

    const handleEdit = (product) => {
        setEditingProduct(product);
        setCurrentPage('form');
    };

    const handleAddNew = () => {
        setEditingProduct(null);
        setCurrentPage('form');
    };

    const handleSave = () => {
        setEditingProduct(null);
        setCurrentPage('list');
    };

    const handleCancel = () => {
        setEditingProduct(null);
        setCurrentPage('list');
    };

    return (
        <div className="app">
            {/* Sidebar */}
            <aside className="sidebar">
                <div className="sidebar-header">
                    <h1>🛍️ Admin Panel</h1>
                    <span className="subtitle">Ürün Vitrin Yönetimi</span>
                </div>

                <nav className="sidebar-nav">
                    <button
                        className={`nav-item ${currentPage === 'dashboard' ? 'active' : ''}`}
                        onClick={() => setCurrentPage('dashboard')}
                    >
                        📊 Dashboard
                    </button>
                    <button
                        className={`nav-item ${currentPage === 'list' ? 'active' : ''}`}
                        onClick={() => setCurrentPage('list')}
                    >
                        📋 Ürün Listesi
                    </button>
                    <button
                        className={`nav-item ${currentPage === 'form' ? 'active' : ''}`}
                        onClick={handleAddNew}
                    >
                        ➕ Yeni Ürün
                    </button>
                </nav>

                <div className="sidebar-footer">
                    <span>Express API: <code>:3000</code></span>
                </div>
            </aside>

            {/* Main Content */}
            <main className="main-content">
                {currentPage === 'dashboard' && <Dashboard />}
                {currentPage === 'list' && <ProductList onEdit={handleEdit} />}
                {currentPage === 'form' && (
                    <ProductForm
                        product={editingProduct}
                        onSave={handleSave}
                        onCancel={handleCancel}
                    />
                )}
            </main>
        </div>
    );
}

export default App;
