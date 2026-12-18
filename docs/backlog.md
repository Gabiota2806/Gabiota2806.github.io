# Backlog — Porfolio Profesional

## Sprint Activo (`v1.0`)
- [x] **POR-01 — Fundación Astro 6 + Tailwind v4 + SDD:** Estructura base, `BaseLayout` con toggle oscuro/claro, `content.config.ts` y verificación `astro check && astro build`.
- [x] **POR-02 — Portada Minimalista (`/`):** Hero con titular y métricas clave, grilla del Cuarteto 360°, habilidades agrupadas ligadas a proyectos, trayectoria y bloque de contacto/CV.
- [x] **POR-03 — Casos de Estudio (`/proyectos/[slug]`):** Redacción y diagramas SVG de arquitectura para Centinela, Clothes System (VGM), Finanzas Pro y Atajaderos Formosa.
- [x] **POR-04 — Evidencias Visuales:** 17 capturas `.webp` optimizadas (Centinela, Clothes System y Finanzas Pro con datos ficticios, y Atajaderos), miniaturas en `/`, componente `ProjectGallery.astro` con lightbox en `/proyectos/[slug]` y slot `PROFILE.cvPdfUrl` preparado *(CV PDF de Canva diferido a `POR-06`)*.
- [x] **POR-05 — Curaduría GitHub Code-First:** Profile README `Gabiota2806/Gabiota2806`, bio/ubicación/web completados, 4 repos fuertes fijados (`centinela`, `atajaderos-formosa`, `sistema-inventario-multicanal`, `tareas-simple`) y 7 repos viejos pasados a privado.
- [x] **POR-06 — CI/CD y Despliegue:** GitHub Actions (`astro check && astro build`) y publicación en GitHub Pages (`https://gabiota2806.github.io`), sincronizado en GitHub Profile.
- [x] **POR-06b — Integración de CV PDF (Canva):** Publicado `public/cv-gabriel-pineda.pdf` (`/cv-gabriel-pineda.pdf`) y botones de descarga activos en Hero y Contacto.
- [x] **POR-06c — Sincronización final en LinkedIn:** Enlazado `https://gabiota2806.github.io` en Información de contacto, Destacado, Acerca de y 3 casos de estudio en Proyectos (`centinela`, `clothes-system`, `finanzas-pro`) de LinkedIn (`18/12/2026`).

## Roadmap `v1.1` (Post-lanzamiento)
- [ ] **POR-07 — Notas de Ingeniería estáticas (`Opción B`):** Sumar 2–3 ensayos técnicos breves destilados de `Memoria` (SQL O(1) en CI, VPS Docker/Caddy, SDD Multiagente).
- [ ] **POR-08 — Sandbox `demo.centinelafsa.site`:** Instancia demo aislada sin 2FA TOTP para recorrer los 5 roles de Centinela en vivo.
- [ ] **POR-09 — Actualización de entorno Node.js local y Astro 7:** Subir Node local (`v22.23.2`) a `>= 22.23.4` y actualizar `astro` a `^7.x` removiendo el `overrides.vite` en `package.json`.
