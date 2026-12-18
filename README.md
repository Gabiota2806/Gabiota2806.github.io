# Porfolio Profesional — Antonio Gabriel Pineda

Portafolio web profesional desplegado en **[https://gabiota2806.github.io](https://gabiota2806.github.io)** bajo arquitectura híbrida (**Sitio Minimalista Rápido + Casos de Estudio Profundos + GitHub Code-First**).

## Stack

- **Astro 6** (`output: static`) + **TypeScript estricto**
- **Tailwind CSS v4** (`@tailwindcss/vite`, tema oscuro técnico por defecto + toggle claro sin FOUC)
- **Content Collections** para casos de estudio en Markdown con diagramas SVG inline y galería Lightbox nativa (`<dialog>`)
- **CI/CD:** GitHub Actions (`npm run check` = `astro check && astro build`) + **GitHub Pages**

## Proyectos incluidos (Cuarteto 360°)

1. **Centinela** *(Caso Ancla · Público + VPS en vivo)* — Triage digital MTS y alerta temprana epidemiológica (`Laravel 13`, `Livewire 4`, `PostGIS`, `FastAPI ML`).
2. **Clothes System (VGM)** *(Privado comercial)* — ERP SaaS multi-inquilino y multi-sucursal (`1.474` tests Pest).
3. **Organización Financiera (Finanzas Pro)** *(Privado personal)* — Web + Android (`Inertia`, `React 19`, `TypeScript`, `Capacitor 8`, `Gemini API`).
4. **AI LAB — Atajaderos Formosa** *(Público)* — Inventario territorial (`FastAPI`, `React 18 + Bun`, `PostGIS`, `Gemini HITL`).

## Desarrollo local

```bash
npm ci
npm run dev
```

Validación de tipos y build de producción:

```bash
npm run check
```
