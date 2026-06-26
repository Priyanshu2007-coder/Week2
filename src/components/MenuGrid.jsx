import React from 'react';
import FoodCard from './FoodCard';

const MenuGrid = ({ items, onAddToCart }) => {
  if (items.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500">
        No food items found matching your search.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {items.map(item => (
        <FoodCard 
          key={item.id} 
          item={item} 
          onAddToCart={onAddToCart} 
        />
      ))}
    </div>
  );
};

export default MenuGrid;