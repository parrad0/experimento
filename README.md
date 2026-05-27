# Hello World - Next.js con TypeScript

Una aplicación "Hello World" construida con Next.js y TypeScript.

## Estructura del Proyecto

```
/workspace
├── src/           # Código fuente de la aplicación
│   ├── app/       # App Router de Next.js (páginas y layouts)
│   ├── components/# Componentes React reutilizables
│   └── lib/       # Utilidades y funciones auxiliares
├── tests/         # Tests unitarios e integración
├── docs/          # Documentación del proyecto
├── assets/        # Recursos estáticos (imágenes, fuentes, etc.)
├── public/        # Archivos públicos servidos estáticamente
├── README.md      # Este archivo
├── package.json   # Dependencias y scripts del proyecto
├── tsconfig.json  # Configuración de TypeScript
└── next.config.js # Configuración de Next.js
```

## Requisitos Previos

- Node.js 18.x o superior
- npm o yarn

## Instalación

```bash
npm install
```

## Desarrollo

```bash
npm run dev
```

La aplicación estará disponible en [http://localhost:3000](http://localhost:3000).

## Scripts Disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm run start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter
- `npm test` - Ejecuta los tests

## Tecnologías

- [Next.js](https://nextjs.org/) - Framework de React
- [TypeScript](https://www.typescriptlang.org/) - Superset tipado de JavaScript
- [React](https://react.dev/) - Biblioteca de UI

## Licencia

MIT
