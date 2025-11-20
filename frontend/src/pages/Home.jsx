// src/pages/Home.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Home = () => {
  const [schoolInfo, setSchoolInfo] = useState(null);
  const [latestNews, setLatestNews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // 1. Загружаем инфо о школе
        const infoResponse = await axios.get('http://127.0.0.1:8000/api/school-info/');
        // Берем первый объект из списка (предполагаем, что запись одна)
        if (infoResponse.data.length > 0) {
          setSchoolInfo(infoResponse.data[0]);
        }

        // 2. Загружаем новости (Django уже сортирует их по новизне)
        const newsResponse = await axios.get('http://127.0.0.1:8000/api/news/');
        // Берем только первые 3 новости для главной страницы
        setLatestNews(newsResponse.data.slice(0, 3));

      } catch (error) {
        console.error("Ошибка загрузки данных:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-indigo-600 text-xl">
        Загрузка данных школы...
      </div>
    );
  }

  return (
    <div className="animate-fade-in">

      {/* --- HERO СЕКЦИЯ (БАННЕР) --- */}
      <div className="relative bg-gray-900 text-white">
        {/* Фоновое изображение с затемнением */}
        <div className="absolute inset-0 overflow-hidden">
          {schoolInfo?.image && (
            <img
              src={schoolInfo.image}
              alt="School"
              className="w-full h-full object-cover opacity-40"
            />
          )}
        </div>

          {/* Внутри return в Home.jsx */}
          <div className="relative bg-gray-900 text-white h-[450px] flex items-center"> {/* <-- Высота 450px */}
              <div className="relative max-w-6xl mx-auto px-4 text-center md:text-left">
                  <h1 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 drop-shadow-lg">
                      {schoolInfo?.title || "Добро пожаловать"}
                  </h1>
                  <p className="text-lg md:text-xl text-gray-200 max-w-xl mb-8 font-light">
                      {schoolInfo?.description || "Современное образование для успешного будущего."}
                  </p>
                  {/* Кнопки чуть меньше: py-2 px-6 вместо py-3 px-8 */}
                  <div className="flex flex-col md:flex-row gap-3 justify-center md:justify-start">
                      <Link to="/news" className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2.5 rounded-md font-medium text-base transition shadow-md">
                        Новости
                      </Link>
                      <Link to="/teachers" className="bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 text-white px-6 py-2.5 rounded-md font-medium text-base transition">
                        Учителя
                      </Link>
                  </div>
              </div>
          </div>
      </div>

      {/* --- БЛОК КОНТАКТНОЙ ИНФО (Полоска) --- */}
      <div className="bg-indigo-900 text-white py-8">
         <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-around text-center gap-4">
             <div>
                 <span className="block text-gray-400 text-sm">Адрес</span>
                 <span className="text-lg font-medium">{schoolInfo?.address || "Адрес не указан"}</span>
             </div>
             <div>
                 <span className="block text-gray-400 text-sm">Телефон</span>
                 <span className="text-lg font-medium">{schoolInfo?.phone || "Нет телефона"}</span>
             </div>
             <div>
                 <span className="block text-gray-400 text-sm">Email</span>
                 <span className="text-lg font-medium">{schoolInfo?.email || "Нет email"}</span>
             </div>
         </div>
      </div>

      {/* --- СЕКЦИЯ ПОСЛЕДНИХ НОВОСТЕЙ --- */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-8">
           <h2 className="text-3xl font-bold text-gray-900">Последние новости</h2>
           <Link to="/news" className="text-indigo-600 font-medium hover:text-indigo-800">Смотреть все &rarr;</Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {latestNews.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col h-full">
              {/* Картинка новости */}
              <div className="h-48 overflow-hidden">
                {item.image ? (
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-500">Нет фото</div>
                )}
              </div>

              {/* Текст новости */}
              <div className="p-6 flex flex-col flex-grow">
                <div className="text-sm text-indigo-500 font-semibold mb-2">
                  {new Date(item.published_at).toLocaleDateString('ru-RU')}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3 flex-grow">
                  {item.content}
                </p>
                <Link to={`/news`} className="text-indigo-600 font-medium hover:underline mt-auto">
                  Читать подробнее
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Якорь для контактов (чтобы кнопка сверху работала) */}
      <div id="contacts"></div>
    </div>
  );
};

export default Home;