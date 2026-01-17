
import React from 'react';
import { Product, Language } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, color: string) => void;
  language: Language;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, language }) => {
  return (
    <div className="group relative flex flex-col">
      <div className="aspect-[3/4] overflow-hidden bg-stone-100 relative shadow-sm transition-shadow duration-700 hover:shadow-2xl">
        <img
          src={product.image}
          alt={product.name[language]}
          className="h-full w-full object-cover object-center transition-transform duration-[1.5s] ease-out group-hover:scale-105"
        />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-white px-3 py-1 text-[7px] uppercase tracking-[0.4em] text-stone-900 border border-stone-100 shadow-sm font-bold">
              {language === 'ru' ? 'Новинка' : 'Nouveau'}
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-stone-900 text-white px-3 py-1 text-[7px] uppercase tracking-[0.4em] shadow-sm font-bold">
              {language === 'ru' ? 'Хит' : 'Best Seller'}
            </span>
          )}
        </div>
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-stone-900/10 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col justify-end p-6">
           <button
            onClick={() => onAddToCart(product, product.colors[0])}
            className="w-full bg-white text-stone-900 py-4 text-[9px] uppercase tracking-[0.4em] font-bold hover:bg-stone-900 hover:text-white transition-all transform translate-y-4 group-hover:translate-y-0 duration-700 ease-out shadow-xl"
          >
            {language === 'ru' ? 'В Корзину' : 'Add to Cart'}
          </button>
        </div>
      </div>
      
      <div className="mt-8 text-center space-y-2">
        <p className="text-[8px] uppercase tracking-[0.4em] text-stone-400">{product.category}</p>
        <h3 className="text-lg font-serif tracking-widest text-stone-800 uppercase group-hover:text-amber-700 transition-colors">
          {product.name[language]}
        </h3>
        <p className="text-sm font-light text-stone-600">${product.price}</p>
      </div>
    </div>
  );
};

export default ProductCard;
