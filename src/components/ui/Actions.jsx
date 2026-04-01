import React, { useState } from 'react';
import Button from './Button';
import Modal from './Modal';
import Formulaire from './Formulaire';
import { FaPlus, FaCheck, FaBox, FaEye } from 'react-icons/fa';
import { getUsers } from '../../services/userService';

const Actions = ({ onUserAdded }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const actions = [
    { label: 'Ajouter un utilisateur', icon: FaPlus, variant: 'primary' },
    { label: 'Valider une commande', icon: FaCheck, variant: 'success' },
    { label: 'Voir les détails', icon: FaEye, variant: 'secondary' },
    { label: 'Gérer les produits', icon: FaBox, variant: 'danger' },
  ];

  const handleClick = (label) => {
    if (label === 'Ajouter un utilisateur') {
      setIsModalOpen(true);
    } else {
      alert(`Fonctionnalité "${label}" à venir!`);
    }
  };

  const handleUserAdded = (newUser) => {
    if (onUserAdded) {
      onUserAdded(newUser);
    }
    setIsModalOpen(false);
  };

  // Afficher le nombre total d'utilisateurs
  const totalUsers = getUsers().length;

  return (
    <>
      <div className="bg-white rounded-lg shadow-md p-6 mt-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Actions rapides</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant}
              icon={action.icon}
              onClick={() => handleClick(action.label)}
              className="w-full justify-center"
            >
              {action.label}
            </Button>
          ))}
        </div>
      </div>

      {/* Modal sans la prop title car votre Modal ne l'accepte pas */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
      >
        <Formulaire 
          onUserAdded={handleUserAdded}
          onClose={() => setIsModalOpen(false)}
        />
      </Modal>
    </>
  );
};

export default Actions;