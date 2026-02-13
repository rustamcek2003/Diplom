
import React from 'react';
import { NAV_ITEMS } from '../constants';
import { XIcon } from './Icons';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const MobileMenu: React.FC<MobileMenuProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/50 z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />
      
      {/* Sidebar */}
      <div 
        className={`fixed left-0 top-0 bottom-0 w-[80%] max-w-[300px] bg-white z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="p-4 border-b border-gray-100 flex items-center justify-between">
          <span className="text-xl font-bold text-[#FF6B00]">Menu</span>
          <button onClick={onClose} className="p-2 text-gray-500">
            <XIcon />
          </button>
        </div>
        
        <div className="py-4">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="block px-6 py-4 text-base font-medium text-gray-800 hover:bg-gray-50 hover:text-[#FF6B00] border-b border-gray-50"
              onClick={onClose}
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default MobileMenu;
