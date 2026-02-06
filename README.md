# Vue Users CRUD 

Aplicación **SPA** desarrollada con **Vue 3 + TypeScript** que consume la API pública **JSONPlaceholder** para listar usuarios y realizar un **CRUD local (en memoria)**, cumpliendo estrictamente el alcance solicitado en la prueba técnica.

---

## 🎯 Objetivo de la prueba

* Consumir datos desde una API REST pública.
* Mostrar un listado de usuarios.
* Implementar operaciones **Create, Read, Update y Delete** de forma **local** (sin persistir cambios en la API).
* Mantener una arquitectura clara, escalable y con buenas prácticas.
* Presentar una UX cuidada, no genérica.

---

## 🧱 Stack utilizado

### Framework

* **Vue 3** (Composition API)
* **TypeScript** para tipado fuerte y mantenibilidad

### Build Tool

* **Vite** (rápido, moderno y recomendado para Vue 3)

### Estado global

* **Pinia**

  * Manejo centralizado del estado de usuarios
  * Acciones claras: `load`, `add`, `update`, `remove`

### Enrutamiento

* **Vue Router**

  * Arquitectura preparada para crecer (SPA real)

### Estilos

* **Tailwind CSS v4 (via @tailwindcss/vite)**

  * Utility-first
  * Dark / Light mode
  * Diseño consistente y escalable

### Iconos

* **lucide-vue-next**

  * Íconos SVG modernos y livianos

---

## 🧠 Arquitectura

```
src/
 ├─ app/
 │   ├─ components/
 │   │   ├─ layout/
 │   │   │   ├─ AppHeader.vue
 │   │   │   └─ AppFooter.vue
 │   │   └─ users/
 │   │       ├─ UserFormModal.vue
 │   │       └─ ConfirmDeleteModal.vue
 │   ├─ router/
 │   │   └─ index.ts
 │   ├─ store/
 │   │   └─ users.store.ts
 │   └─ theme/
 │       └─ theme.ts
 ├─ pages/
 │   └─ UsersPage.vue
 ├─ types/
 │   └─ user.ts
 └─ main.ts
```

### Principios aplicados

* Separación de responsabilidades
* Componentes reutilizables
* Feature-oriented structure
* UI desacoplada de la lógica

---

## 🔁 Flujo de datos

1. Al montar la vista, se consume:

   ```
   https://jsonplaceholder.typicode.com/users
   ```
2. Los datos se almacenan en **Pinia**.
3. Todas las operaciones CRUD trabajan **sobre el estado local**.
4. Al refrescar la página:

   * Se vuelve a cargar la data original desde la API.
   * Los cambios locales se descartan (comportamiento esperado según el enunciado).

---

## ✏️ CRUD Local

### Create

* Se abre un modal con formulario
* Validaciones básicas (campos requeridos, email válido)
* Se agrega al estado local

### Update

* Modal reutilizado
* Precarga de datos
* Actualización por `id`

### Delete

* Modal de confirmación
* Eliminación local por `id`

> ❗ **No se realiza ningún POST/PUT/DELETE a la API**, cumpliendo el requisito de no persistir cambios.

---

## 🔍 Búsqueda y ordenamiento

### Filtro

* Búsqueda en tiempo real por:

  * `name`
  * `username`
  * `email`

### Ordenamiento

* Click en encabezados de tabla
* Ascendente / Descendente
* Columnas:

  * ID
  * Name
  * Username
  * Email
  * Phone

---

## 🌗 Dark / Light Theme

* Detección automática del sistema
* Toggle manual
* Persistencia en `localStorage`
* Implementado mediante:

  * `theme.ts`
  * Clase `dark` en `<html>`

---

## 📱 Responsive Design

* Tabla completa en desktop
* Vista tipo cards en mobile
* UX optimizada para ambos contextos

---

## ✨ UX & UI

* Animaciones sutiles en hover
* Feedback visual en acciones
* Skeleton loaders
* Modales accesibles
* Estados vacíos bien comunicados

No se utilizó ninguna librería de UI preconstruida para demostrar control total del diseño.

---

## 🚫 Decisiones conscientes

* ❌ No se persistió en `localStorage` el CRUD
* ❌ No se usó backend propio
* ❌ No se sobre-ingenierizó la solución

Estas decisiones se tomaron para respetar **estrictamente el alcance de la prueba**.

---

## ▶️ Cómo ejecutar el proyecto

```bash
npm install
npm run dev
```

---

## 📹 Video de explicación

El funcionamiento y la arquitectura del proyecto se explican en el video grabado con **Loom**, incluido en el correo de entrega.

---

## 📌 Conclusión

Este proyecto demuestra:

* Consumo correcto de APIs REST
* Manejo de estado con Pinia
* Buenas prácticas en Vue 3
* UX cuidada y profesional
* Código limpio y escalable

Diseñado no solo para aprobar la prueba, sino como base real de un proyecto frontend moderno.
