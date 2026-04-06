import React, { useState, useEffect } from 'react';
import { FaAngleRight, FaAngleLeft, FaBell, FaUser } from 'react-icons/fa';

const Navbar = ({ toggleSidebar }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  // Détecter le mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleToggleSidebar = () => {
    const newState = !isSidebarOpen;
    setIsSidebarOpen(newState);
    if (toggleSidebar) {
      toggleSidebar();
    }
  };

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-lg fixed w-full z-10 transition-colors duration-200">
      <div className="w-full px-5">
        <div className="flex justify-between items-center h-16">
          {/* Partie gauche */}
          <div className="flex items-center gap-5">
            {/* Bouton toggle - visible seulement sur desktop */}
            <button
              onClick={handleToggleSidebar}
              className="text-[#6b64e7] dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200"
            >
              {isSidebarOpen ? <FaAngleLeft size={24} /> : <FaAngleRight size={24} />}
            </button>
            <h1 className="text-xl font-bold text-[#6b64e7] dark:text-[#8b85ff]">Mon Dashboard</h1>
          </div>

          {/* Partie droite */}
          <div className="flex items-center space-x-4">
            <button className="relative text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
              <FaBell size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                3
              </span>
            </button>

            <div className="relative">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              >
                <div className="w-8 h-8 bg-[#eceeff] dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <FaUser size={18} className="text-blue-500 dark:text-blue-400" />
                </div>
                <span className="hidden md:block">Omar Cisse</span>
              </button>

              {isOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg py-1 border border-gray-200 dark:border-gray-700">
                  <a href="#" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">Profile</a>
                  <a href="#" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">Paramètres</a>
                  <a href="#" className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700">Déconnexion</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;