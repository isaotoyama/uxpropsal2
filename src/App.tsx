import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { SearchResults } from './components/SearchResults';
import { ArticleModal } from './components/ArticleModal';
import { AuthModal } from './components/AuthModal';
import { AdminPanel } from './components/AdminPanel';
import { UserManagement } from './components/UserManagement';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LanguageProvider, useTranslation, useLanguage } from './contexts/LanguageContext';
import { KnowledgeArticle, SearchHistoryItem, User } from './types';
import { mockArticles as initialMockArticles, searchArticles } from './data/mockData';

function AppContent() {
  const { user, updateUser } = useAuth();
  const { t } = useTranslation();
  const { language } = useLanguage();
  
  // Helper function to get initial users
  const getInitialUsers = (): User[] => [
    {
      id: '1',
      name: 'Admin User',
      email: 'admin@uxknowledge.com',
      language: 'en',
      role: 'admin',
      searchHistory: []
    },
    {
      id: '2',
      name: 'John Doe',
      email: 'john@example.com',
      language: 'en',
      role: 'user',
      searchHistory: []
    },
    {
      id: '3',
      name: '田中太郎',
      email: 'tanaka@example.jp',
      language: 'ja',
      role: 'user',
      searchHistory: []
    }
  ];

  const [searchQuery, setSearchQuery] = useState('');
  const [allArticles, setAllArticles] = useState<KnowledgeArticle[]>(() => {
    // Load articles from localStorage, fallback to initial mock data
    const savedArticles = localStorage.getItem('knowledgeBaseArticles');
    if (savedArticles) {
      try {
        const parsed = JSON.parse(savedArticles);
        // Convert date strings back to Date objects
        return parsed.map((article: any) => ({
          ...article,
          publishedAt: new Date(article.publishedAt)
        }));
      } catch (error) {
        console.error('Error loading saved articles:', error);
        return initialMockArticles;
      }
    }
    return initialMockArticles;
  });
  const [displayedArticles, setDisplayedArticles] = useState<KnowledgeArticle[]>(initialMockArticles);
  const [loading, setLoading] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState<KnowledgeArticle | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showUserManagement, setShowUserManagement] = useState(false);
  const [mockUsers, setMockUsers] = useState<User[]>(() => {
    // Load users from localStorage, fallback to initial mock data
    const savedUsers = localStorage.getItem('knowledgeBaseUsers');
    if (savedUsers) {
      try {
        const parsed = JSON.parse(savedUsers);
        // Convert date strings back to Date objects in search history
        return parsed.map((user: any) => ({
          ...user,
          searchHistory: user.searchHistory.map((item: any) => ({
            ...item,
            timestamp: new Date(item.timestamp)
          }))
        }));
      } catch (error) {
        console.error('Error loading saved users:', error);
        return getInitialUsers();
      }
    }
    return getInitialUsers();
  });

  // Save articles to localStorage whenever allArticles changes
  useEffect(() => {
    localStorage.setItem('knowledgeBaseArticles', JSON.stringify(allArticles));
  }, [allArticles]);

  // Save users to localStorage whenever mockUsers changes
  useEffect(() => {
    localStorage.setItem('knowledgeBaseUsers', JSON.stringify(mockUsers));
  }, [mockUsers]);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      setDisplayedArticles(allArticles);
      return;
    }

    setLoading(true);
    try {
      // Use the searchArticles function from mockData
      const results = await searchArticles(query, language);
      setDisplayedArticles(results);
      
      // Add to search history if user is logged in
      if (user && query.trim()) {
        const historyItem: SearchHistoryItem = {
          id: Date.now().toString(),
          query: query.trim(),
          language: language,
          timestamp: new Date(),
          resultsCount: results.length
        };
        
        const updatedHistory = [historyItem, ...user.searchHistory].slice(0, 3);
        updateUser({ searchHistory: updatedHistory });
      }
    } catch (error) {
      console.error('Search error:', error);
      setDisplayedArticles([]);
    } finally {
      setLoading(false);
    }
  };

  const handleArticleClick = (article: KnowledgeArticle) => {
    setSelectedArticle(article);
  };

  const handleHistoryClick = (query: string) => {
    handleSearch(query);
    setIsSidebarOpen(false);
  };

  const handleAuthClick = () => {
    setIsAuthModalOpen(true);
    setIsSidebarOpen(false);
  };

  const handleAdminClick = () => {
    setShowAdminPanel(!showAdminPanel);
    setShowUserManagement(false);
    setIsSidebarOpen(false);
  };

  const handleUserManagementClick = () => {
    setShowUserManagement(!showUserManagement);
    setShowAdminPanel(false);
    setIsSidebarOpen(false);
  };

  const handleAddArticle = (articleData: Omit<KnowledgeArticle, 'id' | 'publishedAt'>) => {
    const newArticle: KnowledgeArticle = {
      ...articleData,
      id: Date.now().toString(),
      publishedAt: new Date()
    };
    const updatedArticles = [newArticle, ...allArticles];
    setAllArticles(updatedArticles);
    if (!searchQuery) {
      setDisplayedArticles(updatedArticles);
    }
  };

  const handleUpdateArticle = (id: string, updates: Partial<KnowledgeArticle>) => {
    const updatedArticles = allArticles.map(article =>
      article.id === id ? { ...article, ...updates } : article
    );
    setAllArticles(updatedArticles);
    if (!searchQuery) {
      setDisplayedArticles(updatedArticles);
    }
  };

  const handleDeleteArticle = (id: string) => {
    const updatedArticles = allArticles.filter(article => article.id !== id);
    setAllArticles(updatedArticles);
    if (!searchQuery) {
      setDisplayedArticles(updatedArticles);
    }
  };

  const handleAddUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      ...userData,
      id: Date.now().toString()
    };
    setMockUsers([...mockUsers, newUser]);
  };

  const handleUpdateUser = (id: string, updates: Partial<User>) => {
    setMockUsers(mockUsers.map(user =>
      user.id === id ? { ...user, ...updates } : user
    ));
  };

  const handleDeleteUser = (id: string) => {
    setMockUsers(mockUsers.filter(user => user.id !== id));
  };

  // Initialize with featured articles on first load
  useEffect(() => {
    setDisplayedArticles(allArticles);
  }, [allArticles]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onSearch={handleSearch}
        searchQuery={searchQuery}
        onMenuToggle={() => setIsSidebarOpen(!isSidebarOpen)}
        onAdminClick={user?.role === 'admin' ? handleAdminClick : undefined}
        onUserManagementClick={user?.role === 'admin' ? handleUserManagementClick : undefined}
      />
      
      <div className="max-w-7xl mx-auto flex">
        {/* Sidebar - responsive */}
        <Sidebar
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onAuthClick={handleAuthClick}
          onAuthClick={handleAuthClick}
          searchHistory={user?.searchHistory || []}
          onHistoryClick={handleHistoryClick}
        />
        
        {/* Main content */}
        <main className="flex-1 p-6 md:ml-80">
          {showUserManagement && user?.role === 'admin' ? (
            <UserManagement
              users={mockUsers}
              onAddUser={handleAddUser}
              onUpdateUser={handleUpdateUser}
              onDeleteUser={handleDeleteUser}
            />
          ) : showAdminPanel && user?.role === 'admin' ? (
            <AdminPanel
              articles={allArticles}
              onAddArticle={handleAddArticle}
              onUpdateArticle={handleUpdateArticle}
              onDeleteArticle={handleDeleteArticle}
              onClose={() => setShowAdminPanel(false)}
            />
          ) : (
            <>
              {!searchQuery && (
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-2">
                    {t('home.featuredArticles')}
                  </h2>
                  <p className="text-gray-600 mb-6">
                    Discover the latest insights and best practices in UX design
                  </p>
                </div>
              )}
              
              <SearchResults
                articles={displayedArticles}
                loading={loading}
                searchQuery={searchQuery}
                onArticleClick={handleArticleClick}
              />
            </>
          )}
        </main>
      </div>

      {/* Modals */}
      <ArticleModal
        article={selectedArticle}
        isOpen={!!selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />
      
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
      />
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </AuthProvider>
  );
}

export default App;