import React from 'react';
import ProductCard from './ProductCard';

const ProductsGrid = ({ products }) => {
  return (
    <section className="products-grid">
      {products.length > 0 ? (
        products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <h3>No products found</h3>
          <p>Try adjusting your search or category filter</p>
        </div>
      )}
    </section>
  );
};

export default ProductsGrid;
