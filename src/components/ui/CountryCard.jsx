import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  FaCity, 
  FaGlobe, 
  FaUsers, 
  FaFlag 
} from 'react-icons/fa';
import { formatPopulation, getFlagEmoji, getCountryCode } from '../../services/countryService';

const CountryCard = ({ country }) => {
  const navigate = useNavigate();
  
  const languages = country.languages 
    ? Object.values(country.languages).join(', ')
    : 'Non disponible';

  const capital = country.capital 
    ? country.capital[0] 
    : 'Non disponible';

  const handleClick = () => {
    const countryCode = getCountryCode(country);
    if (countryCode) {
      navigate(`/pays/${encodeURIComponent(countryCode)}`);
    } else {
      console.error("Aucun code pays trouvé", country);
      alert("Impossible d'ouvrir les détails de ce pays");
    }
  };

  return (
    <div 
      onClick={handleClick}
      className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 overflow-hidden cursor-pointer"
    >
      <div className="h-40 overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img 
          src={country.flags?.png || country.flags?.svg} 
          alt={`Drapeau de ${country.name.common}`}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <FaFlag className="text-blue-500 dark:text-blue-400 text-xl" />
          <h3 className="text-lg font-bold text-gray-800 dark:text-white">
            {country.name.common}
          </h3>
        </div>
        
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1">
            <FaCity size={14} className="text-purple-500" />
            Capitale
          </span>
          <span className="text-gray-700 dark:text-gray-300 text-sm">{capital}</span>
        </div>
        
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1">
            <FaGlobe size={14} className="text-green-500" />
            Région
          </span>
          <span className="px-2 py-1 rounded-full text-xs font-semibold bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400">
            {country.region || 'N/A'}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-500 dark:text-gray-400 text-sm flex items-center gap-1">
            <FaUsers size={14} className="text-orange-500" />
            Population
          </span>
          <span className="text-gray-700 dark:text-gray-300 text-sm font-semibold">
            {formatPopulation(country.population)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default CountryCard;