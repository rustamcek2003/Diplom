
import React, { useState } from 'react';

const Footer: React.FC = () => {
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});

  const toggleExpand = (section: string) => {
    setExpanded(prev => ({ ...prev, [section]: !prev[section] }));
  };

  return (
    <footer className="bg-gray-100 pt-12 pb-8 px-4 mt-12 border-t border-gray-200">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* About Section */}
        <div>
          <h4 className="font-bold text-gray-900 mb-4 cursor-pointer md:cursor-default flex justify-between items-center" 
              onClick={() => toggleExpand('about')}>
            O nas
            <span className="md:hidden">{expanded['about'] ? '−' : '+'}</span>
          </h4>
          <ul className={`space-y-2 text-sm text-gray-600 ${expanded['about'] ? 'block' : 'hidden md:block'}`}>
            <li><a href="#" className="hover:text-gray-900">Punkty vidachi</a></li>
            <li><a href="#" className="hover:text-gray-900">Vakansii</a></li>
          </ul>
        </div>

        {/* Users Section */}
        <div>
          <h4 className="font-bold text-gray-900 mb-4 cursor-pointer md:cursor-default flex justify-between items-center"
              onClick={() => toggleExpand('users')}>
            Polzovatelyam
            <span className="md:hidden">{expanded['users'] ? '−' : '+'}</span>
          </h4>
          <ul className={`space-y-2 text-sm text-gray-600 ${expanded['users'] ? 'block' : 'hidden md:block'}`}>
            <li><a href="#" className="hover:text-gray-900">Svyazatsya s nami</a></li>
            <li><a href="#" className="hover:text-gray-900">Vopros - Otvet</a></li>
          </ul>
        </div>

        {/* Business Section */}
        <div>
          <h4 className="font-bold text-gray-900 mb-4 cursor-pointer md:cursor-default flex justify-between items-center"
              onClick={() => toggleExpand('business')}>
            Dlya predprinimateley
            <span className="md:hidden">{expanded['business'] ? '−' : '+'}</span>
          </h4>
          <ul className={`space-y-2 text-sm text-gray-600 ${expanded['business'] ? 'block' : 'hidden md:block'}`}>
            <li><a href="#" className="hover:text-gray-900">Prodavayte na Uzum</a></li>
            <li><a href="#" className="hover:text-gray-900">Vkhod dlya prodavtsov</a></li>
            <li><a href="#" className="hover:text-gray-900">Otkryt punkt vydachi</a></li>
          </ul>
        </div>

        {/* Downloads & Social */}
        <div>
          <h4 className="font-bold text-gray-900 mb-4">Skachat prilojenie</h4>
          <div className="flex gap-2 mb-6">
            <div className="bg-black text-white px-3 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer">
              <span className="text-xl"></span>
              <div className="flex flex-col leading-none">
                <span className="text-[8px]">Download on the</span>
                <span className="text-xs font-bold">App Store</span>
              </div>
            </div>
            <div className="bg-black text-white px-3 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer">
              <span className="text-xl">▶</span>
              <div className="flex flex-col leading-none">
                <span className="text-[8px]">GET IT ON</span>
                <span className="text-xs font-bold">Google Play</span>
              </div>
            </div>
          </div>
          
          <h4 className="font-bold text-gray-900 mb-4">Uzum v sotssetyakh</h4>
          <div className="flex gap-4">
            {['Instagram', 'Telegram', 'Facebook', 'YouTube'].map(social => (
              <div key={social} className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center cursor-pointer hover:bg-gray-300 transition-colors">
                <span className="text-[10px] font-bold">{social[0]}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-200 text-center text-xs text-gray-400">
        &copy; 2024 Handmade Market. Barcha huquqlar himoyalangan.
      </div>
    </footer>
  );
};

export default Footer;
