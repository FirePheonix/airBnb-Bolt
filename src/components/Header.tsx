import React, { useState } from 'react';
import { Menu, Search, Globe, User } from 'lucide-react';
import { SearchBar } from './SearchBar';
import { LoginModal } from './LoginModal';

interface HeaderProps {
  onSearch: (filters: any) => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [user, setUser] = useState<any>(null);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-[#FF5A5F] cursor-pointer">
                  airbnb
                </h1>
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:block flex-1 max-w-2xl mx-8">
              <SearchBar onSearch={onSearch} />
            </div>

            {/* Right Menu */}
            <div className="flex items-center space-x-4">
              <button className="hidden md:block text-sm font-medium text-gray-700 hover:text-gray-900 px-3 py-2 rounded-full hover:bg-gray-100 transition-colors">
                Become a Host
              </button>
              
              <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
                <Globe className="w-5 h-5 text-gray-600" />
              </button>

              <div className="relative">
                <button
                  onClick={() => setShowLoginModal(true)}
                  className="flex items-center space-x-2 border border-gray-300 rounded-full px-4 py-2 hover:shadow-md transition-shadow"
                >
                  <Menu className="w-4 h-4 text-gray-600" />
                  <User className="w-6 h-6 text-gray-600 bg-gray-200 rounded-full p-1" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Search */}
          <div className="md:hidden pb-4">
            <SearchBar onSearch={onSearch} />
          </div>
        </div>
      </header>

      <LoginModal 
        isOpen={showLoginModal}
        onClose={() => setShowLoginModal(false)}
        onLogin={setUser}
      />
    </>
  );
};