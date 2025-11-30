// src/components/FilterBar.jsx
import React from 'react';

// Recibe los estados y los setters como props
const FilterBar = ({ 
  searchTerm, 
  setSearchTerm, 
  minRate, 
  setMinRate, 
  sortOrder, 
  setSortOrder 
}) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
      
      {/* Búsqueda en tiempo real */}
      <div>
        <label htmlFor="search" className="block text-sm font-medium text-gray-700">
          Buscar por Nombre
        </label>
        <input
          type="text"
          id="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Escribe el nombre del crédito..."
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        />
      </div>

      {/* Filtro por Tasa Mínima */}
      <div>
        <label htmlFor="minRate" className="block text-sm font-medium text-gray-700">
          Tasa Mínima Mensual (%)
        </label>
        <input
          type="number"
          id="minRate"
          value={minRate}
          onChange={(e) => setMinRate(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
          min="0"
          max="2"
          step="0.1"
        />
      </div>

      {/* Ordenamiento */}
      <div>
        <label htmlFor="sort" className="block text-sm font-medium text-gray-700">
          Ordenar Por
        </label>
        <select
          id="sort"
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-2"
        >
          <option value="rate_asc">Tasa de Interés (Menor a Mayor)</option>
          <option value="amount_desc">Monto Máximo (Mayor a Menor)</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;