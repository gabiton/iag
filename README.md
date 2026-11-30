# Next.js + Prismic starter

Starter limpio con Next.js App Router, TypeScript, Sass y dependencias de Prismic. Prismic queda preparado, pero no conectado: el sitio arranca y muestra una pantalla inicial sin hacer llamadas a su API.

## Empezar

```bash
npm install
npm run dev
```

Abre <http://localhost:3000>.

## Conectar Prismic más adelante

1. Crea un repositorio en <https://prismic.io>.
2. Copia `.env.example` a `.env.local`.
3. Completa `NEXT_PUBLIC_PRISMIC_ENVIRONMENT` con el ID del repositorio.
4. Ejecuta `npx @slicemachine/init` para inicializar Slice Machine y crear los modelos del proyecto.

El cliente base está en `prismicio.ts`. Agrega tipos, custom types, slices y consultas cuando estén definidos los modelos del nuevo proyecto.

## Comandos

- `npm run dev`: servidor local.
- `npm run build`: build de producción.
- `npm start`: sirve el build.
- `npm run lint`: ESLint.
