import React, { useState } from 'react';
import ProductCard from '../components/ui/ProductCard';

const Page2 = () => {
  const [products, setProducts] = useState([
    { id: 1, name: 'iPhone 15', price: '999€', category: 'Électronique', stock: 12 },
    { id: 2, name: 'MacBook Pro', price: '1499€', category: 'Électronique', stock: 8 },
    { id: 3, name: 'AirPods Pro', price: '299€', category: 'Audio', stock: 25 },
    { id: 4, name: 'iPad Air', price: '699€', category: 'Électronique', stock: 15 },
    { id: 5, name: 'Apple Watch', price: '449€', category: 'Accessoires', stock: 6 },
    { id: 6, name: 'Casque Sony', price: '199€', category: 'Audio', stock: 18 },
  ]);

  const handleEdit = (product) => {
    alert(`Produit "${product.name}" modifié avec succès!`);
  };

  const handleDelete = (id) => {
    const product = products.find(p => p.id === id);
    alert(`Produit "${product.name}" supprimé avec succès!`);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Produits</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{products.length} produits disponibles</p>
        </div>
      </div>
      
      {/* Grille avec maximum 3 cartes par ligne */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default Page2;