import React, { useState } from 'react';
import { Plus, Edit, Trash2, Save, X, Eye, Globe, Loader, ArrowLeft, Search } from 'lucide-react';
import { KnowledgeArticle } from '../types';
import { useLanguage, useTranslation } from '../contexts/LanguageContext';
import { translationService } from '../services/translationService';

interface AdminPanelProps {
  articles: KnowledgeArticle[];
  onAddArticle: (article: Omit<KnowledgeArticle, 'id' | 'publishedAt'>) => void;
  onUpdateArticle: (id: string, article: Partial<KnowledgeArticle>) => void;
  onDeleteArticle: (id: string) => void;
  onClose: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  articles,
  onAddArticle,
  onUpdateArticle,
  onDeleteArticle,
  onClose
}) => {
  const { language } = useLanguage();
  const { t } = useTranslation();
  const [isAddingArticle, setIsAddingArticle] = useState(false);
  const [editingArticle, setEditingArticle] = useState<string | null>(null);
  const [previewArticle, setPreviewArticle] = useState<KnowledgeArticle | null>(null);
  const [isTranslating, setIsTranslating] = useState(false);
  const [inputLanguage, setInputLanguage] = useState<'en' | 'ja'>('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    summary: '',
    content: '',
    category: '',
    tags: '',
    author: ''
  });

  const categories = [
    'Research',
    'Design',
    'Accessibility',
    'Information Architecture',
    'Prototyping',
    'Testing',
    'Strategy',
    'Psychology',
    'Tools',
    'Process'
  ];

  const resetForm = () => {
    setFormData({
      title: '',
      summary: '',
      content: '',
      category: '',
      tags: '',
      author: ''
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    console.log('=== FORM SUBMISSION STARTED ===');
    console.log('Form data:', formData);
    console.log('Environment check:');
    console.log('- VITE_OPENAI_API_KEY exists:', !!import.meta.env.VITE_OPENAI_API_KEY);
    console.log('- API key value:', import.meta.env.VITE_OPENAI_API_KEY?.substring(0, 15) + '...');
    console.log('- API key starts with sk-:', import.meta.env.VITE_OPENAI_API_KEY?.startsWith('sk-'));
    
    // Basic validation - don't block with alert
    const missingFields = [];
    if (!formData.title.trim()) missingFields.push('title');
    if (!formData.summary.trim()) missingFields.push('summary');
    if (!formData.content.trim()) missingFields.push('content');
    if (!formData.category) missingFields.push('category');
    if (!formData.author.trim()) missingFields.push('author');
    
    if (missingFields.length > 0) {
      console.error('Missing required fields:', missingFields);
      setIsTranslating(false);
      return;
    }
    
    setIsTranslating(true);
    
    try {
      console.log('Input language:', inputLanguage);
      
      let englishVersion, japaneseVersion;
      
      if (inputLanguage === 'en') {
        console.log('✓ Input is English - translating to Japanese');
        englishVersion = {
          title: formData.title,
          summary: formData.summary,
          content: formData.content
        };
        console.log('📝 Starting Japanese translation...');
        console.log('📝 Content to translate:', {
          titleLength: englishVersion.title.length,
          summaryLength: englishVersion.summary.length,
          contentLength: englishVersion.content.length
        });
        japaneseVersion = await translationService.translateToJapanese(englishVersion);
        console.log('✅ Japanese translation completed:', {
          title: japaneseVersion.title.substring(0, 50) + '...',
          summary: japaneseVersion.summary.substring(0, 50) + '...'
        });
      } else {
        console.log('✓ Input is Japanese - translating to English');
        japaneseVersion = {
          title: formData.title,
          summary: formData.summary,
          content: formData.content
        };
        console.log('📝 Starting English translation...');
        englishVersion = await translationService.translateToEnglish(japaneseVersion);
        console.log('✅ English translation completed:', {
          title: englishVersion.title.substring(0, 50) + '...',
          summary: englishVersion.summary.substring(0, 50) + '...'
        });
      }
      
      const articleData = {
        title: englishVersion.title,
        titleJa: japaneseVersion.title,
        summary: englishVersion.summary,
        summaryJa: japaneseVersion.summary,
        content: englishVersion.content,
        contentJa: japaneseVersion.content,
        category: formData.category,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag),
        author: formData.author
      };

      console.log('📄 English title:', articleData.title);
      console.log('📄 Japanese title:', articleData.titleJa);

      if (editingArticle) {
        console.log('💾 Updating article...');
        onUpdateArticle(editingArticle, articleData);
        setEditingArticle(null);
      } else {
        console.log('💾 Adding article...');
        onAddArticle(articleData);
        setIsAddingArticle(false);
      }
      
      resetForm();
      console.log('✅ Article saved successfully!');
      
    } catch (error) {
      console.error('❌ Error creating article:', error?.message || 'Unknown error');
      console.error('Full error:', error);
      
      // Show user-friendly error message
      if (error?.message?.includes('OpenAI API key')) {
        alert('Invalid OpenAI API key. Please get a valid API key from https://platform.openai.com/account/api-keys and update your .env file.');
      } else if (error?.message?.includes('401')) {
        alert('OpenAI API key is invalid or expired. Please get a new API key from https://platform.openai.com/account/api-keys and update your .env file.');
      } else {
        alert('Translation failed: ' + (error?.message || 'Unknown error'));
      }
      
      // Don't save the article if translation fails
      return;
    } finally {
      setIsTranslating(false);
    }
  };

  const handleEdit = (article: KnowledgeArticle) => {
    // When editing, show the content in the user's preferred language
    const isJapanese = language === 'ja';
    setFormData({
      title: isJapanese ? article.titleJa : article.title,
      summary: isJapanese ? article.summaryJa : article.summary,
      content: isJapanese ? article.contentJa : article.content,
      category: article.category,
      tags: article.tags.join(', '),
      author: article.author
    });
    setInputLanguage(isJapanese ? 'ja' : 'en');
    setEditingArticle(article.id);
    setIsAddingArticle(false);
  };

  const handleCancel = () => {
    setIsAddingArticle(false);
    setEditingArticle(null);
    setInputLanguage('en');
    resetForm();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Filter articles based on search query
  const filteredArticles = articles.filter(article => {
    if (!searchQuery.trim()) return true;
    
    const searchTerm = searchQuery.toLowerCase();
    
    // Search both English and Japanese content regardless of current language
    const titleEn = article.title.toLowerCase();
    const titleJa = article.titleJa.toLowerCase();
    const summaryEn = article.summary.toLowerCase();
    const summaryJa = article.summaryJa.toLowerCase();
    const contentEn = article.content.toLowerCase();
    const contentJa = article.contentJa.toLowerCase();
    
    return (
      titleEn.includes(searchTerm) ||
      titleJa.includes(searchTerm) ||
      summaryEn.includes(searchTerm) ||
      summaryJa.includes(searchTerm) ||
      contentEn.includes(searchTerm) ||
      contentJa.includes(searchTerm) ||
      article.category.toLowerCase().includes(searchTerm) ||
      article.author.toLowerCase().includes(searchTerm) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  });

  return (
    <div className="max-w-7xl mx-auto p-6">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-4">
              <button
                onClick={onClose}
                className="flex items-center px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
                title="Back to main view"
              >
                <ArrowLeft size={20} className="mr-2" />
                Back
              </button>
              <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
            </div>
            <p className="text-gray-600 mt-2">Manage UX knowledge base articles</p>
          </div>
          <button
            onClick={() => setIsAddingArticle(true)}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus size={20} className="mr-2" />
            Add Article
          </button>
        </div>
      </div>

      {/* Article Form */}
      {(isAddingArticle || editingArticle) && (
        <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              {editingArticle ? 'Edit Article' : 'Add New Article'}
            </h2>
            <div className="flex items-center space-x-4">
              {/* Language Selector */}
              <div className="flex items-center space-x-2">
                <Globe size={16} className="text-gray-500" />
                <select
                  value={inputLanguage}
                  onChange={(e) => setInputLanguage(e.target.value as 'en' | 'ja')}
                  className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="en">English</option>
                  <option value="ja">日本語</option>
                </select>
              </div>
              <button
                onClick={handleCancel}
                className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="mb-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>🤖 AI Translation:</strong> Write your article in {inputLanguage === 'en' ? 'English' : 'Japanese'} and it will be automatically translated to {inputLanguage === 'en' ? 'Japanese' : 'English'} using {import.meta.env.VITE_OPENAI_API_KEY ? 'OpenAI GPT-4' : 'mock translation'}.
              {!import.meta.env.VITE_OPENAI_API_KEY ? (
                <div className="mt-2 text-xs text-blue-600">
                  💡 Add VITE_OPENAI_API_KEY to your .env file for professional AI translation
                </div>
              ) : (
                <div className="mt-2 text-xs text-green-600">
                  ✅ OpenAI API Key detected (Key: {import.meta.env.VITE_OPENAI_API_KEY?.substring(0, 10)}...) - AI translation enabled
                </div>
              )}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title ({inputLanguage === 'en' ? 'English' : 'Japanese'}) *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={inputLanguage === 'en' ? 'Enter article title in English' : '記事のタイトルを日本語で入力'}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Category */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category *
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a category</option>
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Author */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Author *
                </label>
                <input
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Author name"
                />
              </div>
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tags (comma-separated)
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="tag1, tag2, tag3"
              />
            </div>

            {/* Summary */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Summary ({inputLanguage === 'en' ? 'English' : 'Japanese'}) *
              </label>
              <textarea
                name="summary"
                value={formData.summary}
                onChange={handleInputChange}
                required
                rows={4}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder={inputLanguage === 'en' ? 'Brief summary of the article in English' : '記事の概要を日本語で入力'}
              />
            </div>

            {/* Content */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content ({inputLanguage === 'en' ? 'English' : 'Japanese'}) *
              </label>
              <textarea
                name="content"
                value={formData.content}
                onChange={handleInputChange}
                required
                rows={12}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono text-sm"
                placeholder={inputLanguage === 'en' ? 'Full article content in English (supports Markdown formatting)' : '記事の全文を日本語で入力（Markdown形式対応）'}
              />
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={handleCancel}
                className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isTranslating}
                className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {isTranslating ? (
                  <>
                    <Loader size={16} className="mr-2 animate-spin" />
                    Translating & Saving...
                  </>
                ) : (
                  <>
                    <Save size={16} className="mr-2" />
                    {editingArticle ? 'Update Article' : 'Add Article'}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Articles List */}
      <div className="bg-white rounded-lg shadow-lg">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">
              Articles ({filteredArticles.length} of {articles.length})
            </h2>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-64 pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Search articles..."
              />
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Author
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Published
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredArticles.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-gray-500">
                    {searchQuery ? 'No articles match your search.' : 'No articles found.'}
                  </td>
                </tr>
              ) : (
                filteredArticles.map((article) => (
                <tr key={article.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900 line-clamp-1">
                        {language === 'ja' ? article.titleJa : article.title}
                      </div>
                      <div className="text-sm text-gray-500 line-clamp-2 mt-1">
                        {language === 'ja' ? article.summaryJa : article.summary}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {article.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-900">
                    {article.author}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {article.publishedAt.toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => setPreviewArticle(article)}
                        className="p-1 text-gray-400 hover:text-blue-600 rounded"
                        title="Preview"
                      >
                        <Eye size={16} />
                      </button>
                      <button
                        onClick={() => handleEdit(article)}
                        className="p-1 text-gray-400 hover:text-blue-600 rounded"
                        title="Edit"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to delete this article?')) {
                            onDeleteArticle(article.id);
                          }
                        }}
                        className="p-1 text-gray-400 hover:text-red-600 rounded"
                        title="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Preview Modal */}
      {previewArticle && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-screen items-center justify-center p-4">
            <div 
              className="fixed inset-0 bg-black bg-opacity-50 transition-opacity"
              onClick={() => setPreviewArticle(null)}
            />
            
            <div className="relative bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900">Article Preview</h2>
                <button
                  onClick={() => setPreviewArticle(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
              
              <div className="overflow-y-auto max-h-[calc(90vh-80px)] p-6">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  {language === 'ja' ? previewArticle.titleJa : previewArticle.title}
                </h1>
                <div className="prose prose-lg max-w-none">
                  <p className="text-gray-600 text-lg mb-6">
                    {language === 'ja' ? previewArticle.summaryJa : previewArticle.summary}
                  </p>
                  <div className="whitespace-pre-wrap">
                    {language === 'ja' ? previewArticle.contentJa : previewArticle.content}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};