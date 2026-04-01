import React, { useState, useEffect } from 'react';
import Tableau from '../components/ui/Tableau';
import Modal from '../components/ui/Modal';
import FormulaireEdit from '../components/ui/FormulaireEdit';
import { getUsers, updateUser, deleteUser } from '../services/userService';

const Page1 = () => {
  const [users, setUsers] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Charger les utilisateurs depuis localStorage au chargement de la page
  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = () => {
    const storedUsers = getUsers();
    setUsers(storedUsers);
  };

  const handleEdit = (user) => {
    setSelectedUser(user);
    setIsEditModalOpen(true);
  };

  const handleUpdate = (id, updatedData) => {
    updateUser(id, updatedData);
    loadUsers(); // Recharger la liste
    setIsEditModalOpen(false);
    setSelectedUser(null);
    alert('Utilisateur modifié avec succès!');
  };

  const handleDelete = (id) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ?')) {
      deleteUser(id);
      loadUsers(); // Recharger la liste
      alert('Utilisateur supprimé avec succès!');
    }
  };

  const handleView = (user) => {
    alert(`Détails de l'utilisateur:\n\nNom: ${user.nom}\nEmail: ${user.email}\nRôle: ${user.role || 'Utilisateur'}\nID: ${user.id}\nDate: ${new Date(user.createdAt).toLocaleDateString()}`);
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-2">Utilisateurs</h1>
      <h5 className="text-lg text-gray-500 mb-6">Liste des utilisateurs avec leurs informations</h5>
      
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
          <h2 className="text-xl font-semibold text-gray-800">
            Liste des utilisateurs ({users.length})
          </h2>
          <button
            onClick={loadUsers}
            className="text-blue-500 hover:text-blue-600 text-sm"
          >
            🔄 Actualiser
          </button>
        </div>
        <Tableau 
          data={users}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onView={handleView}
        />
      </div>

      {/* Modal d'édition */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)}>
        {selectedUser && (
          <FormulaireEdit
            user={selectedUser}
            onUpdate={handleUpdate}
            onClose={() => setIsEditModalOpen(false)}
          />
        )}
      </Modal>
    </div>
  );
};

export default Page1;