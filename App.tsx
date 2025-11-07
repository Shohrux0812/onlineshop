import React, { useState, useCallback } from 'react';
import { Product } from './types';
import { generateProductCatalog } from './services/geminiService';
import ProductCard from './components/ProductCard';
import LoadingSpinner from './components/LoadingSpinner';
import { CartProvider, useCart } from './context/CartContext';
import CartSidebar from './components/CartSidebar';

const AppContent: React.FC = () => {
  const [productCategory, setProductCategory] = useState<string>('zamonaviy krossovkalar');
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const { cartCount } = useCart();

  const handleGenerateCatalog = useCallback(async () => {
    if (!productCategory.trim()) {
      setError("Iltimos, mahsulot toifasini kiriting.");
      return;
    }

    setIsLoading(true);
    setError(null);
    setProducts([]);

    try {
      const generatedProducts = await generateProductCatalog(productCategory);
      setProducts(generatedProducts);
    } catch (err) {
      console.error(err);
      setError("Katalog yaratishda xatolik yuz berdi. Iltimos, keyinroq qayta urinib ko'ring.");
    } finally {
      setIsLoading(false);
    }
  }, [productCategory]);

  return (
    <>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
        <div className="container mx-auto px-4 py-8">
          <header className="text-center mb-10">
            <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-400 mb-2">
              AI Mahsulot Katalogi Generatori
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Sotuvlaringiz uchun ajoyib mahsulot ro'yxatlarini bir zumda yarating.
            </p>
          </header>

          <main>
            <div className="sticky top-0 z-10 bg-gray-50/80 dark:bg-gray-900/80 backdrop-blur-sm py-6 mb-8">
              <div className="max-w-2xl mx-auto p-4 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  <div className="w-full">
                    <label htmlFor="product-category" className="sr-only">Mahsulot Toifasi</label>
                    <input
                      id="product-category"
                      type="text"
                      value={productCategory}
                      onChange={(e) => setProductCategory(e.target.value)}
                      placeholder="Masalan, 'yozgi liboslar' yoki 'aqlli soatlar'"
                      className="w-full px-4 py-3 bg-gray-100 dark:bg-gray-700 border-2 border-transparent focus:border-blue-500 focus:ring-0 rounded-lg text-lg transition duration-200"
                      disabled={isLoading}
                    />
                  </div>
                  <button
                    onClick={handleGenerateCatalog}
                    disabled={isLoading || !productCategory.trim()}
                    className="w-full sm:w-auto flex-shrink-0 flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-teal-500 text-white font-bold rounded-lg shadow-md hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105"
                  >
                    {isLoading ? (
                      <>
                        <LoadingSpinner />
                        <span>Yaratilmoqda...</span>
                      </>
                    ) : (
                      <>
                        <SparklesIcon className="w-5 h-5 mr-2" />
                        <span>Katalog Yaratish</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <div className="max-w-2xl mx-auto my-4 p-4 bg-red-100 dark:bg-red-900/50 border border-red-400 text-red-700 dark:text-red-300 rounded-lg text-center">
                <p>{error}</p>
              </div>
            )}

            {products.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {products.map((product, index) => (
                  <ProductCard key={index} product={product} />
                ))}
              </div>
            )}

            {!isLoading && products.length === 0 && !error && (
              <div className="text-center py-16">
                 <div className="inline-block bg-white dark:bg-gray-800 p-8 rounded-full shadow-lg">
                  <svg className="w-20 h-20 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                 </div>
                <h2 className="mt-6 text-2xl font-semibold text-gray-700 dark:text-gray-300">Katalogingizni Boshlang</h2>
                <p className="mt-2 text-gray-500 dark:text-gray-400">Yuqoridagi maydonga mahsulot toifasini kiriting va sehrni ko'ring!</p>
              </div>
            )}
          </main>
        </div>
      </div>
       <button
        onClick={() => setIsCartOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-blue-600 to-teal-500 text-white p-4 rounded-full shadow-lg hover:shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 transition-all duration-300 transform hover:scale-110"
        aria-label="Savatchani ochish"
      >
        <ShoppingCartIcon className="w-7 h-7" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white border-2 border-white dark:border-gray-900">
            {cartCount}
          </span>
        )}
      </button>
      <CartSidebar isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};


const App: React.FC = () => {
    return (
        <CartProvider>
            <AppContent />
        </CartProvider>
    )
}

const SparklesIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path
      fillRule="evenodd"
      d="M9 4.5a.75.75 0 01.75.75v1.5a.75.75 0 01-1.5 0v-1.5A.75.75 0 019 4.5zm6.75 3.75a.75.75 0 000-1.5h-1.5a.75.75 0 000 1.5h1.5zM12 21a.75.75 0 01-.75-.75v-1.5a.75.75 0 011.5 0v1.5a.75.75 0 01-.75.75zM4.5 9.75A.75.75 0 005.25 9h1.5a.75.75 0 000-1.5h-1.5a.75.75 0 00-.75.75zM21 12a.75.75 0 01-.75.75h-1.5a.75.75 0 010-1.5h1.5a.75.75 0 01.75.75zM15 4.5a.75.75 0 01.75-.75h1.5a.75.75 0 010 1.5h-1.5a.75.75 0 01-.75-.75zM9.75 15.75a.75.75 0 00-1.5 0v1.5a.75.75 0 001.5 0v-1.5zM4.636 4.636a.75.75 0 011.06 0l1.061 1.06a.75.75 0 01-1.06 1.061L4.636 5.697a.75.75 0 010-1.06zM17.303 15.672a.75.75 0 011.06 0l1.061 1.06a.75.75 0 11-1.06 1.06l-1.06-1.06a.75.75 0 010-1.06zM18.364 4.636a.75.75 0 010 1.06l-1.06 1.06a.75.75 0 01-1.061-1.06L17.303 4.636a.75.75 0 011.06 0z"
      clipRule="evenodd"
    />
  </svg>
);

const ShoppingCartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c.51 0 .962-.344 1.087-.849l1.855-6.94a1.125 1.125 0 0 0-.946-1.417H5.211L5.17 3.5a1.125 1.125 0 0 0-1.125-1.125H2.25M16.5 18.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
    </svg>
);


export default App;
