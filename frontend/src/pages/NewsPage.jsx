import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DJANGO_URL = 'http://127.0.0.1:8000';

const NewsPage = () => {
  const [news, setNews] = useState([]);
  const [filteredNews, setFilteredNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get(`${DJANGO_URL}/api/news/`);
        setNews(response.data);
        setFilteredNews(response.data);
      } catch (error) {
        console.error("Ошибка загрузки новостей:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  // Логика поиска
  useEffect(() => {
    const results = news.filter(item =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredNews(results);
  }, [searchTerm, news]);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?q=80&w=2022&auto=format&fit=crop";
    if (imagePath.startsWith('http')) return imagePath;
    return `${DJANGO_URL}${imagePath}`;
  };

  if (loading) return <div className="text-center py-20 text-xl text-indigo-600">Загрузка новостей...</div>;

  return (
    <div className="animate-fade-in bg-gray-50 min-h-screen pb-20">

      {/* --- ЗАГОЛОВОК И ПОИСК --- */}
      <div className="bg-white shadow-sm py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <h1 className="text-3xl font-extrabold text-gray-900 text-center mb-8">
            Школьная жизнь
          </h1>

          {/* Поле поиска */}
          <div className="max-w-xl mx-auto relative">
            <input
              type="text"
              placeholder="Поиск новостей..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-full border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all shadow-sm"
            />
            <svg className="w-6 h-6 text-gray-400 absolute left-4 top-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* --- СПИСОК НОВОСТЕЙ --- */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="space-y-12">

          {filteredNews.map((item) => (
            <article
              key={item.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col md:flex-row"
            >
              {/* Картинка (слева на десктопе, сверху на мобильном) */}
              <div className="md:w-1/3 h-64 md:h-auto relative overflow-hidden">
                <img
                  src={getImageUrl(item.image)}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Контент */}
              <div className="p-8 md:w-2/3 flex flex-col justify-center">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs font-bold mr-3">
                    НОВОСТЬ
                  </span>
                  <span>{new Date(item.published_at).toLocaleDateString('ru-RU', {
                    year: 'numeric', month: 'long', day: 'numeric'
                  })}</span>
                </div>

                <h2 className="text-2xl font-bold text-gray-900 mb-4 hover:text-indigo-600 transition-colors cursor-pointer">
                  {item.title}
                </h2>

                <p className="text-gray-600 mb-6 line-clamp-3 md:line-clamp-4">
                  {item.content}
                </p>

                {/* Кнопка "Читать полностью" - пока просто заглушка или можно сделать разворачивание */}
                <button className="text-indigo-600 font-semibold hover:text-indigo-800 flex items-center group w-max">
                  Читать полностью
                  <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </button>
              </div>
            </article>
          ))}

        </div>

        {filteredNews.length === 0 && (
          <div className="text-center py-20 text-gray-500 text-lg">
            По вашему запросу ничего не найдено.
          </div>
        )}
      </div>
    </div>
  );
};

export default NewsPage;