# 🏀 BasketManager Pro - TP2 React

Proyecto de gestión para un torneo de básquet desarrollado con React y Vite. Este trabajo práctico incluye sistema de inicio de sesión, ruteo, gestión de estado y persistencia de datos local.

## 🚀 Características Principales
* **Autenticación Simulada:** Pantalla de Login validando credenciales contra un archivo JSON.
* **Navegación (React Router):** Rutas configuradas para transiciones fluidas entre el Login y el Panel de Control sin recargar la página.
* **Panel de Control (Dashboard):** Visualización de equipos inscriptos y fixture de partidos programados.
* **Inscripción de Equipos:** Formulario funcional para registrar nuevos equipos, elegir su estado de pago y programar un partido debut automáticamente.
* **Persistencia de Datos:** Uso de `LocalStorage` y el hook `useEffect` para mantener la información de los equipos y partidos guardada tras recargar el navegador.
* **Modularización:** Separación de la interfaz en componentes reutilizables (ej. `EquipoCard.jsx`).

## 🛠️ Tecnologías Utilizadas
* React
* Vite
* React Router DOM
* CSS / Estilos en línea

## 🔑 Credenciales de Acceso
Para probar la aplicación, ingresar en la pantalla de Login con los siguientes datos:
* **Usuario:** `admin`
* **Contraseña:** `123`

## ⚙️ Instrucciones para ejecutar el proyecto
1. Clonar o descomprimir el proyecto.
2. Abrir la terminal en la carpeta raíz.
3. Ejecutar `npm install` para instalar las dependencias (node_modules).
4. Ejecutar `npm run dev` para levantar el servidor local.

---
**Autor:** Nicolás Stenta
**Institución:** Escuela Da Vinci