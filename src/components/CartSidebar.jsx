import React from 'react';

const CartSidebar = ({ cart, isMobileOpen, toggleMobileCart }) => {
  // Live Calculations
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <aside className={`fixed inset-y-0 right-0 transform ${isMobileOpen ? 'translate-x-0' : 'translate-x-full'} md:relative md:translate-x-0 w-80 bg-gray-50 border-l border-gray-200 h-screen transition-transform duration-300 ease-in-out z-50 flex flex-col shadow-2xl md:shadow-none`}>
      
      {/* Header & Mobile Close Button */}
      <div className="p-6 border-b border-gray-200 bg-white flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Your Cart</h2>
        <span className="bg-orange-100 text-orange-600 py-1 px-3 rounded-full text-sm font-semibold">
          {totalItems} {totalItems === 1 ? 'Item' : 'Items'}
        </span>
        <button className="md:hidden text-gray-500 hover:text-gray-800" onClick={toggleMobileCart}>
          ✕
        </button>
      </div>

      {/* Item List */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {cart.length === 0 ? (
          <p className="text-gray-400 text-center mt-10">Your cart is empty.</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="flex justify-between items-center bg-white p-3 rounded-lg shadow-sm">
              <div>
                <p className="font-semibold text-gray-800">{item.name}</p>
                <p className="text-sm text-gray-500">${item.price.toFixed(2)} x {item.quantity}</p>
              </div>
              <div className="font-bold text-gray-800">
                ${(item.price * item.quantity).toFixed(2)}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary & Checkout (Dummy State) */}
      <div className="p-6 bg-white border-t border-gray-200">
        <div className="flex justify-between items-center mb-4">
          <span className="text-gray-600 font-semibold">Total:</span>
          <span className="text-2xl font-bold text-gray-800">${totalPrice.toFixed(2)}</span>
        </div>
        <button 
          disabled={cart.length === 0}
          className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-300 text-white font-bold py-3 px-4 rounded-xl transition-colors duration-200"
          onClick={() => alert("Checkout Modal opens here! (Dummy Feature)")}
        >
          Checkout
        </button>
      </div>
    </aside>
  );
};

export default CartSidebar;