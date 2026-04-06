// countryService.js - Version qui fonctionne

let cachedCountries = null;

export const fetchAllCountries = async () => {
  if (cachedCountries) {
    console.log('📦 Cache:', cachedCountries.length, 'pays');
    return cachedCountries;
  }

  try {
    console.log('🌐 Chargement des pays...');
    
    // 🔥 CHAMPS UNIQUEMENT CEUX QUE L'API SUPPORTE
    const response = await fetch(
      'https://restcountries.com/v3.1/all?fields=name,capital,languages,flags,region,population,cca3,cca2'
    );
    
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    
    const data = await response.json();
    console.log('✅ API OK, pays:', data.length);
    
    cachedCountries = data;
    return data;
    
  } catch (error) {
    console.error('❌ Erreur:', error);
    throw error;
  }
};

// Récupérer les détails COMPLETS d'un pays spécifique
export const fetchCountryDetails = async (code) => {
  try {
    console.log(`🌐 Chargement des détails pour ${code}...`);
    const response = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
    
    if (!response.ok) {
      // Fallback: rechercher par nom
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

export const getCountryCode = (country) => {
  if (!country) return null;
  if (country.cca3) return country.cca3;
  if (country.cca2) return country.cca2;
  console.warn('Aucun code pour:', country.name?.common);
  return null;
};

export const formatPopulation = (population) => {
  if (!population || population === 0) return 'Non disponible';
  if (population >= 1000000000) return `${(population / 1000000000).toFixed(2)} Md`;
  if (population >= 1000000) return `${(population / 1000000).toFixed(1)} M`;
  return population.toLocaleString();
};

export const getFlagEmoji = (countryCode) => {
  if (!countryCode) return '🏳️';
  const codePoints = countryCode.toUpperCase().split('').map(ch => 127397 + ch.charCodeAt());
  return String.fromCodePoint(...codePoints);
};

export const regions = [
  { value: '', label: '🌍 Toutes les régions' },
  { value: 'Africa', label: '🌍 Afrique' },
  { value: 'Americas', label: '🌍 Amériques' },
  { value: 'Asia', label: '🌍 Asie' },
  { value: 'Europe', label: '🌍 Europe' },
  { value: 'Oceania', label: '🌍 Océanie' },
];

export const alphabetSortOptions = [
  { value: '', label: '🔤 Ordre alphabétique' },
  { value: 'asc', label: '🔤 A → Z' },
  { value: 'desc', label: '🔤 Z → A' },
];

export const sortOptions = [
  { value: '', label: '📊 Trier par population' },
  { value: 'asc', label: '⬆️ Population croissante' },
  { value: 'desc', label: '⬇️ Population décroissante' },
];