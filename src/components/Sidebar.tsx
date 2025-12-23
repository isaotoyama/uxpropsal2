import React from 'react';
import { Search, History, User, BookOpen, X, Menu } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTranslation } from '../contexts/LanguageContext';
import { SearchHistoryItem } from '../types';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthClick: () => void;
  searchHistory: SearchHistoryItem[];
  onHistoryClick: (query: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onClose, 
  onAuthClick, 
  searchHistory,
  onHistoryClick 
}) => {
  const { user } = useAuth();
  const { t } = useTranslation();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`
        fixed left-0 top-16 h-[calc(100vh-4rem)] w-80 bg-white shadow-lg transform transition-transform duration-300 ease-in-out z-50 md:z-auto
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:translate-x-0 md:shadow-none md:border-r md:border-gray-200
      `}>
        <div className="flex items-center justify-between p-4 border-b border-gray-200 md:hidden">
          <h2 className="text-lg font-semibold text-gray-900">{t('sidebar.menu')}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <div className="p-6">
          {/* User Section */}
          {user ? (
            <div className="mb-8">
              <div className="flex items-center space-x-3 p-3 bg-blue-50 rounded-lg">
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                    <User size={16} className="text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">{user.name}</p>
                  <p className="text-xs text-gray-600">{user.email}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-8">
              <button
                onClick={onAuthClick}
                className="w-full flex items-center justify-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
              >
                <User size={16} className="mr-2" />
                {t('nav.login')}
              </button>
            </div>
          )}

          {/* Search History */}
          {user && searchHistory.length > 0 && (
            <div className="mb-8">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
                <History size={16} className="mr-2" />
                {t('home.recentSearches')}
              </h3>
              <div className="space-y-2">
                {searchHistory.slice(0, 3).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onHistoryClick(item.query)}
                    className="w-full text-left p-3 text-sm text-gray-700 hover:bg-gray-50 rounded-lg border border-gray-100 transition-colors"
                  >
                    <div className="flex items-center space-x-2">
                      <Search size={14} className="text-gray-400" />
                      <span className="flex-1 truncate">{item.query}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">
                      {item.resultsCount} results • {new Date(item.timestamp).toLocaleDateString()}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center">
              <BookOpen size={16} className="mr-2" />
              {t('sidebar.categories')}
            </h3>
            <div className="space-y-1">
              {[
                { key: 'Research', label: t('category.research') },
                { key: 'Design', label: t('category.design') },
                { key: 'Accessibility', label: t('category.accessibility') },
                { key: 'Information Architecture', label: t('category.informationArchitecture') },
                { key: 'Prototyping', label: t('category.prototyping') }
              ].map((category) => (
                <button
                  key={category.key}
                  onClick={() => onHistoryClick(category.key.toLowerCase())}
                  className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};