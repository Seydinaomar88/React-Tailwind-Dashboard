import React from 'react';

const Card = ({ title, value, icon: Icon, color = 'blue', iconColor }) => {
  const colors = {
    blue: 'bg-blue-100 dark:bg-blue-900/30',
    green: 'bg-green-100 dark:bg-green-900/30',
    red: 'bg-red-100 dark:bg-red-900/30',
    yellow: 'bg-yellow-100 dark:bg-yellow-900/30',
    purple: 'bg-purple-100 dark:bg-purple-900/30',
  };

  const defaultIconColors = {
    blue: 'text-blue-600 dark:text-blue-400',
    green: 'text-green-600 dark:text-green-400',
    red: 'text-red-600 dark:text-red-400',
    yellow: 'text-yellow-600 dark:text-yellow-400',
    purple: 'text-purple-600 dark:text-purple-400',
  };

  const iconColorClass = iconColor || defaultIconColors[color];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-500 dark:text-gray-400 text-sm">{title}</p>
          <p className="text-2xl font-bold mt-1 text-gray-800 dark:text-white">{value}</p>
        </div>
        
        <div className={`${colors[color]} p-3 rounded-full`}>
          <Icon size={30} className={iconColorClass} />
        </div>
      </div>
    </div>
  );
};

export default Card;