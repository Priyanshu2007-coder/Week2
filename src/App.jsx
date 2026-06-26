import React, { useState, useEffect } from 'react';
import MenuGrid from './components/MenuGrid';
import CartSidebar from './components/CartSidebar';
import { foodItems } from './data';

function App() {
  // --- STATE MANAGEMENT ---
  // Initialize cart from localStorage, or default to empty array
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('foodHubCart');
    return savedCart ? JSON.parse(savedCart) : [];
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);

  // --- EFFECTS ---
  // Save to localStorage whenever the cart changes (Innovation Point)
  useEffect(() => {
    localStorage.setItem('foodHubCart', JSON.stringify(cart));
  }, [cart]);

  // --- LOGIC ---
  const handleAddToCart = (itemToAdd) => {
    setCart((prevCart) => {
      // Check if item already exists in cart
      const existingItem = prevCart.find(cartItem => cartItem.id === itemToAdd.id);
      
      if (existingItem) {
        // Increment quantity explicitly rather than duplicating the item
        return prevCart.map(cartItem => 
          cartItem.id === itemToAdd.id 
            ? { ...cartItem, quantity: cartItem.quantity + 1 } 
            : cartItem
        );
      }
      
      // If new, add it with quantity 1
      return [...prevCart, { ...itemToAdd, quantity: 1 }];
    });
  };

  // Filter items based on search query (Innovation Point)
  const filteredItems = foodItems.filter(item => 
    item.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex min-h-screen bg-gray-100 font-sans">
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col">
        {/* Header / Navbar */}
        <header className="bg-white shadow-sm p-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <h1 className="text-3xl font-extrabold text-orange-500 tracking-tight">
            🍔 FoodHub
          </h1>
          
          {/* Search Bar */}
          <input 
            type="text" 
            placeholder="Search for food..." 
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 w-full sm:w-64"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          {/* Mobile Cart Toggle */}
          <button 
            className="md:hidden bg-orange-100 text-orange-600 px-4 py-2 rounded-lg font-bold"
            onClick={() => setIsMobileCartOpen(true)}
          >
            View Cart ({cart.reduce((sum, item) => sum + item.quantity, 0)})
          </button>
        </header>

        {/* Menu Grid Section */}
        <div className="p-6 overflow-y-auto">
          <MenuGrid items={filteredItems} onAddToCart={handleAddToCart} />
        </div>
      </main>

      {/* Cart Sidebar */}
      <CartSidebar 
        cart={cart} 
        isMobileOpen={isMobileCartOpen} 
        toggleMobileCart={() => setIsMobileCartOpen(false)} 
      />
      
    </div>
  );
}

export default App;