// src/pages/CreditListPage.jsx (Versión Actualizada)
import React, { useState, useMemo } from 'react';
import CreditCard from '../components/CreditCard';
import FilterBar from '../components/FilterBar'; // ¡Importar el nuevo componente!
import { creditsData } from '../data/creditsData';

const CreditListPage = () => {
  // Manejo de Estado (useState)
  const [searchTerm, setSearchTerm] = useState('');
  const [minRate, setMinRate] = useState(0);
  const [sortOrder, setSortOrder] = useState('rate_asc');

  // Manipulación de Arrays (.map, .filter, .sort) - Métodos encadenados
  const filteredAndSortedCredits = useMemo(() => {
    let currentCredits = [...creditsData];

    // 1. Búsqueda en tiempo real (.filter)
    if (searchTerm) {
      currentCredits = currentCredits.filter(credit =>
        credit.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // 2. Filtro por Tasa Mínima (.filter)
    currentCredits = currentCredits.filter(credit => credit.interestRate >= parseFloat(minRate));

    // 3. Ordenamiento (.sort)
    if (sortOrder === 'rate_asc') {
      currentCredits.sort((a, b) => a.interestRate - b.interestRate);
    } else if (sortOrder === 'amount_desc') {
      currentCredits.sort((a, b) => b.maxAmount - a.maxAmount);
    }

    return currentCredits;
  }, [searchTerm, minRate, sortOrder]);

  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Simulador de Créditos</h2>
      
      {/* Uso del componente FilterBar, pasando estados y setters como props */}
      <FilterBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        minRate={minRate}
        setMinRate={setMinRate}
        sortOrder={sortOrder}
        setSortOrder={setSortOrder}
      />

      {/* Renderizado de Créditos (sin cambios) */}
      {filteredAndSortedCredits.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAndSortedCredits.map(credit => (
            <CreditCard key={credit.id} credit={credit} />
          ))}
        </div>
      ) : (
        <div className="text-center py-10 bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4" role="alert">
          <p className="font-bold">¡Lo sentimos!</p>
          <p>No hay créditos disponibles que coincidan con los criterios de búsqueda y filtro seleccionados.</p>
        </div>
      )}
    </div>
  );
};

export default CreditListPage;