import React, { useState, useMemo } from 'react';
import Header from './components/Header';
import Controls from './components/Controls';
import ProductsGrid from './components/ProductsGrid';

const initialProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 60000 },
  { id: 2, name: "Headphones", category: "Electronics", price: 2000 },
  { id: 3, name: "T-shirt", category: "Clothing", price: 800 },
  { id: 4, name: "Shoes", category: "Clothing", price: 2500 },
  { id: 5, name: "Coffee Mug", category: "Home", price: 300 }
];

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Derive unique categories for the filter dropdown
  const categories = useMemo(() => {
    const cats = initialProducts.map(p => p.category);
    return ['All', ...new Set(cats)];
  }, []);

  // Filter products based on search term and selected category
  const filteredProducts = useMemo(() => {
    return initialProducts.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="app-container">
      <Header />
      <Controls 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        selectedCategory={selectedCategory} 
        setSelectedCategory={setSelectedCategory} 
        categories={categories} 
      />
      <ProductsGrid products={filteredProducts} />
    </div>
  );
};

export default App;