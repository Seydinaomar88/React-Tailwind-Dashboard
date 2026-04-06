import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const toggleSidebar = () => {
    if (!isMobile) {
      setIsSidebarOpen(!isSidebarOpen);
    }
  };

  // SUR MOBILE : marge toujours 0 (peu importe isSidebarOpen)
  // SUR DESKTOP : marge change selon isSidebarOpen
  const marginLeft = isMobile ? 'ml-0' : (isSidebarOpen ? 'ml-64' : 'ml-20');

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-200">
      <Navbar toggleSidebar={toggleSidebar} isMobile={isMobile} isSidebarOpen={isSidebarOpen} />
      <Sidebar isOpen={isSidebarOpen} isMobile={isMobile} toggleSidebar={toggleSidebar} />
      
      <main className={`
        pt-16 transition-all duration-300
        ${marginLeft}
        ${isMobile ? 'pb-20' : ''}
      `}>
        <div className="w-full px-4 md:px-6 py-4 md:py-6">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Layout;