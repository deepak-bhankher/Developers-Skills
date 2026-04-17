import { Link } from 'react-router-dom';
import { useTheme } from '../Pages/ThemeContext';

 function Navbar  () {
 const { theme, toggleTheme } = useTheme();
  return (
    <nav className="bg-gray-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="text-xl font-bold text-blue-400">
            <Link>My Website</Link>
          </div>
          <ul className="flex space-x-6 text-md font-medium">
            <li>
              <Link to="/" className="hover:text-blue-400 transition duration-200">Home</Link>
            </li>
            <li>
              <Link to="/Frontend" className="hover:text-blue-400 transition duration-200">Frontend</Link>
            </li>
            <li>
              <Link to="/Courses" className="hover:text-blue-400 transition duration-200">Courses</Link>
            </li>
            <li>
              <Link to="/Backend" className="hover:text-blue-400 transition duration-200">Backend</Link>
            </li> 
            <button
          onClick={toggleTheme}
          className="px-3 py-1 rounded bg-purple-600 text-white hover:bg-purple-700 transition"
        >
          {theme === "light" ? "🌙 Dark" : "☀️ Light"}
        </button>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
