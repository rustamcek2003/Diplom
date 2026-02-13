
import React from 'react';

const Banner: React.FC = () => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="relative rounded-2xl overflow-hidden aspect-[16/7] md:aspect-[21/7] bg-gradient-to-r from-purple-800 to-indigo-900 shadow-xl group">
        <img 
          src="https://picsum.photos/seed/promo/1200/400" 
          alt="Banner" 
          className="w-full h-full object-cover opacity-60 transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
          <h2 className="text-white text-3xl md:text-5xl lg:text-6xl font-black mb-4 tracking-tight">
            Ramazonga<br/><span className="italic font-serif">tayyorlanamiz</span>
          </h2>
          <button className="bg-[#FFFF00] text-black px-8 py-3 rounded-full font-bold text-sm md:text-lg hover:scale-105 transition-transform shadow-lg">
            Xaridlarga o'tish
          </button>
        </div>
        
        {/* Navigation Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className={`w-2 h-2 rounded-full ${i === 0 ? 'bg-[#FF6B00]' : 'bg-white/40'}`} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Banner;
