
import React from 'react';
import { Category } from '../types';

interface NavbarProps {
  onSearch: (q: string) => void;
  onSelectCategory: (c: string) => void;
  onOpenCart: () => void;
  cartCount: number;
  activeCategory: string;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, onSelectCategory, onOpenCart, cartCount, activeCategory }) => {
  return (
    <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md shadow-sm border-b border-yellow-100 px-4 py-3 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onSelectCategory('All')}>
          <div className="bg-yellow-400 w-10 h-10 rounded-xl flex items-center justify-center text-2xl shadow-sm rotate-3">🚀</div>
          <span className="text-2xl font-bold text-slate-800 tracking-tight">Toyland<span className="text-orange-500">Adventure</span></span>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-96">
          <input
            type="text"
            placeholder="Search for robots, puzzles, dolls..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full bg-slate-50 border-2 border-slate-100 rounded-full py-2 px-10 focus:outline-none focus:border-yellow-400 transition-all text-sm"
          />
          <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-6">
          <button 
            onClick={onOpenCart}
            className="relative p-2 text-slate-600 hover:text-orange-500 transition-colors"
          >
            <i className="fa-solid fa-shopping-basket text-2xl"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-white">
                {cartCount}
              </span>
            )}
          </button>
          <div className="hidden md:flex gap-4">
             <button className="text-sm font-semibold text-slate-600 hover:text-orange-500">Sign In</button>
             <button className="bg-yellow-400 hover:bg-yellow-500 text-slate-900 px-4 py-2 rounded-full text-sm font-bold shadow-md transition-all hover:-translate-y-1">
               Join Club
             </button>
          </div>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="max-w-7xl mx-auto mt-4 overflow-x-auto no-scrollbar pb-1">
        <div className="flex gap-2 min-w-max">
          {['All', ...Object.values(Category)].map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all ${
                activeCategory === cat 
                ? 'bg-orange-500 text-white shadow-md' 
                : 'bg-yellow-100 text-slate-700 hover:bg-yellow-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
