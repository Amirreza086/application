import React from 'react';

type NavItem = 'home' | 'map' | 'favorites' | 'profile';

interface BottomNavigationProps {
  activeTab: NavItem;
  setActiveTab: (tab: NavItem) => void;
}

export const BottomNavigation: React.FC<BottomNavigationProps> = ({ activeTab, setActiveTab }) => {
  const getItemClass = (tab: NavItem) => 
    `flex flex-col items-center justify-center w-full h-full gap-1 transition ripple-effect rounded-xl ${
      activeTab === tab ? 'text-primary' : 'text-slate-400 hover:text-white'
    }`;

  const getIconClass = (tab: NavItem) =>
    `material-symbols-outlined text-2xl ${activeTab === tab ? 'filled' : ''}`;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-background-dark/95 backdrop-blur-lg border-t border-white/5 pb-safe-bottom z-50">
      <div className="flex items-center justify-around h-16 px-2">
        <button className={getItemClass('home')} onClick={() => setActiveTab('home')}>
          <span className={getIconClass('home')}>home</span>
          <span className="text-[10px] font-medium">خانه</span>
        </button>
        
        <button className={getItemClass('map')} onClick={() => setActiveTab('map')}>
          <span className={getIconClass('map')}>map</span>
          <span className="text-[10px] font-medium">نقشه</span>
        </button>
        
        <div className="relative -top-5">
          <button className="flex items-center justify-center w-14 h-14 rounded-full bg-primary shadow-[0_0_15px_rgba(19,236,91,0.4)] text-background-dark ripple-effect transition hover:scale-105 active:scale-95">
            <span className="material-symbols-outlined text-3xl">photo_camera</span>
          </button>
        </div>
        
        <button className={getItemClass('favorites')} onClick={() => setActiveTab('favorites')}>
          <span className={getIconClass('favorites')}>favorite</span>
          <span className="text-[10px] font-medium">نشان‌ها</span>
        </button>
        
        <button className={getItemClass('profile')} onClick={() => setActiveTab('profile')}>
          <span className={getIconClass('profile')}>person</span>
          <span className="text-[10px] font-medium">پروفایل</span>
        </button>
      </div>
      <div className="h-safe-bottom"></div>
    </nav>
  );
};