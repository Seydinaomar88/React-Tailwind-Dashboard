import React from 'react';
import { FaUsers, FaDollarSign, FaShoppingCart, FaBox } from 'react-icons/fa';
import Card from '../components/ui/Card';
import Actions from '../components/ui/Actions';
import { getUsers } from '../services/userService';

const Accueil = () => {
  const userCount = getUsers().length;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card
          title="Utilisateurs"
          value={userCount.toString()}
          icon={FaUsers}
          color="blue"
          iconColor="text-blue-500"
        />
        <Card
          title="Revenus"
          value="45,678 €"
          icon={FaDollarSign}
          color="green"
          iconColor="text-green-500"
        />
        <Card
          title="Commandes"
          value="567"
          icon={FaShoppingCart}
          color="purple"
          iconColor="text-purple-500"
        />
        <Card
          title="Produits"
          value="89"
          icon={FaBox}
          color="yellow"
          iconColor="text-yellow-500"
        />
      </div>
      
      <Actions />
    </div>
  );
};

export default Accueil;