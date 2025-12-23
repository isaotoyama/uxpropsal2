import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ja';

interface LanguageContextType {
  language: Language;
  setLanguage: (language: Language) => void;
  translations: Record<string, Record<Language, string>>;
}

const translations = {
  // Navigation
  'nav.search': { en: 'Search', ja: '検索' },
  'nav.articles': { en: 'Articles', ja: '記事' },
  'nav.history': { en: 'History', ja: '履歴' },
  'nav.profile': { en: 'Profile', ja: 'プロフィール' },
  'nav.logout': { en: 'Logout', ja: 'ログアウト' },
  'nav.login': { en: 'Login', ja: 'ログイン' },
  'nav.language': { en: 'Toggle Language', ja: '言語切替' },
  
  // Search
  'search.placeholder': { 
    en: 'Search UX knowledge... (e.g., "user research methods")', 
    ja: 'UXナレッジを検索... (例: "ユーザーリサーチ手法")' 
  },
  'search.button': { en: 'Search', ja: '検索' },
  'search.results': { en: 'Search Results', ja: '検索結果' },
  'search.noResults': { en: 'No results found', ja: '結果が見つかりません' },
  'search.suggestions': { en: 'Suggestions', ja: '候補' },
  
  // Authentication
  'auth.login': { en: 'Login', ja: 'ログイン' },
  'auth.register': { en: 'Register', ja: '新規登録' },
  'auth.name': { en: 'Name', ja: '名前' },
  'auth.email': { en: 'Email', ja: 'メールアドレス' },
  'auth.password': { en: 'Password', ja: 'パスワード' },
  'auth.language': { en: 'Language', ja: '言語' },
  'auth.switchToRegister': { en: 'Need an account? Register', ja: 'アカウントをお持ちでない方は新規登録' },
  'auth.switchToLogin': { en: 'Have an account? Login', ja: 'アカウントをお持ちの方はログイン' },
  
  // Articles
  'article.readTime': { en: 'min read', ja: '分で読める' },
  'article.author': { en: 'By', ja: '著者:' },
  'article.category': { en: 'Category', ja: 'カテゴリ' },
  'article.tags': { en: 'Tags', ja: 'タグ' },
  
  // Common
  'common.loading': { en: 'Loading...', ja: '読み込み中...' },
  'common.error': { en: 'An error occurred', ja: 'エラーが発生しました' },
  'common.save': { en: 'Save', ja: '保存' },
  'common.cancel': { en: 'Cancel', ja: 'キャンセル' },
  'common.close': { en: 'Close', ja: '閉じる' },
  
  // Admin
  'admin.panel': { en: 'Admin Panel', ja: '管理パネル' },
  'admin.addArticle': { en: 'Add Article', ja: '記事を追加' },
  'admin.editArticle': { en: 'Edit Article', ja: '記事を編集' },
  'admin.deleteArticle': { en: 'Delete Article', ja: '記事を削除' },
  
  // Home
  'home.title': { en: 'UX Knowledge Base', ja: 'UXナレッジベース' },
  'home.subtitle': { 
    en: 'Find UX solutions, research methods, and design insights', 
    ja: 'UXソリューション、リサーチ手法、デザインインサイトを見つけよう' 
  },
  'home.featuredArticles': { en: 'Featured Articles', ja: 'おすすめ記事' },
  'home.recentSearches': { en: 'Recent Searches', ja: '最近の検索' },
  
  // Categories
  'category.research': { en: 'Research', ja: 'リサーチ' },
  'category.design': { en: 'Design', ja: 'デザイン' },
  'category.accessibility': { en: 'Accessibility', ja: 'アクセシビリティ' },
  'category.informationArchitecture': { en: 'Information Architecture', ja: '情報アーキテクチャ' },
  'category.prototyping': { en: 'Prototyping', ja: 'プロトタイピング' },
  'category.testing': { en: 'Testing', ja: 'テスト' },
  'category.strategy': { en: 'Strategy', ja: '戦略' },
  'category.psychology': { en: 'Psychology', ja: '心理学' },
  'category.tools': { en: 'Tools', ja: 'ツール' },
  'category.process': { en: 'Process', ja: 'プロセス' },
  
  // Sidebar
  'sidebar.menu': { en: 'Menu', ja: 'メニュー' },
  'sidebar.categories': { en: 'Categories', ja: 'カテゴリ' },
  
  // User Management
  'user.management': { en: 'User Management', ja: 'ユーザー管理' },
  'user.profile': { en: 'Profile', ja: 'プロフィール' },
  'user.settings': { en: 'Settings', ja: '設定' },
  
  // Dropdown
  'dropdown.adminPanel': { en: 'Admin Panel', ja: '管理パネル' },
  'dropdown.userManagement': { en: 'User Management', ja: 'ユーザー管理' },
  'dropdown.profile': { en: 'Profile', ja: 'プロフィール' },
  'dropdown.settings': { en: 'Settings', ja: '設定' },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, translations }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (undefined === context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const useTranslation = () => {
  const { language, translations } = useLanguage();
  
  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };
  
  return { t };
};