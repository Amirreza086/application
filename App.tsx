import React, { useState } from 'react';
import { PopularCard } from './components/PopularCard';
import { CategoryCard } from './components/CategoryCard';
import { BottomNavigation } from './components/BottomNavigation';
import { RippleButton } from './components/RippleButton';
import { USER_DATA, POPULAR_LOCATIONS, CATEGORIES } from './constants';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'map' | 'favorites' | 'profile'>('home');
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark overflow-x-hidden pb-24">
      
      {/* Header Section */}
      <header className="sticky top-0 z-20 bg-background-light/95 dark:bg-background-dark/95 backdrop-blur-md border-b border-white/5 pb-2 pt-safe-top transition-colors">
        <div className="px-5 pt-4 pb-2 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative group cursor-pointer ripple-effect rounded-full">
              <div 
                className="w-10 h-10 rounded-full bg-cover bg-center border-2 border-primary/30" 
                style={{ backgroundImage: `url('${USER_DATA.avatar}')` }}
              ></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-background-dark"></div>
            </div>
            <div className="flex flex-col">
              <span className="text-xs text-slate-400 font-medium">عصر بخیر، {USER_DATA.name} 👋</span>
              <h1 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">به نمین خوش آمدید</h1>
            </div>
          </div>
          <RippleButton className="w-10 h-10 flex items-center justify-center rounded-full bg-surface-dark/50 text-white hover:bg-surface-dark transition">
            <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>notifications</span>
          </RippleButton>
        </div>

        {/* Search Bar */}
        <div className="px-5 mt-2 mb-1">
          <div className="relative w-full h-12">
            <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-primary">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="w-full h-full pr-12 pl-4 bg-surface-dark/40 border border-white/10 rounded-2xl text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-transparent transition-all"
              placeholder="جستجوی مکان‌های دیدنی..." 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button className="absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400 hover:text-white transition">
              <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>tune</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex flex-col gap-6 pt-4">
        
        {/* Popular / Featured Section */}
        <section>
          <div className="flex items-center justify-between px-5 mb-3">
            <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              <span className="w-1 h-5 bg-primary rounded-full"></span>
              محبوب‌ترین‌ها
            </h2>
            <a href="#" className="text-xs font-medium text-primary hover:text-primary/80 transition flex items-center gap-1 ripple-effect px-2 py-1 rounded-lg">
              مشاهده همه
              <span className="material-symbols-outlined text-sm rotate-180">arrow_back</span>
            </a>
          </div>
          
          <div className="flex gap-4 overflow-x-auto px-5 pb-4 no-scrollbar snap-x snap-mandatory">
            {POPULAR_LOCATIONS.map((location) => (
              <PopularCard key={location.id} location={location} />
            ))}
          </div>
        </section>

        {/* Categories Grid */}
        <section className="px-5">
          <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2 mb-4">
            <span className="w-1 h-5 bg-primary rounded-full"></span>
            دسته‌بندی‌ها
          </h2>
          <div className="grid grid-cols-2 gap-4">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-5 mb-4">
          <div className="w-full bg-surface-dark rounded-2xl p-5 flex items-center justify-between border border-white/5 ripple-effect cursor-pointer">
            <div className="flex-1 pl-4">
              <h3 className="text-white font-bold text-lg mb-1">نقشه گردشگری</h3>
              <p className="text-slate-400 text-xs leading-relaxed">برای مسیریابی بهتر و کشف مکان‌های جدید از نقشه استفاده کنید.</p>
            </div>
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-primary text-2xl">map</span>
            </div>
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}