import React from 'react';
import { KnowledgeArticle } from '../types';
import { useLanguage, useTranslation } from '../contexts/LanguageContext';
import { Clock, User, Tag } from 'lucide-react';

interface SearchResultsProps {
  articles: KnowledgeArticle[];
  loading: boolean;
  searchQuery: string;
  onArticleClick: (article: KnowledgeArticle) => void;
}

export const SearchResults: React.FC<SearchResultsProps> = ({
  articles,
  loading,
  searchQuery,
  onArticleClick
}) => {
  const { language } = useLanguage();
  const { t } = useTranslation();

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="flex items-center space-x-2 text-gray-600">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <span>{t('common.loading')}</span>
        </div>
      </div>
    );
  }

  if (!searchQuery && articles.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">
          <p className="text-lg font-medium mb-2">{t('home.subtitle')}</p>
          <p className="text-sm">Start typing to search for UX knowledge and insights.</p>
        </div>
      </div>
    );
  }

  if (searchQuery && articles.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-500">
          <p className="text-lg font-medium mb-2">{t('search.noResults')}</p>
          <p className="text-sm">Try adjusting your search terms or browse our featured articles below.</p>
        </div>
      </div>
    );
  }

  const estimateReadTime = (content: string): number => {
    const wordsPerMinute = language === 'ja' ? 400 : 250; // Japanese readers typically read fewer WPM
    const wordCount = content.split(' ').length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  return (
    <div className="space-y-6">
      {searchQuery && (
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            {t('search.results')} ({articles.length})
          </h2>
        </div>
      )}
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => {
          const title = language === 'ja' ? article.titleJa : article.title;
          const summary = language === 'ja' ? article.summaryJa : article.summary;
          const content = language === 'ja' ? article.contentJa : article.content;
          const readTime = estimateReadTime(content);

          return (
            <div
              key={article.id}
              onClick={() => onArticleClick(article)}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer border border-gray-100 hover:border-blue-200 group"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {article.category}
                  </span>
                  {article.relevanceScore && (
                    <div className="text-xs text-gray-500">
                      {Math.round(article.relevanceScore * 10)}% match
                    </div>
                  )}
                </div>
                
                <h3 className="text-lg font-semibold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors line-clamp-2">
                  {title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {summary}
                </p>
                
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <User size={12} />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Clock size={12} />
                    <span>{readTime} {t('article.readTime')}</span>
                  </div>
                </div>
                
                {article.tags.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center flex-wrap gap-1">
                      <Tag size={12} className="text-gray-400" />
                      {article.tags.slice(0, 3).map((tag, index) => (
                        <span
                          key={index}
                          className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                      {article.tags.length > 3 && (
                        <span className="text-xs text-gray-400">+{article.tags.length - 3}</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};