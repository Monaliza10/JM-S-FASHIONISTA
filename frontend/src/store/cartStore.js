import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],

      addItem: (product, quantity = 1, size = null, color = null) => {
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (i) => i.id === product.id && i.size === size && i.color === color
          );

          if (existingItemIndex > -1) {
            const newItems = [...state.items];
            newItems[existingItemIndex].quantity += quantity;
            return { items: newItems };
          }
          
          return {
            items: [...state.items, { ...product, quantity, size, color }],
          };
        });
      },

      removeItem: (productId, size, color) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.id === productId && i.size === size && i.color === color)
          ),
        }));
      },

      updateQuantity: (productId, size, color, quantity) => {
        set((state) => ({
          items: state.items.map((i) =>
            i.id === productId && i.size === size && i.color === color
              ? { ...i, quantity: Math.max(1, quantity) }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getCartTotal: () => {
        return get().items.reduce((total, item) => total + parseFloat(item.price) * item.quantity, 0);
      },
      
      getCartCount: () => {
         return get().items.reduce((total, item) => total + item.quantity, 0);
      }
    }),
    {
      name: 'jms-cart-storage',
    }
  )
);

export default useCartStore;
