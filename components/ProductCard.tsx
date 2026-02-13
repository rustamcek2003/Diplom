
import React from 'react';
import { Product } from '../types';
import { HeartIcon } from './Icons';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden group hover:shadow-xl transition-all border border-gray-100">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img 
          src={product.imageUrl} 
          alt={product.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <button className="absolute top-3 right-3 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-colors">
          <HeartIcon className="w-5 h-5" />
        </button>
      </div>
      
      <div className="p-4 flex flex-col gap-2">
        <div className="flex flex-col">
          <span className="text-lg font-bold text-[#7C3AED] leading-none">{product.currentPrice} <span className="text-xs uppercase">so'm</span></span>
          <span className="text-xs text-gray-400 line-through mt-1">{product.oldPrice}</span>
        </div>
        
        <div className="inline-block self-start px-2 py-1 bg-[#FFFE00] text-[10px] font-bold text-gray-800 rounded">
          {product.installment}
        </div>
        
        <h3 className="text-xs font-medium text-gray-800 line-clamp-2 min-h-[2rem]">
          {product.title}
        </h3>
        
        <div className="flex items-center gap-1">
          <span className="text-[#FFB800] text-xs">★</span>
          <span className="text-xs font-semibold text-gray-800">{product.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-400">({product.reviews} sharhlar)</span>
        </div>
        
        <button className="mt-2 w-full py-2.5 bg-[#7C3AED] text-white text-xs font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-[#6D28D9] transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          Ertaga
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
