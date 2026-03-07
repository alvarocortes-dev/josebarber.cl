# Deploy de José Boscán Barbería

## 1) Variables de entorno requeridas

Configurar en el proveedor de deploy:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`

## 2) Validación local previa

Ejecutar antes de desplegar:

```bash
pnpm install
pnpm lint
pnpm exec tsc --noEmit
pnpm build
```

Si falla cualquiera de estos pasos, no desplegar.

## 3) Deploy en Vercel

1. Crear/importar proyecto desde el repositorio Git.
2. Framework: **Next.js** (detección automática).
3. Build command:

```bash
pnpm build
```

4. Install command:

```bash
pnpm install
```

5. Output directory: dejar por defecto.
6. Cargar variables de entorno en:
   - Production
   - Preview
   - Development (opcional, recomendado)
7. Ejecutar deploy.

## 4) Verificación post deploy

Checklist mínimo:

- Home carga sin errores en consola.
- Navbar activa correctamente secciones.
- Modal de agenda abre, selecciona fecha y arma WhatsApp.
- Sección embajador rota imágenes 1 a 4.
- Sección sucursal carga `public/media/sucursal.jpeg`.
- Videos de agenda reproducen desde `public/media/schedule`.

## 5) Problemas comunes

- `Invalid URL` de Supabase:
  - Revisar `NEXT_PUBLIC_SUPABASE_URL`.
- Error de llave pública:
  - Revisar `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`.
- Error por assets faltantes:
  - Validar rutas bajo `public/media` y referencias en `src`.

## 6) Rollback

En Vercel:

1. Ir al historial de deployments.
2. Seleccionar el último deployment estable.
3. Promover a producción.

## 7) Validación de carga inicial y lazy-loading

Comportamiento esperado al entrar al sitio:

1. El navbar aparece primero con transición de `800ms`.
2. Luego se muestra Hero (`div` principal de galería).
3. Luego se muestra Servicios (`section#servicios`).
4. El resto de secciones se habilita después de confirmar carga inicial.

Checklist visual:

- No deben verse imágenes intermedias incorrectas al hidratar.
- No deben aparecer filtros erróneos durante la entrada inicial.
- La transición debe sentirse continua en desktop y mobile.
- El scroll debe mantener lazy-loading visual en secciones posteriores.

## 8) Validación de sección activa (desktop y mobile)

La sección activa del navbar se calcula con un punto de referencia en viewport y
actualiza estado en `scroll` y `resize`. Esto evita desalineaciones en mobile
cuando las secciones se renderizan de forma secuencial.

Checklist visual:

- `INICIO` activo al entrar al sitio.
- Al pasar a `SERVICIOS`, debe activarse sin saltar a otra sección.
- Al pasar a `AGENDAR`, debe activarse `#cta`.
- Al pasar a `SUCURSAL`, debe activarse `#sucursal`.
- En mobile menu y navbar desktop debe verse la misma sección activa.
