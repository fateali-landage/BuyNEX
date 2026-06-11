import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Zap, LogOut, Menu, X } from 'lucide-react';
import useAuthStore from '../store/authStore';
import useCartStore from '../store/cartStore';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { cartItems, fetchCart } = useCartStore();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated, fetchCart]);

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="glass sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <Zap className="h-8 w-8 text-indigo-500" />
            <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              NexBuy AI
            </span>
          </Link>

          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search products, categories..."
                className="w-full bg-slate-100 rounded-full py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500 border-none transition-all"
              />
              <Search className="absolute right-3 top-2.5 h-5 w-5 text-slate-400" />
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/products" className="text-slate-600 hover:text-indigo-500 transition-colors font-medium">
              Products
            </Link>
            <Link to="/cart" className="relative text-slate-600 hover:text-indigo-500 transition-colors">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-indigo-500 text-white text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center border-2 border-white">
                  {cartCount}
                </span>
              )}
            </Link>
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium text-slate-700">Hi, {user?.name.split(' ')[0]}</span>
                <button onClick={handleLogout} className="text-slate-600 hover:text-red-500 transition-colors" title="Logout">
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <Link to="/login" className="text-slate-600 hover:text-indigo-500 transition-colors">
                <User className="h-6 w-6" />
              </Link>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-600">
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-4 space-y-4 shadow-lg">
          <div className="relative w-full mt-2">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-slate-100 rounded-full py-2 pl-4 pr-10 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <Search className="absolute right-3 top-2.5 h-5 w-5 text-slate-400" />
          </div>
          <Link to="/products" className="block text-slate-600 font-medium py-2">Products</Link>
          <Link to="/cart" className="block text-slate-600 font-medium py-2 flex items-center justify-between">
            Cart
            {cartCount > 0 && <span className="bg-indigo-500 text-white text-xs rounded-full px-2 py-1">{cartCount} items</span>}
          </Link>
          {isAuthenticated ? (
            <>
              <div className="py-2 text-slate-600 font-medium">Profile ({user?.name})</div>
              <button onClick={handleLogout} className="w-full text-left text-red-500 font-medium py-2">
                Logout
              </button>
            </>
          ) : (
            <Link to="/login" className="block text-indigo-500 font-medium py-2">Login / Register</Link>
          )}
        </div>
      )}
    </nav>
  );
}
