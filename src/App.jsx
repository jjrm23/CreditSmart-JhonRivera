// src/App.jsx (CÓDIGO CORREGIDO)
import React from 'react'; // <--- ¡AÑADE ESTA LÍNEA!
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CreditListPage from './pages/CreditListPage';
import ApplicationFormPage from './pages/ApplicationFormPage';

function App() {
  return (
    <Router>
      <Navbar />
      <main className="pt-16 p-4 md:p-8">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/simulador" element={<CreditListPage />} />
          <Route path="/solicitar" element={<ApplicationFormPage />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;