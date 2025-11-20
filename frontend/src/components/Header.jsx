import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Логотип */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <span className="text-2xl font-bold text-indigo-600 tracking-wide">
              Ансар<span className="text-gray-800">Тайп</span>
            </span>
          </Link>

          {/* Навигация (Десктоп) */}
          <nav className="hidden md:flex space-x-8">
            {['Главная', 'Новости', 'Учителя', 'Ученики'].map((item, index) => {
              const path = item === 'Главная' ? '/' : `/${item.toLowerCase() === 'новости' ? 'news' : item.toLowerCase() === 'учителя' ? 'teachers' : 'students'}`;
              return (
                <Link
                  key={index}
                  to={path}
                  className="text-gray-600 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 uppercase tracking-wider"
                >
                  {item}
                </Link>
              )
            })}
          </nav>

          {/* Кнопка контактов (или войти) */}
          <div className="hidden md:flex items-center">
             <button className="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 transition shadow-lg transform hover:-translate-y-0.5">
               Войти
             </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;