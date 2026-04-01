import React from 'react';
import { NavLink } from 'react-router-dom';
import { FaHome, FaFileAlt, FaBox, FaChartLine, FaCog } from 'react-icons/fa';
import { useTheme } from '../../context/ThemeContext';

const Sidebar = ({ isOpen }) => {
  const { theme } = useTheme();
  
  // Déterminer la classe de fond selon le thème
  const bgColor = theme === 'dark' ? 'bg-white' : 'bg-[#1f2936]';
  const textColor = theme === 'dark' ? 'text-gray-800' : 'text-white';
  const hoverBg = theme === 'dark' ? 'hover:bg-gray-100' : 'hover:bg-[#6366f1]';
  const activeBg = theme === 'dark' ? 'bg-blue-100 text-blue-600' : 'bg-blue-500 text-white';
  const inactiveText = theme === 'dark' ? 'text-gray-600' : 'text-gray-300';
  const borderColor = theme === 'dark' ? 'border-gray-200' : 'border-gray-700';

  const menuItems = [
    { icon: FaHome, label: 'Accueil', path: '/' },
    { icon: FaFileAlt, label: 'Page 1', path: '/page1' },
    { icon: FaBox, label: 'Page 2', path: '/page2' },
    { icon: FaChartLine, label: 'Page 3', path: '/page3' },
    { icon: FaCog, label: 'Paramètres', path: '/parametres' },
  ];

  return (
    <aside className={`
      fixed left-0 top-16 h-full shadow-lg transition-all duration-300 z-10
      ${bgColor}
      ${isOpen ? 'w-64' : 'w-20'}
    `}>
      <div className="flex flex-col h-full">
        {/* Menu items */}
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
  );
};

export default Sidebar;