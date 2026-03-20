import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom'; // ← Add import
import Header from './components/Header';
import { products } from './data/products';
import HomePage from './components/HomePage'; // ← New
import CategoryPage from './components/CategoryPage'; // ← New
import CartPage from './components/CartPage'; // ← New
import CartSidebar from './components/CartSidebar';
import './styles/App.css';

function App() {
 
  const [searchTerm, setSearchTerm] = useState('');
  

  return (
    <BrowserRouter>
      <div className="app">
        <Header 
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={
              <HomePage 
                products={products}
                searchTerm={searchTerm}
              />
            } />
            
            <Route path="/category/:category" element={
              <CategoryPage products={products} />
            } />
            
            <Route path="/cart" element={<CartPage />} />
          </Routes>
        </main>
        
        <CartSidebar />
      </div>
    </BrowserRouter>
  )
}

export default App;