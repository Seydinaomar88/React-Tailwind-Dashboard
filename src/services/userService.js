// Clé unique pour le localStorage
const STORAGE_KEY = 'usersDashboard';

// Récupérer tous les utilisateurs
export const getUsers = () => {
  const usersDashboard = localStorage.getItem(STORAGE_KEY);
  return usersDashboard ? JSON.parse(usersDashboard) : [];
};

// Ajouter un utilisateur
export const addUser = (user) => {
  const usersDashboard = getUsers();
  const newUser = {
    ...user,
    id: Date.now(),
    createdAt: new Date().toISOString()
  };
  const updatedUsers = [...usersDashboard, newUser];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));
  return newUser;
};

// Modifier un utilisateur
export const updateUser = (id, updatedData) => {
  const usersDashboard = getUsers();
  const updatedUsers = usersDashboard.map(user => 
    user.id === id ? { ...user, ...updatedData } : user
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));
  return updatedUsers;
};

// Supprimer un utilisateur
export const deleteUser = (id) => {
  const usersDashboard = getUsers();
  const updatedUsers = usersDashboard.filter(user => user.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUsers));
  return updatedUsers;
};

// Récupérer un utilisateur par ID
export const getUserById = (id) => {
  const usersDashboard = getUsers();
  return usersDashboard.find(user => user.id === id);
};

// Compter le nombre d'utilisateurs
export const countUsers = () => {
  const usersDashboard = getUsers();
  return usersDashboard.length;
};

// Supprimer tous les utilisateurs (utile pour le développement)
export const deleteAllUsers = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
};