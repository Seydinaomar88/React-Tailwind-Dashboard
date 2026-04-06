import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Accueil from './pages/Accueil';
import Page1 from './pages/Page1';
import Page2 from './pages/Page2';
import Page3 from './pages/Page3';
import PageDetail from "./pages/Page-detail"; 
import Pays from './pages/Pays';
import CountryDetail from './pages/CountryDetail';
import Parametre from './pages/Parametre';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <Router>  {/* ← Encadrer avec Router */}
      <div className="min-h-screen bg-gray-50">
        <Navbar toggleSidebar={toggleSidebar} />
        <Sidebar isOpen={sidebarOpen} />
        
        <main className={`
          pt-16 transition-all duration-300
          ${sidebarOpen ? 'ml-64' : 'ml-20'}
        `}>
          <Routes>  {/* ← Définir les routes */}
            <Route path="/" element={<Accueil />} />
            <Route path="/page1" element={<Page1 />} />
            <Route path="/page2" element={<Page2 />} />
            <Route path="/page3" element={<Page3 />} />
            <Route path="/page-detail/:id" element={<PageDetail />} />
            <Route path="/pays" element={<Pays />} />
            <Route path="/pays/:code" element={<CountryDetail />} />
            <Route path="/parametres" element={<Parametre />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;