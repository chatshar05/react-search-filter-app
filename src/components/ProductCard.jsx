import React from 'react';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <h2 className="product-name">{product.name}</h2>
      <span className="product-category">{product.category}</span>
      <div className="product-price">
        <span className="currency-symbol">₹</span>
        {product.price.toLocaleString('en-IN')}
      </div>
    </div>
  );
};

export default ProductCard;
