import React from 'react';
import { Product } from '../types';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  const imageUrl = `https://picsum.photos/seed/${encodeURIComponent(product.imagePrompt)}/500/500`;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden group transform hover:-translate-y-2 transition-all duration-300 border border-gray-200 dark:border-gray-700 hover:shadow-2xl hover:border-blue-500 dark:hover:border-blue-500">
      <div className="relative">
        <img
          src={imageUrl}
          alt={product.productName}
          className="w-full h-56 object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-20 group-hover:bg-opacity-10 transition-all duration-300"></div>
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold text-gray-900 dark:text-white truncate" title={product.productName}>
          {product.productName}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm h-20 overflow-hidden">
          {product.description}
        </p>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">
            {new Intl.NumberFormat('uz-UZ', { style: 'currency', currency: 'UZS', minimumFractionDigits: 0 }).format(product.price)}
          </span>
          <button 
            onClick={() => addToCart(product)}
            className="px-4 py-2 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-300 font-semibold rounded-lg text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors duration-200 flex items-center gap-2"
          >
            <ShoppingCartIcon className="w-4 h-4" />
            <span>Qo'shish</span>
          </button>
        </div>
      </div>
    </div>
  );
};

const ShoppingCartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c.51 0 .962-.344 1.087-.849l1.855-6.94a1.125 1.125 0 0 0-.946-1.417H5.211L5.17 3.5a1.125 1.125 0 0 0-1.125-1.125H2.25M16.5 18.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
    </svg>
);

export default ProductCard;
