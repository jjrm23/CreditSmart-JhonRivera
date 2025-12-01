# CreditSmart: Aplicación Web Dinámica de Préstamos
*(Nombre del Estudiante - Jhon Rivera) / (Materia - Ingeniería Web I)*

## Descripción del Proyecto

CreditSmart es una aplicación web dinámica desarrollada con **React** y **Vite**, diseñada para simular y gestionar solicitudes de productos crediticios. Este proyecto cumple con los tres cambios principales de la **Actividad 2**, enfocándose en la gestión del estado, la reutilización de componentes y la manipulación de datos en tiempo real.

---

## Cumplimiento de Requisitos (Actividad 2)

La aplicación implementa las siguientes funcionalidades dinámicas de acuerdo con el caso de estudio:

### Inicio: Lista Dinámica de Créditos
* Los productos crediticios deben venir de un **array de objetos**.
* Se utiliza el método **`.map()`** para renderizar la lista completa de créditos.
* El componente **`CreditCard.jsx`** es reutilizable.

### Captura de Pantalla: Lista Dinámica
![Captura de la página de Inicio y la lista de créditos cargada](img/homepagina.png)

### Simulador: Búsqueda y Filtros Funcionales
* Se implementa la **búsqueda por nombre en tiempo real**.
* Se implementan filtros funcionales (ej., por Tasa de Interés).
* Se muestra el mensaje **"No hay créditos disponibles"** si no hay resultados.

### Captura de Pantalla: Simulador con Filtros
![Captura de la página Simulador mostrando filtros activos y/o el mensaje "No hay créditos disponibles"](img/vercreditos.png)

### Solicitar Crédito: Formulario Funcional
* El formulario está **100% controlado** utilizando `useState`.
* La **Cuota Mensual Estimada se calcula y actualiza dinámicamente**.
* Se realizan **validaciones de campos en tiempo real**.
* Tras el envío, se muestra un **mensaje de éxito** y el formulario se **limpia automáticamente**.

### Captura de Pantalla: Formulario con Cálculo
![Captura del Formulario mostrando el cálculo dinámico de la cuota y/o el mensaje de éxito](img/solicitarcredito.png)

---

## Tecnologías Utilizadas

* React
* Vite
* React Router DOM
* Tailwind CSS

---

## Instalación y Ejecución

Para iniciar el proyecto en tu entorno local, sigue estos pasos:

1.  **Clonar el Repositorio:**
    ```bash
    git clone [Tu URL del Repositorio Aquí]
    cd CreditSmart
    ```
2.  **Instalar Dependencias:**
    ```bash
    npm install
    ```
3.  **Ejecutar la Aplicación:**
    ```bash
    npm run dev
    ```

---

## Historial de Commits (8 Mínimo)

Este es el historial de desarrollo que documenta las fases de implementación:

1.  `feat: Configuración inicial de la estructura de carpetas e implementación de React Router.`
2.  `feat: Creación del archivo de datos 'creditsData.js' y el componente reutilizable 'CreditCard.jsx' con props.`
3.  `feat: Desarrollo de HomePage.jsx y finalización del Navbar.jsx con funcionalidad sticky.`
4.  `feat: Implementación de CreditListPage.jsx con listado dinámico de créditos utilizando el método .map().`
5.  `feat: Adición de la funcionalidad de búsqueda en tiempo real y filtros dinámicos en CreditListPage.`
6.  `feat: Creación del formulario 100% controlado e implementación de la función de cálculo dinámico de cuota mensual y validaciones.`
7.  `fix: Implementación del mensaje de éxito tras el envío y limpieza automática del formulario (cumplimiento final de criterio).`
8.  `docs: Actualización del README con las instrucciones de instalación y las capturas de pantalla finales.`