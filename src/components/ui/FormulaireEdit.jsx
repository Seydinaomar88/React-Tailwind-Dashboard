import React, { useState } from 'react';
import { FaUser, FaEnvelope, FaUserTag, FaSave, FaTimes } from 'react-icons/fa';

const FormulaireEdit = ({ user, onUpdate, onClose }) => {
  const [formData, setFormData] = useState({
    nom: user.nom || '',
    email: user.email || '',
    role: user.role || 'Utilisateur'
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
      onUpdate(user.id, formData);
    } else {
      setErrors(newErrors);
    }
  };

  const inputClass = "w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";
  const iconClass = "absolute left-3 top-2.5 text-gray-400";

  return (
    <div className="bg-white rounded-lg shadow-md">
      <div className="flex justify-between items-center p-6 border-b border-gray-200">
        <h2 className="text-xl font-bold">Modifier l'utilisateur</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 transition-colors"
        >
          <FaTimes size={20} />
        </button>
      </div>
      
      <form onSubmit={handleSubmit} className="p-6">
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

        {/* Boutons */}
        <div className="flex gap-3">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="flex-1 bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition-colors flex items-center justify-center gap-2"
          >
            <FaSave size={18} />
            <span>Mettre à jour</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormulaireEdit;