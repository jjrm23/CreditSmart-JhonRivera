// src/pages/HomePage.jsx
import React from 'react';

const HomePage = () => {
  return (
    <div className="text-center py-20 bg-gray-50 rounded-lg shadow-lg">
      <h1 className="text-5xl font-extrabold text-indigo-800 mb-4">
        Bienvenido a CreditSmart
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        Tu plataforma inteligente para encontrar el crédito perfecto.
      </p>
      <div className="flex justify-center space-x-4">
        <a href="/simulador" className="bg-indigo-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-indigo-700 transition duration-300 font-semibold">
          Ver Créditos y Simular
        </a>
        <a href="/solicitar" className="border border-indigo-600 text-indigo-600 px-6 py-3 rounded-lg shadow-md hover:bg-indigo-50 transition duration-300 font-semibold">
          Iniciar Solicitud
        </a>
      </div>
    </div>
  );
};

export default HomePage;