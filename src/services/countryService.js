import { 
  FaDatabase, 
  FaGlobe, 
  FaCheckCircle, 
  FaExclamationTriangle,
  FaSortAlphaDown,
  FaSortAlphaUp,
  FaSortAmountDown,
  FaSortAmountUp,
  FaChartBar
} from 'react-icons/fa';

// Cache pour stocker les pays et éviter les appels API répétés
let cachedCountries = null;

// ==================== FONCTION PRINCIPALE ====================

/**
 * Récupère tous les pays depuis l'API REST Countries
 * Utilise un cache pour éviter les appels multiples
 * @returns {Promise<Array>} Liste de tous les pays
 */
export const fetchAllCountries = async () => {
  // Si les données sont déjà en cache, les retourner directement
  if (cachedCountries) {
    console.log('Cache:', cachedCountries.length, 'pays');
    return cachedCountries;
  }

  try {
    console.log('Chargement des pays...');
    
    // Appel API avec uniquement les champs nécessaires pour optimiser
    const response = await fetch(
      'https://restcountries.com/v3.1/all?fields=name,capital,languages,flags,region,population,cca3,cca2'
    );
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    const data = await response.json();
    console.log('API OK, pays:', data.length);
    
    // Stocker dans le cache
    cachedCountries = data;
    return data;
    
  } catch (error) {
    console.error('Erreur:', error);
    throw error;
  }
};

// ==================== FONCTIONS DE DÉTAIL ====================

/**
 * Récupère les détails complets d'un pays spécifique
 * @param {string} code - Code pays (cca2, cca3 ou nom)
 * @returns {Promise<Object>} Détails du pays
 */
export const fetchCountryDetails = async (code) => {
  try {
    console.log(`Chargement des détails pour ${code}...`);
    
    // Tentative avec le code alpha (cca2 ou cca3)
    const response = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
    
    if (!response.ok) {
      // Si échec, tentative avec le nom du pays
      const nameResponse = await fetch(`https://restcountries.com/v3.1/name/${code}`);
      if (!nameResponse.ok) throw new Error(`Pays non trouvé: ${code}`);
      const nameData = await nameResponse.json();
      return nameData[0];
    }
    
    const data = await response.json();
    return data[0];
  } catch (error) {
    console.error('Erreur chargement détails:', error);
    throw error;
  }
};

// ==================== FONCTIONS UTILITAIRES ====================

/**
 * Extrait le code pays d'un objet country
 * @param {Object} country - Objet pays
 * @returns {string|null} Code pays ou null
 */
export const getCountryCode = (country) => {
  if (!country) return null;
  // Priorité à cca3, puis cca2
  if (country.cca3) return country.cca3;
  if (country.cca2) return country.cca2;
  console.warn('Aucun code pour:', country.name?.common);
  return null;
};

/**
 * Formate la population pour un affichage lisible
 * @param {number} population - Population du pays
 * @returns {string} Population formatée
 * 
 * Exemples :
 * - 1 500 000 000 → "1.50 Md"
 * - 67 391 582 → "67.4 M"
 * - 5 000 → "5,000"
 */
export const formatPopulation = (population) => {
  if (!population || population === 0) return 'Non disponible';
  if (population >= 1000000000) return `${(population / 1000000000).toFixed(2)} Md`;
  if (population >= 1000000) return `${(population / 1000000).toFixed(1)} M`;
  return population.toLocaleString();
};

/**
 * Convertit un code pays en emoji drapeau
 * @param {string} countryCode - Code pays (ex: "FR", "SN")
 * @returns {string} Emoji drapeau
 * 
 * Exemple : "FR" → "🇫🇷"
 */
export const getFlagEmoji = (countryCode) => {
  if (!countryCode) return '🏳️';
  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map(ch => 127397 + ch.charCodeAt());
  return String.fromCodePoint(...codePoints);
};

// ==================== OPTIONS POUR LES FILTRES ====================

/**
 * Liste des régions pour le filtre
 * Chaque option a :
 * - value : valeur pour le filtre (vide = toutes)
 * - label : texte affiché dans le select
 * - icon : icône associée
 */
export const regions = [
  { value: '', label: 'Toutes les régions', icon: FaGlobe },
  { value: 'Africa', label: 'Afrique', icon: FaGlobe },
  { value: 'Americas', label: 'Amériques', icon: FaGlobe },
  { value: 'Asia', label: 'Asie', icon: FaGlobe },
  { value: 'Europe', label: 'Europe', icon: FaGlobe },
  { value: 'Oceania', label: 'Océanie', icon: FaGlobe },
];

/**
 * Options pour le tri alphabétique
 * - asc : A → Z
 * - desc : Z → A
 * - '' : pas de tri
 */
export const alphabetSortOptions = [
  { value: '', label: 'Ordre alphabétique', icon: FaSortAlphaDown },
  { value: 'asc', label: 'A → Z', icon: FaSortAlphaDown },
  { value: 'desc', label: 'Z → A', icon: FaSortAlphaUp },
];

/**
 * Options pour le tri par population
 * - asc : croissant (du plus petit au plus grand)
 * - desc : décroissant (du plus grand au plus petit)
 * - '' : pas de tri
 */
export const sortOptions = [
  { value: '', label: 'Trier par population', icon: FaChartBar },
  { value: 'asc', label: 'Population croissante', icon: FaSortAmountDown },
  { value: 'desc', label: 'Population décroissante', icon: FaSortAmountUp },
];