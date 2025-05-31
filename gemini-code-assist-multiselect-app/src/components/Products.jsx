import React from 'react';
import { useProducts } from '../hooks/useProducts';

const Products = ({ selectedCategories }) => {
  const productsByCategory = useProducts();

  const getProducts = () => {
    if (selectedCategories.length === 0) {
      return [];
    }
    return selectedCategories.flatMap(category => productsByCategory[category] || []);
  };

  const products = getProducts();

  return (
    <div className="p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((product, index) => (
          <div key={index} className="border rounded-lg p-4 shadow-sm">
            <div className="text-xl font-semibold">{product.name}</div>
            <div className="text-gray-500">${product.price}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
