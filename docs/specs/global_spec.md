# Especificación Global — Porfolio Profesional (Gabriel Pineda)

## 1. Objetivo y Arquetipo
- **Arquetipo (`v1.0`):** Híbrido **Sitio Minimalista Rápido + Casos de Estudio Profundos + GitHub Code-First** (preparado para evolucionar en `v1.1` con Notas de Ingeniería estáticas y sandbox `demo.centinelafsa.site`).
- **Idioma:** 100 % español (`lang="es"`), con terminología técnica estándar.
- **Titular de posicionamiento:** `Programador Full Stack PHP & Laravel | Técnico Univ. en Programación (UTN) | Livewire · React · SQL · Desarrollo con Agentes IA`.

## 2. Cuarteto de Proyectos 360° (`v1.0`)
1. **Centinela (Ancla · Público + VPS en vivo):** Triage digital MTS y alerta temprana epidemiológica (`759` tests, `94/94 SP` propios, `caps.centinelafsa.site/sala-de-espera` y `hub.centinelafsa.site/health` públicos sin login; panel clínico protegido por 2FA TOTP mostrado mediante capturas/video en `v1.0`).
2. **Clothes System — VGM (Privado comercial):** ERP SaaS multi-inquilino (`v1.4.2`, `1.474` tests Pest, cascada cambiaria). Caso arquitectónico con métricas y capturas ficticias sin exponer código fuente propietario.
3. **Organización Financiera — Finanzas Pro (Privado personal):** Laravel 13 + Inertia + React 19 + TypeScript + Capacitor 8 Android + Gemini proxy TTL + Offline-First LWW (`v1.3.0`, `122` PHPUnit + `18` Playwright E2E). Caso con capturas de ejemplo sin datos personales.
4. **AI LAB — Atajaderos Formosa (Público):** FastAPI + React 18/Bun + TypeScript + PostgreSQL 18/PostGIS + Gemini HITL (`v1.0.0`, `37` tests `pytest`, rol `QA, Repo, Docker y Documentación`).

## 3. Reglas Técnicas y de Calidad
- **Stack:** Astro 6 (`^6.4.8`, compatible con Node `v22.23.2` local; migración a Astro 7 pendiente de actualizar Node `>= 22.23.4`) + Tailwind CSS v4 (`@tailwindcss/vite`) + TypeScript estricto (`astro check && astro build` sin errores).
- **Rutas:** `/` (portada minimalista escaneable en `< 1 min`) y `/proyectos/[slug]` (casos de estudio en Markdown con diagramas SVG limpios y capturas curadas).
- **Estética:** Tema oscuro técnico por defecto (`html.dark`) con toggle claro/oscuro persistido sin FOUC; acento esmeralda/cian discreto; cero emojis en UI (iconografía SVG).
- **Contacto y CV:** `mailto:gabrielp2806@gmail.com`, botón copiar email, enlaces a LinkedIn/GitHub y descarga de CV PDF (con vista resumida imprimible temporal hasta exportar el PDF definitivo desde Canva).
- **Despliegue:** Sitio estático en Cloudflare Pages o GitHub Pages desde `main`.
