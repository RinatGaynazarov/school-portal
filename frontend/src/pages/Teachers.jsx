import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DJANGO_URL = 'http://127.0.0.1:8000';

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const response = await axios.get(`${DJANGO_URL}/api/teachers/`);
        setTeachers(response.data);
      } catch (error) {
        console.error("Ошибка:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/400x500?text=No+Photo"; // 400x500 для портрета
    if (imagePath.startsWith('http')) return imagePath;
    return `${DJANGO_URL}${imagePath}`;
  };

  if (loading) return <div className="text-center py-20 text-gray-500">Загрузка...</div>;

  return (
    <div className="animate-fade-in bg-gray-50 min-h-screen pb-20">
      
      {/* --- ЗАГОЛОВОК (Стал меньше и аккуратнее) --- */}
      <div className="bg-white border-b border-gray-100 py-12 text-center">
        <h1 className="text-3xl font-bold text-gray-800 tracking-tight mb-2">Педагогический состав</h1>
        <p className="text-gray-500 max-w-xl mx-auto text-sm">
          Наши наставники и профессионалы
        </p>
      </div>

      {/* --- СЕТКА УЧИТЕЛЕЙ --- */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
          {teachers.map((teacher) => (
            <div 
              key={teacher.id} 
              className="bg-white rounded-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300 group relative"
            >
              {/* Фото (Портретный формат aspect-[3/4]) */}
              <div className="aspect-[3/4] w-full overflow-hidden bg-gray-100 relative">
                 <img 
                   src={getImageUrl(teacher.image)} 
                   alt={teacher.last_name} 
                   className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale-[20%] group-hover:grayscale-0"
                 />
                 {/* Затемнение снизу для читаемости имени, если оно будет на фото */}
                 <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>

              {/* Информация */}
              <div className="p-4 text-center relative">
                {/* Декоративная линия, которая становится цветной при наведении */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gray-100 group-hover:bg-indigo-500 transition-colors duration-300"></div>
                
                <h3 className="text-lg font-semibold text-gray-800 mt-2">
                  {teacher.first_name} {teacher.last_name}
                </h3>
                <p className="text-xs text-indigo-500 uppercase tracking-wider font-medium mt-1">
                  Учитель
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Teachers;