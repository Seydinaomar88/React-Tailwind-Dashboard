import React from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';
import Button from './Button';

const ProductCard = ({ product, onEdit, onDelete }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-shadow overflow-hidden">
      {/* Corps avec les informations */}
      <div className="p-4 space-y-3">
        {/* Nom et Prix */}
        <div className="flex justify-between items-center">
          <span className="text-gray-500 dark:text-gray-400 text-sm">{product.name}</span>
          <span className="text-xl font-bold text-blue-800 dark:text-blue-400">{product.price}</span>
        </div>
        
        {/* Catégorie */}
        <div className="flex justify-between items-center">
          <span className="text-gray-500 dark:text-gray-400 text-sm">Catégorie</span>
          <span className="text-gray-700 dark:text-gray-300">{product.category}</span>
        </div>
        
        {/* Stock */}
        <div className="flex justify-between items-center">
          <span className="text-gray-500 dark:text-gray-400 text-sm">Stock</span>
          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
            product.stock > 10 ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' :
            product.stock > 0 ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400' :
            'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
          }`}>
            {product.stock} unités
          </span>
        </div>
      </div>
      
      {/* Boutons d'action */}
      <div className="p-4 pt-0 flex gap-2">
        <Button
          variant="primary"
          icon={FaEdit}
          onClick={() => onEdit(product)}
          className="flex-1"
        >
          Modifier
        </Button>
        <Button
          variant="danger"
          icon={FaTrash}
          onClick={() => onDelete(product.id)}
          className="flex-1"
        >
          Supprimer
        </Button>
      </div>
    </div>
  );
};

export default ProductCard;