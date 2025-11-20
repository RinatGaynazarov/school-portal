import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Teachers from './pages/Teachers';
import Students from './pages/Students';
import NewsPage from './pages/NewsPage';


// Заглушки для остальных страниц пока оставим
const NewsPagee = () => <div className="p-10 text-center text-2xl">Страница Новостей (В разработке)</div>;
const TeachersPage = () => <div className="p-10 text-center text-2xl">Наши Учителя (В разработке)</div>;
const StudentsPage = () => <div className="p-10 text-center text-2xl">Наши Ученики (В разработке)</div>;

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50 font-sans text-gray-900 flex flex-col">
        <Header />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/students" element={<Students />} />
          </Routes>
        </main>

        <footer className="bg-gray-900 text-white py-8 text-center">
          <div className="max-w-7xl mx-auto px-4">
            <p className="text-gray-400">© 2025 School Portal. Разработано на Django + React.</p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;