import { create } from 'zustand';

const useCartStore = create((set) => ({
    cartItems: [],

    addToCart: (product, quantity = 1) => set((state) => {
        const existingItem = state.cartItems.find(item => item._id === product._id);

        if (existingItem) {
            return {
                cartItems: state.cartItems.map(item =>
                    item._id === product._id
                        ? { ...item, qty: item.qty + quantity }
                        : item
                ),
            };
        }

        return {
            cartItems: [...state.cartItems, { ...product, qty: quantity }],
        };
    }),

    removeFromCart: (productId) => set((state) => ({
        cartItems: state.cartItems.filter(item => item._id !== productId),
    })),

    updateQuantity: (productId, quantity) => set((state) => ({
        cartItems: state.cartItems.map(item =>
            item._id === productId ? { ...item, qty: quantity } : item
        ),
    })),

    clearCart: () => set({ cartItems: [] }),

    getCartTotal: () => {
        const state = useCartStore.getState();
        return state.cartItems.reduce((total, item) => total + (item.price * item.qty), 0);
    },
}));

export default useCartStore;
