import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaPhone, FaSave, FaBell, FaEnvelope as FaMail, FaMobileAlt, FaSun, FaMoon, FaLaptop } from 'react-icons/fa';
import Button from '../components/ui/Button';
import { useTheme } from '../context/ThemeContext';

const Parametre = () => {
  const { theme, setTheme } = useTheme();
  
  const [profileData, setProfileData] = useState({
    nom: 'Omar Cisse',
    email: 'omar@example.com',
    telephone: '770000000'
  });

  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    newsletter: false
  });

  const [errors, setErrors] = useState({});

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleNotificationChange = (e) => {
    const { name, checked } = e.target;
    setNotifications(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const validateForm = () => {
    const newErrors = {};
    if (!profileData.nom.trim()) newErrors.nom = 'Le nom est requis';
    if (!profileData.email.trim()) newErrors.email = 'L\'email est requis';
    else if (!/\S+@\S+\.\S+/.test(profileData.email)) newErrors.email = 'Email invalide';
    if (!profileData.telephone.trim()) newErrors.telephone = 'Le téléphone est requis';
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      alert('Profil mis à jour avec succès!');
    } else {
      setErrors(newErrors);
    }
  };

  const inputClass = "w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-800 dark:text-white";
  const iconClass = "absolute left-3 top-2.5 text-gray-400 dark:text-gray-500";

  return (
    <div className="p-6 max-w-4xl">
      <h1 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">Paramètres</h1>
      <p className="text-gray-500 dark:text-gray-400 mb-6">Configurer votre application</p>

      <div className="space-y-8">
        {/* Section Informations du profil */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="px-8 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Informations du profil</h2>
          </div>
          
          <form onSubmit={handleSubmit} className="p-8">
            <div className="mb-5">
              <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                Nom complet
              </label>
              <div className="relative">
                <FaUser size={18} className={iconClass} />
                <input
                  type="text"
                  name="nom"
                  value={profileData.nom}
                  onChange={handleProfileChange}
                  className={inputClass}
                  placeholder="Votre nom"
                />
              </div>
              {errors.nom && <p className="text-red-500 text-sm mt-1">{errors.nom}</p>}
            </div>

            <div className="mb-5">
              <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                Email
              </label>
              <div className="relative">
                <FaEnvelope size={18} className={iconClass} />
                <input
                  type="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleProfileChange}
                  className={inputClass}
                  placeholder="email@exemple.com"
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div className="mb-8">
              <label className="block text-gray-700 dark:text-gray-300 text-sm font-medium mb-2">
                Téléphone
              </label>
              <div className="relative">
                <FaPhone size={18} className={iconClass} />
                <input
                  type="tel"
                  name="telephone"
                  value={profileData.telephone}
                  onChange={handleProfileChange}
                  className={inputClass}
                  placeholder="Votre téléphone"
                />
              </div>
              {errors.telephone && <p className="text-red-500 text-sm mt-1">{errors.telephone}</p>}
            </div>

            <Button type="submit" variant="primary" icon={FaSave} className="w-full">
              Enregistrer les modifications
            </Button>
          </form>
        </div>

        {/* Préférences de notification */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="px-8 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Préférences de notification</h2>
          </div>
          
          <div className="p-8 space-y-4">
            <label className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <FaMail size={20} className="text-blue-500" />
                <span className="text-gray-700 dark:text-gray-300">Recevoir les notifications par email</span>
              </div>
              <input
                type="checkbox"
                name="email"
                checked={notifications.email}
                onChange={handleNotificationChange}
                className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <FaBell size={20} className="text-purple-500" />
                <span className="text-gray-700 dark:text-gray-300">Notifications push</span>
              </div>
              <input
                type="checkbox"
                name="push"
                checked={notifications.push}
                onChange={handleNotificationChange}
                className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
              />
            </label>

            <label className="flex items-center justify-between p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
              <div className="flex items-center gap-3">
                <FaMobileAlt size={20} className="text-green-500" />
                <span className="text-gray-700 dark:text-gray-300">Newsletter hebdomadaire</span>
              </div>
              <input
                type="checkbox"
                name="newsletter"
                checked={notifications.newsletter}
                onChange={handleNotificationChange}
                className="w-5 h-5 text-blue-500 rounded focus:ring-blue-500"
              />
            </label>
          </div>
        </div>

        {/* Apparence */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="px-8 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Apparence</h2>
          </div>
          
          <div className="p-8 space-y-3">
            <label className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
              <div className="flex items-center gap-3 flex-1">
                <FaSun size={20} className="text-yellow-500" />
                <span className="text-gray-700 dark:text-gray-300">Thème clair</span>
              </div>
              <input
                type="radio"
                name="theme"
                value="light"
                checked={theme === 'light'}
                onChange={() => setTheme('light')}
                className="w-5 h-5 text-blue-500 focus:ring-blue-500"
              />
            </label>

            <label className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
              <div className="flex items-center gap-3 flex-1">
                <FaMoon size={20} className="text-indigo-500" />
                <span className="text-gray-700 dark:text-gray-300">Thème sombre</span>
              </div>
              <input
                type="radio"
                name="theme"
                value="dark"
                checked={theme === 'dark'}
                onChange={() => setTheme('dark')}
                className="w-5 h-5 text-blue-500 focus:ring-blue-500"
              />
            </label>

            <label className="flex items-center gap-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors">
              <div className="flex items-center gap-3 flex-1">
                <FaLaptop size={20} className="text-gray-500" />
                <span className="text-gray-700 dark:text-gray-300">Automatique (selon le système)</span>
              </div>
              <input
                type="radio"
                name="theme"
                value="system"
                checked={theme === 'system'}
                onChange={() => setTheme('system')}
                className="w-5 h-5 text-blue-500 focus:ring-blue-500"
              />
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Parametre;