import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import toast from 'react-hot-toast';
import Skeleton from '../components/Skeleton';
import useCartStore from '../store/cartStore';

export default function Cart() {
  const { cartItems, isLoading, fetchCart, removeFromCart, getSubtotal } = useCartStore();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const subtotal = getSubtotal();

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-slate-800">Shopping Cart</h1>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {[1, 2].map(i => <Skeleton key={i} className="h-32 w-full rounded-2xl" />)}
          </div>
          <Skeleton className="h-64 w-full rounded-2xl" />
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center flex flex-col items-center justify-center min-h-[50vh]">
        <div className="bg-slate-100 p-6 rounded-full mb-6">
          <ShoppingBag className="h-16 w-16 text-slate-400" />
        </div>
        <h2 className="text-3xl font-bold mb-4 text-slate-800">Your cart is empty</h2>
        <p className="text-slate-500 mb-8 max-w-md">Looks like you haven't added anything to your cart yet. Browse our amazing products and find something you love.</p>
        <Link to="/products" className="bg-indigo-600 text-white px-8 py-3 rounded-full font-medium hover:bg-indigo-700 transition shadow-lg shadow-indigo-200">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-slate-800">Shopping Cart</h1>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="flex gap-4 bg-white p-4 rounded-2xl shadow-sm border border-slate-100 transition-all hover:shadow-md">
              <img src={item.product.images[0] || 'https://via.placeholder.com/150'} alt={item.product.title} className="w-24 h-24 object-cover rounded-xl" />
              <div className="flex-1 flex flex-col justify-between py-1">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-lg text-slate-800 line-clamp-1">{item.product.title}</h3>
                    <p className="text-slate-500 text-sm">{item.product.category}</p>
                  </div>
                  <button onClick={() => removeFromCart(item.id)} className="text-slate-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-full transition">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-3 bg-slate-50 rounded-full px-3 py-1 border border-slate-200">
                    <button className="text-slate-500 hover:text-indigo-600"><Minus className="h-4 w-4" /></button>
                    <span className="font-medium text-sm w-4 text-center">{item.quantity}</span>
                    <button className="text-slate-500 hover:text-indigo-600"><Plus className="h-4 w-4" /></button>
                  </div>
                  <div className="font-bold text-lg text-slate-800">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 h-fit sticky top-24">
          <h3 className="text-xl font-bold mb-6 text-slate-800">Order Summary</h3>
          <div className="space-y-4 text-slate-600 mb-6">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-medium text-slate-800">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Estimate</span>
              <span className="font-medium text-green-600">Free</span>
            </div>
            <div className="flex justify-between">
              <span>Tax Estimate</span>
              <span className="font-medium text-slate-800">${(subtotal * 0.05).toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-slate-900 text-xl pt-4 border-t border-slate-100">
              <span>Total</span>
              <span className="text-indigo-600">${(subtotal * 1.05).toFixed(2)}</span>
            </div>
          </div>
          <Link to="/checkout" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-medium hover:bg-indigo-700 transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-200">
            Proceed to Checkout
            <ArrowRight className="h-5 w-5" />
          </Link>
          <div className="mt-4 flex justify-center">
             <span className="text-xs text-slate-400 flex items-center gap-1">
               <Zap className="h-3 w-3" /> Secure AI-powered checkout
             </span>
          </div>
        </div>
      </div>
    </div>
  );
}
