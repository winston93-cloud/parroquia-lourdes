# Parroquia Nuestra Señora de Lourdes

Portal web estático (Next.js App Router) con **3 vistas** bajo la misma URL:

1. **Institucional** (default) — editorial / parishstrita  
2. **Devocional** — santuario mariano / Fatima  
3. **Comunidad Viva** — moderna, con widget «Próxima misa»

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). La barra «Vista» (esquina) cambia el layout en vivo.

## Datos

Todo el contenido vive en `src/data/parroquiaData.ts`.

## Imágenes

- Logo: `public/images/logo-lourdes.jpeg`
- Héroes: `public/images/hero-exterior.jpeg`, `hero-templo.jpeg`
- Galería: `public/images/galeria/foto-01` … `foto-20` (hoy hay 01–08; el resto muestra fallback «Pronto»)

## Deploy

```bash
npm run build
```

Listo para Vercel (sin base de datos).
