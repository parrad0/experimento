# Estructura del Proyecto

Este documento describe la organización de directorios y archivos del proyecto Hello World Next.js.

## Directorios Principales

### `/src`
Contiene todo el código fuente de la aplicación.

- **`/src/app`**: Directorio principal del App Router de Next.js 13+. Aquí se definen las rutas, layouts y páginas de la aplicación.
- **`/src/components`**: Componentes React reutilizables que pueden ser utilizados en múltiples páginas.
- **`/src/lib`**: Funciones de utilidad, helpers y lógica compartida.

### `/tests`
Contiene todos los tests del proyecto:
- Tests unitarios para componentes
- Tests de integración
- Tests end-to-end (E2E)

### `/docs`
Documentación del proyecto:
- Guías de desarrollo
- Documentación de API
- Decisiones de arquitectura

### `/assets`
Recursos estáticos que requieren procesamiento:
- Imágenes fuente
- Fuentes personalizadas
- Archivos de diseño

### `/public`
Archivos estáticos servidos directamente por Next.js:
- Favicon
- Imágenes optimizadas
- Archivos robots.txt y sitemap

## Archivos de Configuración

| Archivo | Descripción |
|---------|-------------|
| `package.json` | Dependencias y scripts npm |
| `tsconfig.json` | Configuración del compilador TypeScript |
| `next.config.js` | Configuración de Next.js |
| `.eslintrc.json` | Reglas de linting |
| `.gitignore` | Archivos ignorados por Git |

## Convenciones de Nomenclatura

- **Componentes**: PascalCase (ej: `Button.tsx`, `NavBar.tsx`)
- **Utilidades**: camelCase (ej: `formatDate.ts`, `apiClient.ts`)
- **Tests**: mismo nombre + `.test.ts` o `.spec.ts`
- **Páginas**: minúsculas con guiones (ej: `about-us/page.tsx`)
