import React from 'react';

const Button = ({ children, onClick, type = 'button', variant = 'primary', icon: Icon, className = '' }) => {
  const variants = {
    primary: 'bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-700 dark:hover:bg-blue-800',
    secondary: 'bg-gray-500 hover:bg-gray-600 text-white dark:bg-gray-600 dark:hover:bg-gray-700',
    danger: 'bg-red-500 hover:bg-red-600 text-white dark:bg-red-600 dark:hover:bg-red-700',
    success: 'bg-green-600 hover:bg-green-700 text-white dark:bg-green-700 dark:hover:bg-green-800',
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={`
        px-4 py-2 rounded-lg transition-colors flex items-center justify-center gap-2
        ${variants[variant] || variants.primary}
        ${className}
      `}
    >
      {Icon && <Icon size={18} />}
      {children}
    </button>
  );
};

export default Button;