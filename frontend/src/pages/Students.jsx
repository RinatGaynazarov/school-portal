// src/pages/Students.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DJANGO_URL = 'http://127.0.0.1:8000';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeClass, setActiveClass] = useState('Все'); // Выбранный класс

  // Загружаем данные
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const response = await axios.get(`${DJANGO_URL}/api/students/`);
        setStudents(response.data);
        setFilteredStudents(response.data); // Сначала показываем всех
      } catch (error) {
        console.error("Ошибка при загрузке учеников:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  // Логика фильтрации при клике на кнопку класса
  const handleFilter = (cls) => {
    setActiveClass(cls);
    if (cls === 'Все') {
      setFilteredStudents(students);
    } else {
      setFilteredStudents(students.filter(student => student.clas === cls));
    }
  };

  // Получаем список уникальных классов для кнопок меню
  // Set убирает дубликаты, Array.from превращает обратно в массив, sort сортирует
  const uniqueClasses = ['Все', ...Array.from(new Set(students.map(s => s.clas))).filter(Boolean).sort()];

  // Хелпер для картинок
  const getImageUrl = (imagePath) => {
    if (!imagePath) return "https://via.placeholder.com/300x300?text=Student";
    if (imagePath.startsWith('http')) return imagePath;
    return `${DJANGO_URL}${imagePath}`;
  };

  if (loading) return <div className="text-center py-20 text-xl text-indigo-600">Загрузка списка учеников...</div>;

  return (
    <div className="animate-fade-in bg-gray-50 min-h-screen pb-20">

      {/* --- ЗАГОЛОВОК --- */}
      <div className="bg-white shadow-sm py-12 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
            Гордость нашей школы
          </h1>
          <p className="mt-4 text-lg text-gray-500">
            Наши талантливые и усердные ученики.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">

        {/* --- ФИЛЬТР ПО КЛАССАМ (Кнопки) --- */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {uniqueClasses.map((cls) => (
            <button
              key={cls}
              onClick={() => handleFilter(cls)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-200 shadow-sm border
                ${activeClass === cls
                  ? 'bg-indigo-600 text-white border-indigo-600 scale-105 shadow-md'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
                }`}
            >
              {cls === 'Все' ? 'Все классы' : `${cls} класс`}
            </button>
          ))}
        </div>

        {/* --- СПИСОК УЧЕНИКОВ --- */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {filteredStudents.map((student) => (
            <div
              key={student.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition-shadow duration-300 overflow-hidden text-center group"
            >
              {/* Фото */}
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden bg-gray-100">
                <img
                  src={getImageUrl(student.photo)} // Обрати внимание, в модели поле называется 'photo', а не 'image'
                  alt={`${student.first_name} ${student.last_name}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Инфо */}
              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-900 truncate">
                  {student.last_name} <br/> {student.first_name}
                </h3>
                <div className="mt-2 inline-block bg-indigo-100 text-indigo-800 text-xs px-2 py-1 rounded-full font-semibold">
                  {student.clas ? `${student.clas} Класс` : 'Класс не указан'}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Если список пуст */}
        {filteredStudents.length === 0 && (
          <div className="text-center py-20 text-gray-400 text-lg">
            В этом классе пока нет учеников.
          </div>
        )}

      </div>
    </div>
  );
};

export default Students;