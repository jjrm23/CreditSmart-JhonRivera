# 💳 CreditSmart: Aplicación Web Dinámica con React

## Descripción del Proyecto
CreditSmart es una aplicación web dinámica desarrollada con React JS para transformar un diseño estático en una herramienta funcional de simulación y solicitud de créditos. El proyecto implementa los conceptos de la programación orientada a componentes, manejo de estado con Hooks (`useState`), enrutamiento (`React Router`), y manipulación de datos con métodos de arrays (`.map()`, `.filter()`).

---

## 🧑‍💻 Estudiante

* **Nombre del Estudiante:** [Tu Nombre Completo Aquí]
* **ID:** [Tu ID o Código Estudiantil Aquí]

---

## 🛠️ Tecnologías Utilizadas

* **Framework:** React JS (Con Hooks)
* **Build Tool:** Vite (Recomendado)
* **Enrutamiento:** React Router DOM
* **Estilos:** Tailwind CSS (Para un desarrollo rápido y responsive)
* **Lenguaje:** JavaScript ES6+

---

## 🚀 Instrucciones de Instalación y Ejecución

Sigue estos pasos para configurar y ejecutar el proyecto localmente:

1.  **Clonar el Repositorio:**
    ```bash
    git clone [https://docs.github.com/es/repositories/creating-and-managing-repositories/quickstart-for-repositories](https://docs.github.com/es/repositories/creating-and-managing-repositories/quickstart-for-repositories)
    cd CreditSmart
    ```

2.  **Instalar Dependencias:**
    ```bash
    npm install
    ```

3.  **Ejecutar la Aplicación en Modo Desarrollo:**
    ```bash
    npm run dev
    ```
    La aplicación se iniciará en `http://localhost:5173/` (o un puerto similar).

---

## 💡 Funcionalidades Implementadas

* **Lista Dinámica de Créditos:** Renderizado con `.map()` y `CreditCard.jsx`.
* **Búsqueda en Tiempo Real:** Filtra los créditos por nombre utilizando `useState` y `.filter()`.
* **Filtros Dinámicos:** Permite ordenar por tasa de interés y filtrar por tasas mínimas.
* **Formulario Controlado:** Implementado 100% con `useState` y validaciones en tiempo real (email, ID, montos).
* **Cálculo de Cuota Mensual:** Se actualiza dinámicamente usando la fórmula de anualidad al cambiar monto o plazo.
* **Navegación:** Uso de `React Router` con un `Navbar` **sticky** y resaltado del **enlace activo**.

---

## 📸 Capturas de Pantalla / GIF

[Insertar Captura de pantalla o GIF del Simulador/Página de Créditos]
[Insertar Captura de pantalla o GIF de la Página del Formulario y el Cálculo de Cuota]

---

## 📜 Historial de Commits (Mínimo 8 Commits)

Los commits que se realizaron durante el desarrollo son los siguientes:

1.  `feat: Configuración inicial de React con Vite y Tailwind`
2.  `feat: Implementación de React Router y Navbar.jsx sticky`
3.  `feat: Creación del archivo creditsData.js y componente CreditCard.jsx con props`
4.  `feat: Desarrollo de CreditListPage con listado dinámico (.map)`
5.  `feat: Búsqueda en tiempo real y filtros dinámicos implementados con .filter() y .sort()`
6.  `feat: Creación de ApplicationFormPage e implementación de useState para control`
7.  `feat: Validación en tiempo real y función de cálculo de cuota mensual`
8.  `fix: Limpieza de formulario y mensaje de éxito tras submit`