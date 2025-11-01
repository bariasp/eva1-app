#  Biblioteca App — Evaluación 1

Aplicación móvil desarrollada con **React Native**, **Expo**, **TypeScript** y **Expo Router** como parte de la Evaluación 1 del curso de Análisis y Diseño de Sistemas.

---

##  Funcionalidades

- Pantalla de **Login** con validación de contraseña.
- Navegación con **Expo Router** y **Tabs**.
- Visualización del **email ingresado** en la pantalla de perfil.
- Implementación de **React Hooks** (`useState`, `useEffect`).
- Código limpio, modular y tipado con **TypeScript**.

---

##  Flujo de la aplicación

1. El usuario ingresa su email y contraseña.
2. Si la contraseña es distinta de `1234`, se muestra un mensaje de error.
3. Si la contraseña es correcta, se navega a la vista principal con tabs:
   - **Inicio:** mensaje de bienvenida.
   - **Perfil:** muestra el email ingresado.

---

## 🚀 Instalación y ejecución

```bash
npm install
npx expo start