# José Boscán Barbería

Sitio web de barbería construido con Next.js 16, React 19, Tailwind CSS 4, shadcn/ui, Framer Motion y Supabase SSR.

## Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- Framer Motion
- Radix + shadcn/ui
- Supabase SSR

## Requisitos

- Node.js 20+
- pnpm 9+

## Configuración local

1. Instalar dependencias:

```bash
pnpm install
```

2. Crear variables de entorno:

```bash
cp .env.example .env.local
```

3. Levantar entorno de desarrollo:

```bash
pnpm dev
```

4. Abrir:

```text
http://localhost:3000
```

## Scripts

- `pnpm dev`: entorno local
- `pnpm lint`: validación ESLint
- `pnpm exec tsc --noEmit`: typecheck
- `pnpm build`: build de producción
- `pnpm start`: correr build local

## Estructura de assets públicos

El contenido multimedia de la web está en `public/media`:

- `public/media/ambassador`: imágenes sección embajador
- `public/media/barber`: imágenes barber
- `public/media/cuts`: imágenes cortes
- `public/media/hero`: imágenes de hero (reserva para uso futuro)
- `public/media/schedule`: videos de agenda
- `public/media/sucursal.jpeg`: imagen de sucursal

## Checklist antes de merge/deploy

Ejecutar en este orden:

```bash
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

## Deploy

Guía completa en [DEPLOY.md](./DEPLOY.md).
