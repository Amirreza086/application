import React from 'react';
import { Category } from '../types';

interface CategoryCardProps {
  category: Category;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({ category }) => {
  return (
    <div className="relative h-44 rounded-2xl overflow-hidden group ripple-effect cursor-pointer shadow-lg shadow-black/40">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110" 
        style={{ backgroundImage: `url('${category.image}')` }}
      ></div>
      <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
      
      <div className="absolute top-3 right-3 bg-white/10 backdrop-blur-md w-8 h-8 flex items-center justify-center rounded-full">
        <span className="material-symbols-outlined text-white text-lg">{category.icon}</span>
      </div>
      
      <div className="absolute bottom-0 w-full p-4">
        <h3 className="text-white font-bold text-lg mb-0.5">{category.title}</h3>
        <p className="text-slate-300 text-[10px] opacity-90">{category.subtitle}</p>
      </div>
    </div>
  );
};