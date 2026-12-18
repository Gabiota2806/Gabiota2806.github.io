---
title: "AI LAB — Atajaderos Formosa"
subtitle: "Inventario Territorial Georreferenciado con Copiloto IA Human-in-the-Loop"
order: 4
featured: true
anchor: false
category: "GeoAI & Hackathon · Juegos Tecnológicos 2026"
role: "QA, Repo, Docker y Documentación (equipo de 5 · UTN)"
period: "Nov. 2026 · Sprint 1 semana · Release v1.0.0"
visibility: "publico"
visibilityLabel: "Código público · Release v1.0.0"
diagramId: "atajaderos-formosa"
stack:
  - "Python 3.12 + FastAPI + uv"
  - "SQLAlchemy 2 + Alembic"
  - "PostgreSQL 18 + PostGIS 3.7"
  - "React 18 + Bun + TypeScript"
  - "Tailwind CSS v4 + Leaflet"
  - "Google Gemini HITL + Fallback"
metrics:
  - "37 tests pytest + Ruff + build TypeScript en verde"
  - "Reproducible 100 % desde clonado limpio con Docker Compose"
  - "Evidencia fotográfica sellada con SHA-256 e historial append-only"
  - "Trazabilidad estricta OBSERVADO / REFERENCIA / SIMULADO"
repoUrl: "https://github.com/Gabiota2806/atajaderos-formosa"
coverImage: "/images/proyectos/atajaderos-formosa/01-mapa-inventario.webp"
coverAlt: "Mapa e inventario territorial de Atajaderos Formosa"
gallery:
  - src: "/images/proyectos/atajaderos-formosa/01-mapa-inventario.webp"
    alt: "Visor cartográfico e inventario territorial de Atajaderos"
    caption: "Mapa interactivo Leaflet e inventario territorial con diferenciación de datos de prueba."
  - src: "/images/proyectos/atajaderos-formosa/02-detalle-atajadero.webp"
    alt: "Detalle de atajadero con criterios e historial SHA-256"
    caption: "Ficha de detalle con código inmutable ATJ-FSA-NNNN, criterios de estado e historial 1:N."
  - src: "/images/proyectos/atajaderos-formosa/03-copiloto-hitl.webp"
    alt: "Copiloto IA Human-in-the-Loop de Atajaderos Formosa"
    caption: "Copiloto IA Human-in-the-Loop (Gemini + fallback offline) para asistir inspecciones."
  - src: "/images/proyectos/atajaderos-formosa/04-reportar-offline.webp"
    alt: "Formulario público offline-first para avisos vecinales"
    caption: "Ruta pública /reportar con cola offline en localStorage y estado inicial sin validar."
summary: "Prototipo funcional desarrollado en 1 semana para el Desafío 1 (Operación Agua) en Formosa. Permite inventariar atajaderos, registrar evidencia fotográfica trazable, recibir avisos vecinales offline y asistir inspecciones con un copiloto IA bajo supervisión humana obligatoria."
---

## 1. Problema y contexto territorial

Frente a la alerta del fenómeno El Niño 2026–2027 en la provincia de Formosa, la mesa técnica necesita inventariar atajaderos y detectar rápidamente qué obras obstaculizan el escurrimiento natural de riachos. El reto exigía rigor científico, transparencia sobre qué datos eran reales vs. simulados y entrega reproducible en apenas una semana.

## 2. Mi rol y delimitación de autoría

En el **Equipo 6 (UTN Extensión Áulica Formosa)** trabajamos 5 integrantes con roles claramente separados (Enrique González en Backend FastAPI, Matías Núñez en Frontend React/Bun, Facundo Leiva en Datos/GeoAI, Fabrizio Ginéz en Producto/Pitch).

Mi responsabilidad directa fue **Infraestructura Docker, Gobernanza del Repositorio, Contratos SDD, QA integral y Documentación**:
- Inicialización del monorepo (`apps/backend/`, `apps/frontend/`, `compose.yaml` con usuario no-root `1000:1000`, `uv.lock`, `bun.lock`) y verificación completa desde clonado limpio.
- Contratos SDD aislados por rol (`docs/specs/00_CORE_CONTRACTS.md` y specs por vertical), GitHub Issues (`#1`–`#7`), protección de ramas `main`/`develop` sin auto-merge y publicación del Release evaluable `v1.0.0`.
- Aseguramiento de calidad (`37` tests `pytest`, Ruff, `bun run build`) y redacción de la ficha técnica y ficha de fuentes oficiales.

## 3. Decisiones técnicas clave y *trade-offs*

- **Stack Python + React/Bun fuera de mi zona habitual (Laravel):** demostró capacidad para orquestar, dockerizar y auditar calidad en un stack distinto bajo presión de tiempo.
- **Cadena de custodia y trazabilidad normativa:** cada atajadero recibe un código inmutable (`ATJ-FSA-NNNN`), las inspecciones son *append-only* `1:N` y cada fotografía se sella con hash `SHA-256`, conciliando el marco normativo provincial (Leyes N.º 1.246 y 1.314 y Decreto-Ley N.º 971/1980).
- **IA estrictamente *Human-in-the-Loop* con degradación offline:** el copiloto Gemini únicamente resume historiales o estructura borradores de inspección; nunca cambia un estado oficial sin confirmación humana y conmuta automáticamente a `deterministico_offline` si falta conectividad o API Key.
- **Avisos ciudadanos offline-first (`/reportar`):** en zonas rurales sin señal, la cola en `localStorage` persiste el reporte y lo envía al reconectar, forzando siempre desde backend el estado `sin_validar` + `a_verificar`.

## 4. Limitaciones honestas

- **Prototipo sin despliegue permanente en nube:** por tratarse de un desafío de 1 semana con datos provinciales simulados (`SIMULADO / DATO DE PRUEBA`), el sistema se mantiene reproducible en un comando vía `docker compose up` y se respalda con código abierto auditable en GitHub (`v1.0.0`).
- **Criterios hidrológicos preliminares:** las reglas de estado requieren validación institucional de campo antes de uso oficial provincial.
