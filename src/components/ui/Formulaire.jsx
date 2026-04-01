import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaUserTag, FaSave } from 'react-icons/fa';
import { addUser } from '../../services/userService';

const Formulaire = ({ onUserAdded, onClose }) => {
  const [formData, setFormData] = useState({
    nom: '',
    email: '',
    role: 'Utilisateur'
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nom.trim()) newErrors.nom = 'Le nom est requis';
    if (!formData.email.trim()) newErrors.email = 'L\'email est requis';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email invalide';
    
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      // Ajouter l'utilisateur au localStorage
      const newUser = addUser(formData);
      setFormData({ nom: '', email: '', role: 'Utilisateur' });
      
      // Appeler le callback si fourni
      if (onUserAdded) {
        onUserAdded(newUser);
      }
      
      // Fermer le modal si onClose est fourni
      if (onClose) {
        onClose();
      }
      
      alert('Utilisateur ajouté avec succès!');
    } else {
      setErrors(newErrors);
    }
  };

  const inputClass = "w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";
  const iconClass = "absolute left-3 top-2.5 text-gray-400";

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold mb-6">Ajouter un utilisateur</h2>
      
      <form onSubmit={handleSubmit}>
        {/* Nom */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-medium mb-2">
            Nom complet
          </label>
          <div className="relative">
            <FaUser size={18} className={iconClass} />
            <input
              type="text"
              name="nom"
              value={formData.nom}
              onChange={handleChange}
              className={inputClass}
              placeholder="Votre nom"
            />
          </div>
          {errors.nom && <p className="text-red-500 text-sm mt-1">{errors.nom}</p>}
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-gray-700 text-sm font-medium mb-2">
            Email
          </label>
          <div className="relative">
            <FaEnvelope size={18} className={iconClass} />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
              placeholder="email@exemple.com"
            />
          </div>
          {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
        </div>

        {/* Rôle */}
        <div className="mb-6">
          <label className="block text-gray-700 text-sm font-medium mb-2">
            Rôle
          </label>
          <div className="relative">
            <FaUserTag size={18} className="absolute left-3 top-2.5 text-gray-400" />
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none bg-white"
            >
              <option value="Utilisateur">Utilisateur</option>
              <option value="Admin">Admin</option>
              <option value="Modérateur">Modérateur</option>
              <option value="Invité">Invité</option>
            </select>
          </div>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
        >
          <FaSave size={18} />
          <span>Enregistrer</span>
        </button>
      </form>
    </div>
  );
};

export default Formulaire;