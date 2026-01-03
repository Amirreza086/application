import React from 'react';
import { PopularLocation } from '../types';

interface PopularCardProps {
  location: PopularLocation;
}

export const PopularCard: React.FC<PopularCardProps> = ({ location }) => {
  return (
    <div className="snap-start shrink-0 w-64 h-40 relative rounded-2xl overflow-hidden group ripple-effect cursor-pointer">
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
        style={{ backgroundImage: `url('${location.image}')` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></div>
      
      <div className="absolute bottom-3 right-3 text-right">
        <h3 className="text-white font-bold text-base mb-0.5 shadow-sm">{location.title}</h3>
        <div className="flex items-center gap-1 text-slate-300">
          <span className="material-symbols-outlined text-[14px] text-primary">location_on</span>
          <span className="text-[10px]">{location.distance}</span>
        </div>
      </div>
      
      <div className="absolute top-3 left-3 bg-white/20 backdrop-blur-md px-2 py-1 rounded-lg flex items-center gap-1">
        <span className="material-symbols-outlined text-yellow-400 text-[12px] filled">star</span>
        <span className="text-[10px] text-white font-bold">{location.rating}</span>
      </div>
    </div>
  );
};