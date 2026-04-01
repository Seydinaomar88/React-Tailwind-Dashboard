import React from 'react';
import { FaPlus, FaShoppingCart, FaUserEdit, FaComment, FaTrash, FaClock } from 'react-icons/fa';

const Page3 = () => {
  const activities = [
    { id: 1, user: 'Mamadou', action: 'a créé un nouveau produit', time: 'Il y a 5 min', icon: FaPlus, iconColor: 'text-blue-500 dark:text-blue-400' },
    { id: 2, user: 'Aissatou', action: 'a passé une commande', time: 'Il y a 15 min', icon: FaShoppingCart, iconColor: 'text-green-500 dark:text-green-400' },
    { id: 3, user: 'Ibrahimia', action: 'a mis à jour son profil', time: 'Il y a 1 heure', icon: FaUserEdit, iconColor: 'text-purple-500 dark:text-purple-400' },
    { id: 4, user: 'Fatoumata', action: 'a ajouté un commentaire', time: 'Il y a 2 heures', icon: FaComment, iconColor: 'text-yellow-500 dark:text-yellow-400' },
    { id: 5, user: 'Moussa', action: 'a supprimé un produit', time: 'Il y a 3 heures', icon: FaTrash, iconColor: 'text-red-500 dark:text-red-400' },
  ];

  return (
    <div className="p-6">
      {/* En-tête */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Page 3 - Activités récentes</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Historique des dernières actions effectuées</p>
      </div>

      {/* Une seule grande carte */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900">
          <h2 className="text-lg font-semibold text-gray-800 dark:text-white">Timeline</h2>
        </div>
        
        <div className="divide-y divide-gray-100 dark:divide-gray-700">
          {activities.map((activity) => (
            <div key={activity.id} className="px-6 py-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-start gap-3">
                {/* Icône */}
                <div className="flex-shrink-0 mt-1">
                  <activity.icon size={18} className={activity.iconColor} />
                </div>
                
                {/* Contenu */}
                <div className="flex-1">
                  <p className="text-gray-800 dark:text-gray-200">
                    <span className="font-semibold">{activity.user}</span>
                    <span className="text-gray-600 dark:text-gray-400"> {activity.action}</span>
                  </p>
                  {/* Date en bas */}
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 flex items-center gap-1">
                    <FaClock size={10} />
                    {activity.time}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Page3;