// src/data/creditsData.js

export const creditsData = [
  {
    id: 1,
    name: "Crédito Rápido",
    minAmount: 500000,
    maxAmount: 5000000,
    interestRate: 1.2, // Tasa de interés anual en % (1.2% mensual, 14.4% anual)
    maxTerm: 36, // Meses
    description: "Ideal para emergencias. Aprobación en 24 horas."
  },
  {
    id: 2,
    name: "Préstamo Educativo",
    minAmount: 1000000,
    maxAmount: 20000000,
    interestRate: 0.9,
    maxTerm: 60,
    description: "Financia tus estudios con las mejores tasas del mercado."
  },
  {
    id: 3,
    name: "Crédito Hipotecario",
    minAmount: 50000000,
    maxAmount: 500000000,
    interestRate: 0.7,
    maxTerm: 180,
    description: "Cumple el sueño de tener vivienda propia."
  },
  {
    id: 4,
    name: "Crédito de Libre Inversión",
    minAmount: 1000000,
    maxAmount: 50000000,
    interestRate: 1.1,
    maxTerm: 48,
    description: "Úsalo en lo que necesites, sin ataduras ni explicaciones."
  },
];