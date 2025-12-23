import React from 'react';
import { Search, User, LogOut, Menu, Settings, ChevronDown, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage, useTranslation } from '../contexts/LanguageContext';

interface HeaderProps {
  onSearch: (query: string) => void;
  searchQuery: string;
  onMenuToggle: () => void;
  onAuthClick: () => void;
  onAdminClick?: () => void;
  onUserManagementClick?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ 
  onSearch, 
  searchQuery, 
  onMenuToggle, 
  onAuthClick,
  onAdminClick,
  onUserManagementClick 
}) => {
  const { user, logout } = useAuth();
  const { language, setLanguage } = useLanguage();
  const { t } = useTranslation();
  const [showDropdown, setShowDropdown] = React.useState(false);

  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'ja' : 'en');
  };

  const handleDropdownClick = (action: () => void) => {
    action();
    setShowDropdown(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <button
              onClick={onMenuToggle}
              className="md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
            >
              <Menu size={20} />
            </button>
            <div className="flex-shrink-0 ml-2 md:ml-0">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t('home.title')}
              </h1>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg mx-4 md:mx-8">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearch(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                placeholder={t('search.placeholder')}
              />
            </div>
          </div>

          {/* User Controls */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={toggleLanguage}
              className="flex items-center p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
              title={t('nav.language')}
            >
              {language === 'en' ? (
                <span className="text-lg">🇺🇸</span>
              ) : (
                <span className="text-lg">🇯🇵</span>
              )}
              <span className="ml-2 text-sm font-medium hidden sm:inline">
                {language === 'en' ? 'English' : '日本語'}
              </span>
            </button>

            {user ? (
              <div className="flex items-center space-x-2 relative">
                {user.role === 'admin' ? (
                  <div className="relative">
                    <button
                      onClick={() => setShowDropdown(!showDropdown)}
                      className="flex items-center space-x-2 p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                      <User size={16} />
                      <span className="hidden md:inline font-medium">{user.name}</span>
                      <ChevronDown size={16} />
                    </button>
                    
                    {showDropdown && (
                      <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
                        <button
                          onClick={() => handleDropdownClick(onAdminClick!)}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                        >
                          <Settings size={16} />
                          <span>{t('dropdown.adminPanel')}</span>
                        </button>
                        <button
                          onClick={() => handleDropdownClick(onUserManagementClick!)}
                          className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                        >
                          <Users size={16} />
                          <span>{t('dropdown.userManagement')}</span>
                        </button>
                        <hr className="my-1" />
                        <button
                          onClick={() => handleDropdownClick(logout)}
                          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                        >
                          <LogOut size={16} />
                          <span>{t('nav.logout')}</span>
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <div className="flex items-center space-x-2 text-sm text-gray-700">
                      <User size={16} />
                      <span className="hidden md:inline font-medium">{user.name}</span>
                    </div>
                    <button
                      onClick={logout}
                      className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title={t('nav.logout')}
                    >
                      <LogOut size={20} />
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="text-sm font-medium text-blue-600 hover:text-blue-700"
              >
                {t('nav.login')}
              </button>
            )}
          </div>
        </div>
      </div>
      
      {/* Backdrop for dropdown */}
      {showDropdown && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowDropdown(false)}
        />
      )}
    </header>
  );
};