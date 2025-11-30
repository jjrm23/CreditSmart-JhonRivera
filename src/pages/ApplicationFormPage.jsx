// src/pages/ApplicationFormPage.jsx
import React, { useState } from 'react'; // Uso de useState
import { creditsData } from '../data/creditsData';

// Función de Cálculo de Cuota Mensual
const calculateMonthlyPayment = (principal, monthlyRate, months) => {
  if (principal <= 0 || monthlyRate <= 0 || months <= 0) return 0;
  // Fórmula de la cuota fija (Sistema de Amortización Francés):
  // C = P * i / (1 - (1 + i)^(-n))
  const i = monthlyRate / 100; // Tasa mensual en decimal
  const payment = principal * i / (1 - Math.pow(1 + i, -months));
  return payment;
};

// Formato COP
const formatCOP = (amount) => {
  return new Intl.NumberFormat('es-CO', { 
    style: 'currency', 
    currency: 'COP', 
    minimumFractionDigits: 0 
  }).format(amount);
};

const ApplicationFormPage = () => {
  // Estado para el Formulario 100% controlado
  const [formData, setFormData] = useState({
    creditId: creditsData[0].id, // Primer crédito por defecto
    principal: 5000000,
    term: 12,
    fullName: '',
    email: '',
    identification: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  // Obtener el crédito seleccionado para la tasa de interés
  const selectedCredit = creditsData.find(c => c.id === parseInt(formData.creditId)) || creditsData[0];
  const monthlyRate = selectedCredit.interestRate; // Tasa del crédito seleccionado

  // Cálculo automático usando fórmula correcta y se actualiza dinámicamente
  const monthlyPayment = calculateMonthlyPayment(
    formData.principal,
    monthlyRate,
    formData.term
  );

  // Formulario 100% controlado con useState. Actualización de estado genérica.
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: (name === 'principal' || name === 'term') ? Number(value) : value,
    }));
    // Validaciones en tiempo real (simple)
    validateField(name, value);
  };
  
  // Función de validación (Validaciones en tiempo real)
  const validateField = (name, value) => {
    let error = '';
    if (name === 'email') {
      // Validación básica de email
      if (!/\S+@\S+\.\S+/.test(value)) {
        error = 'Email inválido.';
      }
    } else if (name === 'identification') {
      // Validación básica de cédula: solo números y longitud mínima
      if (!/^\d{5,10}$/.test(value)) {
        error = 'Cédula/ID inválida (5-10 dígitos).';
      }
    } else if ((name === 'principal' || name === 'term') && value <= 0) {
        error = 'El valor debe ser positivo.';
    }

    setErrors(prev => ({ ...prev, [name]: error }));
    return error === '';
  };


  const handleSubmit = (e) => {
    e.preventDefault(); // onSubmit previene default.

    // Validar todos los campos antes de enviar
    const allValid = Object.keys(formData).every(key => validateField(key, formData[key]));

    if (allValid && monthlyPayment > 0) {
      // Simular agregar solicitud a un array (solo en memoria)
      console.log("Solicitud Enviada:", formData, "Cuota:", formatCOP(monthlyPayment));

      setIsSubmitted(true);
      // Limpia formulario tras envío.
      setFormData({
        creditId: creditsData[0].id,
        principal: 5000000,
        term: 12,
        fullName: '',
        email: '',
        identification: '',
      });
      // Opcional: Limpiar mensajes de error
      setErrors({}); 
      
      // Simular mensaje de éxito (desaparece tras 5 segundos)
      setTimeout(() => setIsSubmitted(false), 5000);

    } else {
      alert("Por favor, corrige los errores del formulario antes de enviar.");
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-xl">
      <h2 className="text-3xl font-bold text-indigo-800 mb-6">Solicitar y Simular Crédito</h2>

      {isSubmitted && (
        <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 mb-6" role="alert">
          <p className="font-bold">¡Solicitud Exitosa!</p>
          <p>Tu solicitud ha sido enviada. Te contactaremos pronto.</p>
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Campo Tipo de Crédito */}
          <div>
            <label htmlFor="creditId" className="block text-sm font-medium text-gray-700">Tipo de Crédito</label>
            <select
              id="creditId"
              name="creditId"
              value={formData.creditId}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
            >
              {creditsData.map((credit) => (
                <option key={credit.id} value={credit.id}>
                  {credit.name} ({credit.interestRate}% Mensual)
                </option>
              ))}
            </select>
          </div>
          
          {/* Campo Monto (Montos y Plazos se actualizan dinámicamente) */}
          <div>
            <label htmlFor="principal" className="block text-sm font-medium text-gray-700">Monto Solicitado (COP)</label>
            <input
              type="number"
              id="principal"
              name="principal"
              value={formData.principal}
              onChange={handleChange}
              min={selectedCredit.minAmount}
              max={selectedCredit.maxAmount}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
            />
            {errors.principal && <p className="text-red-500 text-xs mt-1">{errors.principal}</p>}
          </div>

          {/* Campo Plazo */}
          <div>
            <label htmlFor="term" className="block text-sm font-medium text-gray-700">Plazo (meses)</label>
            <input
              type="number"
              id="term"
              name="term"
              value={formData.term}
              onChange={handleChange}
              min="6"
              max={selectedCredit.maxTerm}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
            />
            {errors.term && <p className="text-red-500 text-xs mt-1">{errors.term}</p>}
          </div>
        </div>

        {/* Resumen del Cálculo */}
        <div className="bg-indigo-50 p-4 rounded-md mb-8 shadow-inner">
          <h3 className="text-xl font-bold text-indigo-700 mb-2">Simulación de Cuota</h3>
          <p className="text-gray-700">Tasa Mensual: <span className="font-semibold text-red-600">{monthlyRate}%</span></p>
          {monthlyPayment > 0 ? (
            <p className="text-2xl font-extrabold text-indigo-900 mt-2">
              Cuota Mensual Estimada: {formatCOP(monthlyPayment)}
            </p>
          ) : (
            <p className="text-lg text-gray-500 mt-2">Introduce un monto y plazo válidos.</p>
          )}
        </div>
        
        <h3 className="text-xl font-bold text-gray-800 mb-4 border-t pt-4">Datos Personales</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Campo Nombre */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Nombre Completo</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
            />
          </div>

          {/* Campo Email (Validaciones de formulario agregadas) */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          {/* Campo Cédula/ID (Validaciones de formulario agregadas) */}
          <div>
            <label htmlFor="identification" className="block text-sm font-medium text-gray-700">Número de Identificación</label>
            <input
              type="text"
              id="identification"
              name="identification"
              value={formData.identification}
              onChange={handleChange}
              className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3"
            />
            {errors.identification && <p className="text-red-500 text-xs mt-1">{errors.identification}</p>}
          </div>
        </div>
        
        <div className="mt-8">
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white font-bold py-3 rounded-lg hover:bg-indigo-700 transition duration-300"
          >
            Enviar Solicitud
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplicationFormPage;