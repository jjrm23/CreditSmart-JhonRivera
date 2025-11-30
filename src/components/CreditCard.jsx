// src/components/CreditCard.jsx
// Componente funcional bien diseñado y reutilizable. Uso correcto de props con desestructuración.
import React from 'react';

const formatCOP = (amount) => {
  return new Intl.NumberFormat('es-CO', { 
    style: 'currency', 
    currency: 'COP', 
    minimumFractionDigits: 0 
  }).format(amount);
};

const CreditCard = ({ credit }) => { // Desestructuración de props
  const { name, minAmount, maxAmount, interestRate, maxTerm, description } = credit;
  
  return (
    <div className="bg-white rounded-lg shadow-xl p-6 border-t-4 border-indigo-600">
      <h3 className="text-2xl font-bold text-gray-800 mb-2">{name}</h3>
      <p className="text-gray-600 mb-4">{description}</p>
      
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="font-semibold text-gray-700">Monto Mínimo:</p>
          <p className="text-indigo-600">{formatCOP(minAmount)}</p>
        </div>
        <div>
          <p className="font-semibold text-gray-700">Monto Máximo:</p>
          <p className="text-indigo-600">{formatCOP(maxAmount)}</p>
        </div>
        <div>
          <p className="font-semibold text-gray-700">Tasa de Interés:</p>
          <p className="text-red-500">{interestRate.toFixed(2)}% Mensual</p>
        </div>
        <div>
          <p className="font-semibold text-gray-700">Plazo Máximo:</p>
          <p className="text-indigo-600">{maxTerm} meses</p>
        </div>
      </div>

      <button className="mt-6 w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition duration-300">
        Solicitar Ahora
      </button>
    </div>
  );
};

export default CreditCard;