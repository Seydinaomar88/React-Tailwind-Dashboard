import React, { useState, useEffect } from 'react';
import { 
  fetchAllCountries, 
  regions, 
  sortOptions,
  alphabetSortOptions 
} from '../services/countryService';
import CountryCard from '../components/ui/CountryCard';
import Pagination from '../components/ui/Pagination';
import { 
  FaSearch, 
  FaGlobe, 
  FaSortAlphaDown, 
  FaSortAlphaUp, 
  FaSortAmountDown, 
  FaSortAmountUp,
  FaUndo,
  FaSpinner,
  FaExclamationTriangle,
  FaChartBar,
  FaBookOpen
} from 'react-icons/fa';

const Pays = () => {
  // États pour les données
  const [allCountries, setAllCountries] = useState([]);
  const [filteredCountries, setFilteredCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // États pour les filtres
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState('');
  const [sortPopulation, setSortPopulation] = useState('');
  const [sortAlphabet, setSortAlphabet] = useState('');

  // États pour la pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [countriesPerPage, setCountriesPerPage] = useState(16);

  // Ajuster le nombre de pays par page selon la taille de l'écran
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setCountriesPerPage(8);
      } else if (window.innerWidth < 1024) {
        setCountriesPerPage(12);
      } else {
        setCountriesPerPage(16);
      }
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Charger les pays au démarrage
  useEffect(() => {
    loadCountries();
  }, []);

  // Appliquer les filtres à chaque changement
  useEffect(() => {
    applyFilters();
  }, [search, regionFilter, sortPopulation, sortAlphabet, allCountries]);

  const loadCountries = async () => {
    try {
      setLoading(true);
      const countries = await fetchAllCountries();
      setAllCountries(countries);
      setError(null);
    } catch (err) {
      setError('Impossible de charger les pays. Veuillez réessayer plus tard.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let result = [...allCountries];

    if (search.trim()) {
      result = result.filter(country =>
        country.name.common.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (regionFilter) {
      result = result.filter(country => country.region === regionFilter);
    }

    if (sortAlphabet === 'asc') {
      result.sort((a, b) => a.name.common.localeCompare(b.name.common));
    } else if (sortAlphabet === 'desc') {
      result.sort((a, b) => b.name.common.localeCompare(a.name.common));
    }

    if (sortPopulation === 'asc') {
      result.sort((a, b) => a.population - b.population);
    } else if (sortPopulation === 'desc') {
      result.sort((a, b) => b.population - a.population);
    }

    setFilteredCountries(result);
    setCurrentPage(1);
  };

  const getCurrentPageCountries = () => {
    const start = (currentPage - 1) * countriesPerPage;
    const end = start + countriesPerPage;
    return filteredCountries.slice(start, end);
  };

  const totalPages = Math.ceil(filteredCountries.length / countriesPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFilters = () => {
    setSearch('');
    setRegionFilter('');
    setSortPopulation('');
    setSortAlphabet('');
  };

  if (loading) {
    return (
      <div className="p-4 sm:p-6 flex justify-center items-center min-h-[60vh]">
        <div className="text-center">
          <FaSpinner className="animate-spin h-10 w-10 sm:h-12 sm:w-12 text-blue-500 mx-auto mb-4" />
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
            Chargement des pays...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 sm:p-6">
        <div className="bg-red-100 dark:bg-red-900/30 border border-red-400 text-red-700 dark:text-red-400 px-4 py-3 rounded-lg flex flex-col items-center gap-3">
          <FaExclamationTriangle className="h-8 w-8" />
          <p className="text-sm sm:text-base">{error}</p>
          <button 
            onClick={loadCountries}
            className="mt-2 bg-red-500 text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded hover:bg-red-600 transition-colors text-sm sm:text-base"
          >
            Réessayer
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-4 md:p-6">
      {/* En-tête */}
      <div className="mb-4 sm:mb-6 md:mb-8">
        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-1 sm:mb-2 flex items-center gap-2">
          <FaGlobe className="text-blue-500" />
          Liste des Pays
        </h1>
        <p className="text-xs sm:text-sm md:text-base text-gray-500 dark:text-gray-400">
          Découvrez tous les pays du monde
        </p>
      </div>

      {/* Filtres */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-4 sm:p-6 mb-6 sm:mb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          
          {/* Recherche */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 text-xs sm:text-sm font-medium mb-1 sm:mb-2 flex items-center gap-1">
              <FaSearch className="text-blue-500" size={14} />
              Rechercher
            </label>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un pays..."
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            />
          </div>

          {/* Filtre par région */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 text-xs sm:text-sm font-medium mb-1 sm:mb-2 flex items-center gap-1">
              <FaGlobe className="text-green-500" size={14} />
              Région
            </label>
            <select
              value={regionFilter}
              onChange={(e) => setRegionFilter(e.target.value)}
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {regions.map((region) => (
                <option key={region.value} value={region.value}>
                  {region.label}
                </option>
              ))}
            </select>
          </div>

          {/* Tri alphabétique */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 text-xs sm:text-sm font-medium mb-1 sm:mb-2 flex items-center gap-1">
              {sortAlphabet === 'asc' ? (
                <FaSortAlphaDown className="text-purple-500" size={14} />
              ) : sortAlphabet === 'desc' ? (
                <FaSortAlphaUp className="text-purple-500" size={14} />
              ) : (
                <FaSortAlphaDown className="text-purple-500" size={14} />
              )}
              Ordre alphabétique
            </label>
            <select
              value={sortAlphabet}
              onChange={(e) => {
                setSortAlphabet(e.target.value);
                if (e.target.value) {
                  setSortPopulation('');
                }
              }}
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {alphabetSortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.value === 'asc' && 'A → Z'}
                  {option.value === 'desc' && 'Z → A'}
                  {!option.value && 'Ordre alphabétique'}
                </option>
              ))}
            </select>
          </div>

          {/* Tri par population */}
          <div>
            <label className="block text-gray-700 dark:text-gray-300 text-xs sm:text-sm font-medium mb-1 sm:mb-2 flex items-center gap-1">
              {sortPopulation === 'asc' ? (
                <FaSortAmountDown className="text-orange-500" size={14} />
              ) : sortPopulation === 'desc' ? (
                <FaSortAmountUp className="text-orange-500" size={14} />
              ) : (
                <FaChartBar className="text-orange-500" size={14} />
              )}
              Trier par population
            </label>
            <select
              value={sortPopulation}
              onChange={(e) => {
                setSortPopulation(e.target.value);
                if (e.target.value) {
                  setSortAlphabet('');
                }
              }}
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.value === 'asc' && 'Population croissante'}
                  {option.value === 'desc' && 'Population décroissante'}
                  {!option.value && 'Trier par population'}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Compteurs et réinitialisation */}
        <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-200 dark:border-gray-700 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm flex items-center gap-1">
            <FaBookOpen className="text-gray-500" size={14} />
            {filteredCountries.length} pays affichés sur {allCountries.length} pays
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-xs sm:text-sm flex items-center gap-1">
            📄 Page {currentPage} sur {totalPages} ({countriesPerPage} pays par page)
          </p>
          
          {(search || regionFilter || sortPopulation || sortAlphabet) && (
            <button
              onClick={resetFilters}
              className="text-xs sm:text-sm text-blue-500 hover:text-blue-600 dark:text-blue-400 dark:hover:text-blue-300 flex items-center gap-1"
            >
              <FaUndo size={12} />
              Réinitialiser les filtres
            </button>
          )}
        </div>
      </div>

      {/* Indicateur de tri actif */}
      {(sortAlphabet || sortPopulation) && (
        <div className="mb-4 p-2 sm:p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
          <p className="text-xs sm:text-sm text-blue-600 dark:text-blue-400 flex items-center gap-2">
            🔄 Tri actif :{' '}
            {sortAlphabet === 'asc' && (
              <span className="flex items-center gap-1">
                <FaSortAlphaDown size={14} /> Ordre alphabétique (A → Z)
              </span>
            )}
            {sortAlphabet === 'desc' && (
              <span className="flex items-center gap-1">
                <FaSortAlphaUp size={14} /> Ordre alphabétique (Z → A)
              </span>
            )}
            {sortPopulation === 'asc' && (
              <span className="flex items-center gap-1">
                <FaSortAmountDown size={14} /> Population croissante
              </span>
            )}
            {sortPopulation === 'desc' && (
              <span className="flex items-center gap-1">
                <FaSortAmountUp size={14} /> Population décroissante
              </span>
            )}
          </p>
        </div>
      )}

      {/* Grille des pays */}
      {filteredCountries.length === 0 ? (
        <div className="text-center py-8 sm:py-12 bg-white dark:bg-gray-800 rounded-lg">
          <p className="text-gray-500 dark:text-gray-400 text-sm sm:text-base">
            Aucun pays ne correspond aux critères de recherche.
          </p>
          <button
            onClick={resetFilters}
            className="mt-3 sm:mt-4 text-sm sm:text-base text-blue-500 hover:text-blue-600 flex items-center gap-1 mx-auto"
          >
            <FaUndo size={14} />
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {getCurrentPageCountries().map((country) => (
              <CountryCard 
                key={country.cca3 || country.name.common}
                country={country} 
              />
            ))}
          </div>
          <div className="mt-6 sm:mt-8">
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </div>
        </>
      )}
    </div>
  );
};

export default Pays;