// src/components/Navbar.jsx (CÓDIGO CORREGIDO)
import React from 'react'; // <--- ¡AÑADE ESTA LÍNEA!
import { NavLink } from 'react-router-dom';

const Navbar = () => {
  const navItems = [
    { name: "Inicio", path: "/" },
    { name: "Simulador y Créditos", path: "/simulador" },
    { name: "Solicitar Crédito", path: "/solicitar" },
  ];

  // ... resto del código
  return (
    <nav className="bg-gray-800 sticky top-0 z-50 shadow-lg">
      {/* ... JSX ... */}
    </nav>
  );
};

export default Navbar;