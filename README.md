## Instalación y ejecución en local

Sigue estos pasos para correr el proyecto en tu computadora después de clonar o descargar el repositorio:

**1. Entrar a la carpeta del proyecto:**

```bash
cd task-manager-nextjs
```

**2. Instalar las dependencias:**
Ejecuta el siguiente comando para descargar e instalar automáticamente Next.js, React, Tailwind CSS, `@tailwindcss/postcss`, TypeScript y el resto de paquetes definidos en el proyecto

```code
npm install
```

**3. Levantar el servidor de desarrollo:**
Una vez finalizada la instalación, inicia la aplicación en modo desarrollo:

```code
npm run dev
```

**4. Abrir en el navegador:**
Ingresa a [http://localhost:3000](http://localhost:3000) para usar la aplicación

**Nota sobre los datos:** La sesión y las tareas se almacenan de forma independiente por usuario utilizando el `localStorage` del navegador

==========================================

## Tecnologías utilizadas

- **Framework:** Next.js 16 (App Router)
- **Biblioteca UI:** React 19
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Persistencia:** Web Storage API (`localStorage`)

## Estructura del proyecto

```text
task-manager-nextjs/
├── app/
│   ├── globals.css         # Estilos globales y configuración de Tailwind CSS
│   ├── layout.tsx          # Layout raíz con el proveedor de contexto
│   └── page.tsx            # Vista principal y control de sesión
├── components/
│   ├── LoginCard.tsx       # Formulario de inicio de sesión por usuario
│   ├── TaskForm.tsx        # Formulario para crear nuevas tareas
│   └── TaskList.tsx        # Listado y acciones sobre las tareas del usuario
├── context/
│   └── TaskAppContext.tsx  # Estado global de sesión, tareas e hidratación
├── lib/
│   └── storage.ts          # Funciones de lectura y escritura en localStorage
├── types/
│   └── index.ts            # Definiciones de tipos TypeScript (Task, UserSession)
```
