import React from 'react';
import { Trash2 } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <Trash2 size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-800 tracking-tight">
              Smart Trash Monitor
            </h1>
            <p className="text-xs text-gray-500 font-medium">
              Sistem Monitoring Limbah Terpadu
            </p>
          </div>
        </div>

        <div className="text-right hidden md:block">
          <div className="text-sm font-semibold text-gray-700">
            {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
          <div className="text-xs text-gray-400">
            Dashboard Admin
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;