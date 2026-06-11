import { create } from 'zustand';
import api from '../services/api';
import toast from 'react-hot-toast';

const useCartStore = create((set, get) => ({
  cartItems: [],
  isLoading: false,

  fetchCart: async () => {
    set({ isLoading: true });
    try {
      const { data } = await api.get('/cart');
      set({ cartItems: data.data || [] });
    } catch (error) {
      console.error('Failed to load cart', error);
    } finally {
      set({ isLoading: false });
    }
  },

  addToCart: async (productId, quantity = 1) => {
    try {
      await api.post('/cart/add', { product_id: productId, quantity });
      toast.success('Added to cart');
      get().fetchCart(); // Refresh cart
    } catch (error) {
      toast.error('Failed to add to cart');
    }
  },

  removeFromCart: async (itemId) => {
    try {
      await api.delete(`/cart/remove/${itemId}`);
      toast.success('Item removed');
      get().fetchCart();
    } catch (error) {
      toast.error('Failed to remove item');
    }
  },

  getCartCount: () => {
    return get().cartItems.reduce((acc, item) => acc + item.quantity, 0);
  },
  
  getSubtotal: () => {
    return get().cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  }
}));

export default useCartStore;
