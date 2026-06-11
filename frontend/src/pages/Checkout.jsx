import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Truck, ShieldCheck } from 'lucide-react';
import useCartStore from '../store/cartStore';
import toast from 'react-hot-toast';
import api from '../services/api';

export default function Checkout() {
  const { cartItems, getSubtotal } = useCartStore();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const [formData, setFormData] = useState({
    fullName: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  const subtotal = getSubtotal();
  const total = subtotal * 1.05;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) {
      toast.error('Your cart is empty');
      return navigate('/products');
    }

    setIsProcessing(true);
    
    try {
      // Create order
      await api.post('/orders/', {
        total_price: total,
        shipping_address: `${formData.address}, ${formData.city}, ${formData.zip}`,
        payment_status: 'Paid'
      });
      
      // Real app would integrate Razorpay here.
      
      toast.success('Order placed successfully! Thank you for your purchase.');
      // A real app would clear the cart on backend too.
      navigate('/');
    } catch (error) {
      toast.error('Checkout failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-slate-800">Checkout</h1>
      <div className="grid md:grid-cols-2 gap-12">
        <div>
          <form onSubmit={handleCheckout} className="space-y-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <Truck className="h-5 w-5 text-indigo-500" /> Shipping Details
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <input required name="fullName" onChange={handleInputChange} type="text" className="w-full border-slate-200 rounded-lg p-3 bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Street Address</label>
                  <input required name="address" onChange={handleInputChange} type="text" className="w-full border-slate-200 rounded-lg p-3 bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500" placeholder="123 Main St" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                    <input required name="city" onChange={handleInputChange} type="text" className="w-full border-slate-200 rounded-lg p-3 bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500" placeholder="New York" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">ZIP Code</label>
                    <input required name="zip" onChange={handleInputChange} type="text" className="w-full border-slate-200 rounded-lg p-3 bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500" placeholder="10001" />
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-indigo-500" /> Payment Details
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Card Number</label>
                  <input required name="cardNumber" onChange={handleInputChange} type="text" className="w-full border-slate-200 rounded-lg p-3 bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500" placeholder="0000 0000 0000 0000" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Expiry Date</label>
                    <input required name="expiry" onChange={handleInputChange} type="text" className="w-full border-slate-200 rounded-lg p-3 bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500" placeholder="MM/YY" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">CVV</label>
                    <input required name="cvv" onChange={handleInputChange} type="text" className="w-full border-slate-200 rounded-lg p-3 bg-slate-50 focus:ring-indigo-500 focus:border-indigo-500" placeholder="123" />
                  </div>
                </div>
              </div>
            </div>

            <button disabled={isProcessing} type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-xl font-medium hover:bg-indigo-700 transition flex items-center justify-center gap-2 shadow-lg shadow-indigo-200 disabled:opacity-70">
              {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              {!isProcessing && <ShieldCheck className="h-5 w-5" />}
            </button>
          </form>
        </div>

        <div>
          <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 sticky top-24">
            <h3 className="text-xl font-bold mb-6 text-slate-800">Order Summary</h3>
            <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4">
                  <img src={item.product.images[0] || 'https://via.placeholder.com/150'} alt={item.product.title} className="w-16 h-16 object-cover rounded-lg border border-slate-200" />
                  <div className="flex-1 flex flex-col justify-center">
                    <h4 className="font-semibold text-sm text-slate-800 line-clamp-1">{item.product.title}</h4>
                    <p className="text-slate-500 text-xs">Qty: {item.quantity}</p>
                  </div>
                  <div className="font-semibold text-sm text-slate-800 flex items-center">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-3 text-slate-600 pt-4 border-t border-slate-200">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-medium text-slate-800">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="font-medium text-green-600">Free</span>
              </div>
              <div className="flex justify-between">
                <span>Tax (5%)</span>
                <span className="font-medium text-slate-800">${(subtotal * 0.05).toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-bold text-slate-900 text-xl pt-4 border-t border-slate-200">
                <span>Total</span>
                <span className="text-indigo-600">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
