import React from 'react';
import { X, Clock, User, Calendar, Tag } from 'lucide-react';
import { KnowledgeArticle } from '../types';
import { useLanguage, useTranslation } from '../contexts/LanguageContext';

interface ArticleModalProps {
  article: KnowledgeArticle | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, isOpen, onClose }) => {
  const { language } = useLanguage();
  const { t } = useTranslation();

  if (!isOpen || !article) return null;

  const title = language === 'ja' ? article.titleJa : article.title;
  const content = language === 'ja' ? article.contentJa : article.content;
  
  const estimateReadTime = (content: string): number => {
    const wordsPerMinute = language === 'ja' ? 400 : 250;
    const wordCount = content.split(' ').length;
    return Math.ceil(wordCount / wordsPerMinute);
  };

  const formatContent = (content: string) => {
    return content.split('\n').map((paragraph, index) => {
      if (paragraph.startsWith('# ')) {
        return (
          <h1 key={index} className="text-3xl font-bold text-gray-900 mb-6 mt-8 first:mt-0">
            {paragraph.replace('# ', '')}
          </h1>
        );
      }
      if (paragraph.startsWith('## ')) {
        return (
          <h2 key={index} className="text-2xl font-semibold text-gray-800 mb-4 mt-6">
            {paragraph.replace('## ', '')}
          </h2>
        );
      }
      if (paragraph.startsWith('### ')) {
        return (
          <h3 key={index} className="text-xl font-semibold text-gray-800 mb-3 mt-4">
            {paragraph.replace('### ', '')}
          </h3>
        );
      }
      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
        return (
          <p key={index} className="font-semibold text-gray-900 mb-2">
            {paragraph.replace(/\*\*/g, '')}
          </p>
        );
      }
      if (paragraph.startsWith('- ')) {
        return (
          <li key={index} className="text-gray-700 mb-1 ml-4">
            {paragraph.replace('- ', '')}
          </li>
        );
      }
      if (paragraph.trim() === '') {
        return <div key={index} className="mb-2" />;
      }
      return (
        <p key={index} className="text-gray-700 mb-4 leading-relaxed">
          {paragraph}
        </p>
      );
    });
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-screen items-center justify-center p-4">
        {/* Backdrop */}
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
          onClick={onClose}
        />
        
        {/* Modal */}
        <div className="relative bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
          {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                {article.category}
              </span>
              <div className="flex items-center text-sm text-gray-500 space-x-4">
                <div className="flex items-center space-x-1">
                  <Clock size={14} />
                  <span>{estimateReadTime(content)} {t('article.readTime')}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Calendar size={14} />
                  <span>{article.publishedAt.toLocaleDateString()}</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>
          
          {/* Content */}
          <div className="overflow-y-auto max-h-[calc(90vh-80px)]">
            <div className="px-6 py-8">
              <h1 className="text-3xl font-bold text-gray-900 mb-4">
                {title}
              </h1>
              
              <div className="flex items-center space-x-4 mb-6 text-sm text-gray-600">
                <div className="flex items-center space-x-1">
                  <User size={16} />
                  <span>{t('article.author')} {article.author}</span>
                </div>
              </div>
              
              {article.tags.length > 0 && (
                <div className="mb-8">
                  <div className="flex items-center flex-wrap gap-2">
                    <Tag size={16} className="text-gray-400" />
                    {article.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              
              <div className="prose prose-lg max-w-none">
                {formatContent(content)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};