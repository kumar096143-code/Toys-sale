
import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-orange-100 transition-all hover:-translate-y-2 flex flex-col">
      <div className="relative aspect-square overflow-hidden bg-slate-50">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {product.isBestseller && (
          <div className="absolute top-3 left-3 bg-yellow-400 text-slate-900 text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-tighter shadow-sm border border-yellow-300">
            Best Seller
          </div>
        )}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
           <button className="bg-white/80 backdrop-blur text-slate-400 hover:text-red-500 w-8 h-8 rounded-full shadow-sm flex items-center justify-center">
             <i className="fa-regular fa-heart"></i>
           </button>
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <div className="flex justify-between items-start mb-2">
          <span className="text-[10px] font-bold text-orange-500 uppercase tracking-widest">{product.category}</span>
          <div className="flex items-center text-yellow-400 text-xs gap-1">
            <i className="fa-solid fa-star"></i>
            <span className="text-slate-600 font-bold">{product.rating}</span>
          </div>
        </div>
        
        <h3 className="font-bold text-slate-800 text-lg mb-1 leading-tight">{product.name}</h3>
        <p className="text-slate-500 text-sm line-clamp-2 mb-4">{product.description}</p>
        
        <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
          <div>
            <span className="text-xs text-slate-400 block font-bold leading-none">Price</span>
            <span className="text-2xl font-black text-slate-900">${product.price.toFixed(2)}</span>
          </div>
          <button 
            onClick={() => onAddToCart(product)}
            className="bg-yellow-100 hover:bg-yellow-400 text-yellow-700 hover:text-slate-900 w-12 h-12 rounded-2xl transition-all flex items-center justify-center shadow-sm"
          >
            <i className="fa-solid fa-cart-plus text-xl"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
