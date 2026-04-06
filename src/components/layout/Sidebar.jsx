import React, { useState, useEffect } from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaFileAlt, FaBox, FaChartLine, FaCog, FaIdCard, FaGlobe, FaBars, FaTimes } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { theme } = useTheme();
  const [isMobile, setIsMobile] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Détecter si on est sur mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const menuItems = [
    { icon: FaHome, label: 'Accueil', path: '/' },
    { icon: FaFileAlt, label: 'Page 1', path: '/page1' },
    { icon: FaBox, label: 'Page 2', path: '/page2' },
    { icon: FaChartLine, label: 'Page 3', path: '/page3' },
    { icon: FaIdCard, label: 'Page Detail', path: '/page-detail' },
    { icon: FaGlobe, label: 'Pays', path: '/pays' },
    { icon: FaCog, label: 'Paramètres', path: '/parametres' },
  ];

  // Couleurs selon le thème
  const bgColor = theme === 'dark' ? 'bg-white' : 'bg-[#1f2936]';
  const textColor = theme === 'dark' ? 'text-gray-800' : 'text-white';
  const hoverBg = theme === 'dark' ? 'hover:bg-gray-100' : 'hover:bg-[#6366f1]';
  const activeBg = theme === 'dark' ? 'bg-blue-100 text-blue-600' : 'bg-blue-500 text-white';
  const inactiveText = theme === 'dark' ? 'text-gray-600' : 'text-gray-300';
  const borderColor = theme === 'dark' ? 'border-gray-200' : 'border-gray-700';

  // Version mobile : Bottom Navigation
  if (isMobile) {
    return (
      <>
        {/* Barre de navigation inférieure (Bottom Navigation) */}
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white dark:bg-gray-800 shadow-lg border-t border-gray-200 dark:border-gray-700 md:hidden">
          <div className="flex justify-around items-center py-2">
            {menuItems.slice(0, 3).map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) => `
                  flex flex-col items-center justify-center px-3 py-2 rounded-lg transition-colors
                  ${isActive 
                    ? 'text-blue-500 dark:text-blue-400' 
                    : 'text-gray-500 dark:text-gray-400 hover:text-blue-500 dark:hover:text-blue-400'
                  }
                `}
              >
                <item.icon size={22} />
                <span className="text-xs mt-1">{item.label}</span>
              </NavLink>
            ))}
            
            {/* Bouton pour plus d'options */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="flex flex-col items-center justify-center px-3 py-2 rounded-lg text-gray-500 dark:text-gray-400"
            >
              {isMobileMenuOpen ? <FaTimes size={22} /> : <FaBars size={22} />}
              <span className="text-xs mt-1">Plus</span>
            </button>
          </div>
        </div>

        {/* Menu déroulant "Plus" pour les options supplémentaires */}
        {isMobileMenuOpen && (
          <div className="fixed bottom-16 right-4 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 w-48">
            <div className="py-2">
              {menuItems.slice(3).map((item, index) => (
                <NavLink
                  key={index}
                  to={item.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-4 py-3 transition-colors
                    ${isActive 
                      ? 'text-blue-500 dark:text-blue-400 bg-gray-50 dark:bg-gray-700' 
                      : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }
                  `}
                >
                  <item.icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        )}

        {/* Espace pour ne pas cacher le contenu */}
        <div className="h-16 md:hidden"></div>
      </>
    );
  }

  // Version desktop : Sidebar latérale
  return (
    <>
      <aside className={`
        fixed left-0 top-16 h-full shadow-lg transition-all duration-300 z-10 hidden md:block
        ${bgColor}
        ${isOpen ? 'w-64' : 'w-20'}
      `}>
        <div className="flex flex-col h-full">
          <div className="flex-1 py-6">
            {menuItems.map((item, index) => (
              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) => `
                  flex items-center px-4 py-3 my-1 mx-2 rounded-lg cursor-pointer
                  transition-colors duration-200
                  ${isActive 
                    ? activeBg
                    : `${inactiveText} ${hoverBg}`
                  }
                `}
              >
                <item.icon size={20} />
                <span className={`ml-4 ${!isOpen && 'hidden'}`}>
                  {item.label}
                </span>
              </NavLink>
            ))}
          </div>
        </div>
      </aside>

      {/* Overlay pour fermer la sidebar sur mobile si nécessaire */}
      {isMobile && isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        />
      )}
    </>
  );
};

export default Sidebar;