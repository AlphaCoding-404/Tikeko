import React, { useState } from 'react';
import { Calendar, Search, Plus, Edit, Trash2, Eye } from 'lucide-react';
import { useEffect } from 'react';

export default function AdminUsers() {
  const [organisateurs, setOrganisateurs] = useState([]);
 
  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'text-green-400 bg-green-900/20';
      case 'draft':
        return 'text-yellow-400 bg-yellow-900/20';
      case 'annulé':
        return 'text-red-400 bg-red-900/20';
      default:
        return 'text-gray-400 bg-gray-900/20';
    }
  };

  useEffect(() => {
    fetch("/api/organisateurs")
      .then((res) => res.json())
      .then((data) => setOrganisateurs(data));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-white">Gestion des Utilisateurs</h2>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg font-semibold flex items-center">
          <Plus size={20} className="mr-2" />
          Nouvel utilisateur
        </button>
      </div>

      <div className="flex justify-between items-center mb-6">
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un événement..."
            className="pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none"
          />
        </div>
        <select className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:border-blue-500 focus:outline-none">
          <option value="all">Tous les statuts</option>
          <option value="active">Actif</option>
          <option value="draft">Brouillon</option>
          <option value="cancelled">Annulé</option>
        </select>
      </div>

      <div className="bg-gray-900 rounded-xl p-6 shadow-lg border border-gray-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="pb-3 text-gray-400 font-medium">Utilisateur</th>
                <th className="pb-3 text-gray-400 font-medium">Prenom</th>
                <th className="pb-3 text-gray-400 font-medium">Numéro de téléphone</th>
                <th className="pb-3 text-gray-400 font-medium">statuts</th>
                <th className="pb-3 text-gray-400 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              {organisateurs.map(org => (
                <tr key={org.id} className="border-b border-gray-800">
                  <td className="py-4">
                    <div className="font-medium text-white">{org.nom}</div>
                  </td>
                  <td className="py-4 text-gray-300">{org.prenom}</td>
                  <td className="py-4 text-gray-300">{org.telephone}</td>
                  <td className="py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(org.statut)}`}>
                      {org.statut}
                    </span>
                  </td>
                  <td className="py-4">
                    <div className="flex space-x-2">
                      <button className="p-1 text-gray-400 hover:text-blue-400">
                        <Eye size={16} />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-yellow-400">
                        <Edit size={16} />
                      </button>
                      <button className="p-1 text-gray-400 hover:text-red-400">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
