import React from 'react';
import { useCart } from '../context/CartContext';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartItemCard: React.FC<{ item: CartItem }> = ({ item }) => {
    const { updateQuantity, removeFromCart } = useCart();
    const imageUrl = `https://picsum.photos/seed/${encodeURIComponent(item.imagePrompt)}/100/100`;

    return (
        <div className="flex items-center gap-4 py-4 border-b border-gray-200 dark:border-gray-700">
            <img src={imageUrl} alt={item.productName} className="w-16 h-16 rounded-md object-cover" />
            <div className="flex-grow">
                <h4 className="font-semibold text-sm text-gray-800 dark:text-gray-200">{item.productName}</h4>
                <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                    {new Intl.NumberFormat('uz-UZ', { style: 'currency', currency: 'UZS', minimumFractionDigits: 0 }).format(item.price)}
                </p>
                <div className="flex items-center gap-2 mt-2">
                    <button onClick={() => updateQuantity(item.productName, item.quantity - 1)} className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 flex items-center justify-center">-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productName, item.quantity + 1)} className="w-6 h-6 rounded-full bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 flex items-center justify-center">+</button>
                </div>
            </div>
            <button onClick={() => removeFromCart(item.productName)} className="text-gray-400 hover:text-red-500">
                <TrashIcon className="w-5 h-5" />
            </button>
        </div>
    );
};

export const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose }) => {
  const { cartItems, totalPrice } = useCart();

  return (
    <>
      <div
        className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white dark:bg-gray-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full">
            <header className="flex items-center justify-between p-5 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white">Savatcha</h2>
                <button onClick={onClose} className="text-gray-500 hover:text-gray-900 dark:hover:text-white">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </header>

            <div className="flex-grow p-5 overflow-y-auto">
                {cartItems.length === 0 ? (
                    <div className="text-center h-full flex flex-col items-center justify-center">
                        <ShoppingCartIcon className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
                        <p className="text-gray-500 dark:text-gray-400">Savatchangiz bo'sh</p>
                        <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Mahsulotlarni qo'shishni boshlang!</p>
                    </div>
                ) : (
                    <div>
                        {cartItems.map(item => <CartItemCard key={item.productName} item={item} />)}
                    </div>
                )}
            </div>

            {cartItems.length > 0 && (
                 <footer className="p-5 border-t border-gray-200 dark:border-gray-700">
                    <div className="flex justify-between items-center mb-4">
                        <span className="text-lg font-medium text-gray-600 dark:text-gray-300">Jami:</span>
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">
                            {new Intl.NumberFormat('uz-UZ', { style: 'currency', currency: 'UZS', minimumFractionDigits: 0 }).format(totalPrice)}
                        </span>
                    </div>
                    <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 transition-transform transform hover:scale-105">
                        Rasmiylashtirish
                    </button>
                 </footer>
            )}
        </div>
      </div>
    </>
  );
};

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-3.5l-1-1zM18 7H6v12c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7z"></path></svg>
);

const ShoppingCartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c.51 0 .962-.344 1.087-.849l1.855-6.94a1.125 1.125 0 0 0-.946-1.417H5.211L5.17 3.5a1.125 1.125 0 0 0-1.125-1.125H2.25M16.5 18.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
    </svg>
);

export default CartSidebar;
