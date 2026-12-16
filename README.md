# BYTE CR Manager

Sistema web para administrar BYTE CR, emprendimiento costarricense de accesorios tecnológicos y
productos electrónicos: ventas, inventario, clientes, proveedores, compras, finanzas y entregas.
Moneda: colones (CRC). Zona horaria: America/Costa_Rica.

## Tecnologías

Next.js 16 (App Router) · React 19 · TypeScript estricto · Tailwind CSS 4 · shadcn/ui (Radix) ·
Supabase (PostgreSQL, Auth, Storage) · Zod · React Hook Form · Recharts · Vitest · Vercel.

## Requisitos

- Node.js 22 o superior (`.nvmrc`)
- npm 10 o superior
- Un proyecto de Supabase (a partir de la Fase 2)
- Docker, solo si se quiere una base de Supabase local para pruebas

## Instalación

```bash
git clone https://github.com/juanperazaamador-cell/byte-cr-manager.git
cd byte-cr-manager
npm install
cp .env.example .env.local   # completar con los datos del proyecto de Supabase
npm run dev                  # http://localhost:3000
```

Sin `.env.local` la aplicación arranca igual, pero sin conexión a la base de datos.

## Variables de entorno

| Variable                        | Dónde se usa          | Descripción                                       |
| ------------------------------- | --------------------- | ------------------------------------------------- |
| `NEXT_PUBLIC_SUPABASE_URL`      | Navegador y servidor  | URL del proyecto de Supabase                      |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Navegador y servidor  | Clave pública; los permisos reales los aplica RLS |
| `NEXT_PUBLIC_SITE_URL`          | Servidor              | URL pública, para enlaces de recuperación         |
| `SUPABASE_SERVICE_ROLE_KEY`     | Solo scripts/servidor | Clave privada. Nunca con prefijo `NEXT_PUBLIC_`   |

Las variables se validan con Zod en `src/lib/env.ts`; si falta alguna, el error lo explica en español.

## Scripts

| Comando             | Qué hace                                           |
| ------------------- | -------------------------------------------------- |
| `npm run dev`       | Servidor de desarrollo                             |
| `npm run build`     | Compilación de producción                          |
| `npm run lint`      | ESLint                                             |
| `npm run typecheck` | Genera tipos de rutas y verifica TypeScript        |
| `npm test`          | Pruebas unitarias (Vitest)                         |
| `npm run format`    | Formatea con Prettier                              |
| `npm run check`     | lint + tipos + pruebas + formato (lo mismo que CI) |
| `npm run db:types`  | Genera `src/types/database.ts` desde Supabase      |

## Estructura

```
src/
  app/(app)/          rutas con menú lateral (un módulo por carpeta)
  components/ui/      componentes shadcn/ui
  components/layout/  menú lateral, encabezado, logo, tema
  components/shared/  encabezados, estados vacíos y piezas reutilizables
  config/             navegación
  lib/supabase/       clientes de Supabase (navegador, servidor, proxy)
  lib/env.ts          validación de variables de entorno
  lib/money.ts        dinero en colones sin errores de punto flotante
  lib/dates.ts        fechas en hora de Costa Rica
  proxy.ts            refresca la sesión en cada solicitud
supabase/             configuración, migraciones y pruebas SQL
tests/unit/           pruebas unitarias
```

## Reglas del proyecto

- El dinero se guarda como `NUMERIC(14,2)` y en TypeScript se opera en céntimos enteros (`src/lib/money.ts`).
- La seguridad se aplica en la base de datos con RLS; la interfaz solo oculta lo que el usuario no puede usar.
- Las existencias solo cambian mediante movimientos de inventario.
- Las operaciones financieras confirmadas no se borran: se anulan con motivo.
- No se cargan datos ficticios como operaciones reales.

## Estado

| Fase | Contenido                                | Estado    |
| ---- | ---------------------------------------- | --------- |
| 1    | Arquitectura y configuración inicial     | Terminada |
| 2    | Base de datos, autenticación y seguridad | Pendiente |
| 3    | Diseño visual y dashboard                | Pendiente |
| 4    | Productos e inventario                   | Pendiente |
| 5    | Clientes, ventas y pedidos               | Pendiente |
| 6    | Finanzas, proveedores y compras          | Pendiente |
| 7    | Entregas y reportes                      | Pendiente |
| 8    | Pruebas, correcciones y optimización     | Pendiente |
| 9    | Despliegue y documentación               | Pendiente |
