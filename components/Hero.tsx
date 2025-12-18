
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative overflow-hidden bg-yellow-50 pt-8 pb-16 md:py-20 px-4">
      {/* Decorative Blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-200 rounded-full blob-bg translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-200 rounded-full blob-bg -translate-x-1/3 translate-y-1/3"></div>
      
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 items-center gap-12 relative z-10">
        <div>
          <div className="inline-block bg-orange-100 text-orange-600 px-4 py-1 rounded-full text-xs font-bold mb-4 uppercase tracking-widest">
            New Summer Arrivals ☀️
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-[1.1] mb-6">
            Where Every Toy Tells an <span className="text-orange-500 italic">Adventure.</span>
          </h1>
          <p className="text-lg text-slate-600 mb-8 max-w-lg">
            Unlock the magic of play with our curated collection of toys that inspire creativity, learning, and endless smiles.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-orange-200 transition-all hover:-translate-y-1 flex items-center gap-2">
              Explore Collection <i className="fa-solid fa-arrow-right"></i>
            </button>
            <button className="bg-white hover:bg-slate-50 text-slate-800 px-8 py-4 rounded-2xl font-bold border-2 border-slate-100 transition-all">
              Best Sellers
            </button>
          </div>
        </div>
        
        <div className="relative">
          <div className="relative z-10 w-full aspect-square bg-white rounded-[40px] shadow-2xl rotate-3 overflow-hidden border-8 border-white p-2">
            <img 
              src="https://picsum.photos/seed/toymain/800/800" 
              alt="Toy Collection" 
              className="w-full h-full object-cover rounded-[32px]"
            />
          </div>
          {/* Fun floating badges */}
          <div className="absolute -top-6 -right-6 z-20 bg-yellow-400 p-6 rounded-full shadow-xl -rotate-6 hidden lg:block border-4 border-white">
            <span className="text-xl font-black text-slate-900 leading-none block">30%<br/>OFF</span>
          </div>
          <div className="absolute -bottom-10 -left-10 z-20 bg-white p-4 rounded-3xl shadow-xl rotate-6 hidden lg:flex items-center gap-3 border-2 border-slate-50">
            <div className="bg-green-100 w-12 h-12 rounded-2xl flex items-center justify-center text-2xl">🚛</div>
            <div>
              <p className="text-xs font-bold text-slate-500">FAST SHIPPING</p>
              <p className="text-sm font-black text-slate-900">Across the Galaxy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
