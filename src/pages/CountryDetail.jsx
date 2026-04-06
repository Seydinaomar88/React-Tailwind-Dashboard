import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  FaArrowLeft, 
  FaCity, 
  FaUsers, 
  FaGlobe, 
  FaMap, 
  FaClock,
  FaMoneyBillWave,
  FaLanguage,
  FaPhone,
  FaRoad,
  FaCar,
  FaCheckCircle,
  FaFutbol,
  FaMapMarkedAlt,
  FaRegBuilding
} from 'react-icons/fa';
import { formatPopulation, fetchCountryDetails } from '../services/countryService';

const CountryDetail = () => {
  const { code } = useParams();
  const navigate = useNavigate();
  
  const [country, setCountry] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [borders, setBorders] = useState([]);
  const [coatOfArms, setCoatOfArms] = useState(null);

  useEffect(() => {
    if (code) {
      loadCountryDetail();
    }
  }, [code]);

  const loadCountryDetail = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const foundCountry = await fetchCountryDetails(code);
      
      if (foundCountry) {
        setCountry(foundCountry);
        setCoatOfArms(foundCountry.coatOfArms?.png || foundCountry.coatOfArms?.svg || null);
        
        if (foundCountry.borders?.length > 0) {
          const borderPromises = foundCountry.borders.map(async (borderCode) => {
            const borderCountry = await fetchCountryDetails(borderCode);
            return borderCountry?.name?.common;
          });
          const borderNames = await Promise.all(borderPromises);
          setBorders(borderNames.filter(Boolean));
        }
      } else {
        setError('Pays non trouvé');
      }
    } catch (err) {
      console.error('Erreur:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getArea = (area) => {
    if (!area) return 'Non disponible';
    if (area >= 1000000) return `${(area / 1000000).toFixed(2)} millions km²`;
    return `${area.toLocaleString()} km²`;
  };

  const getTimezones = () => {
    if (!country?.timezones) return 'UTC';
    if (Array.isArray(country.timezones)) return country.timezones.join(', ');
    return country.timezones;
  };

  if (loading) {
    return (
      <div className="p-6 flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-500">Chargement des détails...</p>
        </div>
      </div>
    );
  }

  if (error || !country) {
    return (
      <div className="p-6">
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg max-w-md mx-auto text-center">
          <p>{error || 'Pays non trouvé'}</p>
          <button 
            onClick={() => navigate('/pays')} 
            className="mt-3 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
          >
            Retour à la liste
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <button 
        onClick={() => navigate('/pays')} 
        className="mb-6 flex items-center gap-2 text-blue-500 hover:text-blue-600 transition-colors"
      >
        <FaArrowLeft size={16} />
        Retour à la liste des pays
      </button>

      <div className="flex items-center gap-4 mb-6">
        <div className="w-20 h-16 overflow-hidden rounded-lg shadow-md">
          <img 
            src={country.flags?.png || country.flags?.svg} 
            alt={country.name?.common}
            className="w-full h-full object-cover"
          />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">{country.name?.common}</h1>
          <p className="text-gray-500 italic">{country.name?.official}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Carte 1 : Informations générales */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-3 border-b bg-gradient-to-r from-blue-500 to-blue-600">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <FaRegBuilding size={18} />
              Informations générales
            </h2>
          </div>
          <div className="p-5 space-y-3">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2"><FaCity className="text-purple-500" /> Capitale</span>
              <span className="text-gray-800 dark:text-white font-medium">{country.capital?.[0] || 'Non disponible'}</span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2"><FaUsers className="text-orange-500" /> Population</span>
              <span className="text-gray-800 dark:text-white font-medium">{formatPopulation(country.population)}</span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2"><FaGlobe className="text-green-500" /> Région</span>
              <span className="text-gray-800 dark:text-white">{country.region || 'Non disponible'}</span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2"><FaMap className="text-indigo-500" /> Sous-région</span>
              <span className="text-gray-800 dark:text-white">{country.subregion || 'Non disponible'}</span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2">🗺️ Superficie</span>
              <span className="text-gray-800 dark:text-white">{getArea(country.area)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500 flex items-center gap-2"><FaClock className="text-yellow-500" /> Fuseau horaire</span>
              <span className="text-gray-800 dark:text-white">{getTimezones()}</span>
            </div>
          </div>
        </div>

        {/* Carte 2 : Économie et langues */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-3 border-b bg-gradient-to-r from-green-500 to-green-600">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <FaMoneyBillWave size={18} />
              Économie et langues
            </h2>
          </div>
          <div className="p-5 space-y-3">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2"><FaMoneyBillWave className="text-emerald-500" /> Monnaie(s)</span>
              <span className="text-gray-800 dark:text-white text-right">
                {country.currencies ? Object.values(country.currencies).map(c => `${c.name} (${c.symbol || ''})`).join(', ') : 'Non disponible'}
              </span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2"><FaLanguage className="text-blue-500" /> Langue(s)</span>
              <span className="text-gray-800 dark:text-white text-right">
                {country.languages ? Object.values(country.languages).join(', ') : 'Non disponible'}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500 flex items-center gap-2"><FaPhone className="text-teal-500" /> Indicatif</span>
              <span className="text-gray-800 dark:text-white">{country.idd?.root}{country.idd?.suffixes?.[0] || ''}</span>
            </div>
          </div>
        </div>

        {/* Carte 3 : Géographie et politique */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-3 border-b bg-gradient-to-r from-purple-500 to-purple-600">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <FaGlobe size={18} />
              Géographie et politique
            </h2>
          </div>
          <div className="p-5 space-y-3">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2"><FaRoad className="text-amber-500" /> Frontières</span>
              <span className="text-gray-800 dark:text-white text-right">
                {borders.length > 0 ? borders.join(', ') : 'Aucune frontière terrestre'}
              </span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2"><FaCar className="text-red-500" /> Conduite</span>
              <span className="text-gray-800 dark:text-white">{country.car?.side === 'right' ? 'Droite' : 'Gauche'}</span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2"><FaCheckCircle className="text-green-500" /> Indépendant</span>
              <span className="text-gray-800 dark:text-white">{country.independent ? 'Oui' : 'Non'}</span>
            </div>
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-gray-500 flex items-center gap-2">🇺🇳 Membre ONU</span>
              <span className="text-gray-800 dark:text-white">{country.unMember ? 'Oui' : 'Non'}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-500 flex items-center gap-2"><FaFutbol className="text-blue-500" /> Code FIFA</span>
              <span className="text-gray-800 dark:text-white font-mono">{country.fifa || 'Non disponible'}</span>
            </div>
          </div>
        </div>

        {/* Carte 4 : Armoiries */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="px-6 py-3 border-b bg-gradient-to-r from-amber-500 to-amber-600">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              🛡️ Armoiries
            </h2>
          </div>
          <div className="p-5 flex justify-center items-center min-h-[200px]">
            {coatOfArms ? (
              <img src={coatOfArms} alt="Armoiries" className="max-h-40 object-contain" />
            ) : (
              <p className="text-gray-400 text-center">Armoiries non disponibles</p>
            )}
          </div>
        </div>
      </div>

      {/* Carte 5 : Liens utiles */}
      <div className="mt-6 bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-3 border-b bg-gradient-to-r from-cyan-500 to-cyan-600">
          <h2 className="text-lg font-semibold text-white flex items-center gap-2">
            🔗 Liens utiles
          </h2>
        </div>
        <div className="p-5">
          <div className="flex flex-wrap gap-4 justify-center">
            {country.latlng && country.latlng.length === 2 && country.latlng[0] !== 0 && (
              <>
                <a 
                  href={`https://www.google.com/maps/place/${country.latlng[0]},${country.latlng[1]}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg transition-colors"
                >
                  <FaMapMarkedAlt size={18} />
                  Google Maps
                </a>
                <a 
                  href={`https://www.openstreetmap.org/?mlat=${country.latlng[0]}&mlon=${country.latlng[1]}&zoom=5`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg transition-colors"
                >
                  <FaMap size={18} />
                  OpenStreetMap
                </a>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetail;