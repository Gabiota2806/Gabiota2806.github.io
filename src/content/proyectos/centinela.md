---
title: "Centinela"
subtitle: "Triage Digital (MTS) y Alerta Temprana Epidemiológica para CAPS"
order: 1
featured: true
anchor: true
category: "Salud Pública · TIF UTN FRRe (10/10)"
role: "Full Stack, Geoespacial y QA (94/94 SP · equipo de 3)"
period: "2026 · Release v1.1.0 (defendido 15/12/2026)"
visibility: "publico"
visibilityLabel: "Código público · VPS en vivo"
diagramId: "centinela"
stack:
  - "Laravel 13"
  - "Livewire 4"
  - "PostgreSQL 18 / PostGIS 3.7"
  - "Laravel Reverb"
  - "FastAPI (Python 3.12)"
  - "scikit-learn (Random Forest)"
  - "Leaflet + leaflet.heat"
  - "Docker + Caddy 2 + Cloudflare"
metrics:
  - "759 pruebas automatizadas en verde (670 PHPUnit, 57 pytest, 32 Node)"
  - "0 avisos en composer audit · Presupuesto SQL O(1) en CI"
  - "Recall clase high = 89,72 % (rf-v1.0) · SCI ~1,04 gCO₂eq/episodio"
  - "9 contenedores productivos en ~487 MiB RAM (VPS DonWeb 2 GB)"
repoUrl: "https://github.com/Gabiota2806/centinela"
docsUrl: "https://github.com/Gabiota2806/centinela-docs"
liveUrl: "https://caps.centinelafsa.site/sala-de-espera"
liveLabel: "Sala de espera en vivo"
healthUrl: "https://hub.centinelafsa.site/health"
coverImage: "/images/proyectos/centinela/01-dashboard-alertas.webp"
coverAlt: "Dashboard de alertas epidemiológicas de Centinela"
gallery:
  - src: "/images/proyectos/centinela/01-dashboard-alertas.webp"
    alt: "Dashboard de alertas epidemiológicas de Centinela"
    caption: "Dashboard de alertas epidemiológicas y tendencia febril a 14 días."
  - src: "/images/proyectos/centinela/02-mapa-barrios.webp"
    alt: "Mapa geoespacial de barrios y CAPS en Formosa Capital"
    caption: "Visor Leaflet offline-resiliente con 113 polígonos barriales PostGIS y 17 CAPS reales."
  - src: "/images/proyectos/centinela/03-detalle-barrio.webp"
    alt: "Modal de detalle epidemiológico por barrio"
    caption: "Detalle barrial con nivel de riesgo calculado por el Hub FastAPI (Random Forest)."
  - src: "/images/proyectos/centinela/04-admision-mts.webp"
    alt: "Pantalla de admisión y triage con discriminadores Manchester"
    caption: "Flujo atómico de admisión y clasificación por discriminadores Manchester (MTS)."
  - src: "/images/proyectos/centinela/05-sala-de-espera.webp"
    alt: "Sala de espera pública en vivo sin datos personales"
    caption: "Pantalla pública /sala-de-espera en producción (0 PII, actualización vía Laravel Reverb)."
summary: "Plataforma distribuida Edge-to-Hub diseñada para Centros de Atención Primaria de la Salud de Formosa Capital. Digitaliza el triage clínico Manchester en operación offline-first con privacidad Ley N.º 25.326 y envía telemetría anonimizada a un Hub analítico con predicción de riesgo epidemiológico."
---

## 1. Problema y contexto real

Los Centros de Atención Primaria de la Salud (CAPS) de Formosa Capital operan muchas veces con conectividad inestable, registros fragmentados y demoras en consolidar alertas frente a brotes vectoriales como el dengue. El desafío técnico no era solo digitalizar una cola de espera, sino resolver dos restricciones opuestas a la vez:

- **Resiliencia local y privacidad:** un CAPS no puede detener la atención médica si se corta Internet, y los datos identificatorios de pacientes (DNI, nombre, domicilio) deben quedar resguardados localmente según la **Ley N.º 25.326**.
- **Visibilidad epidemiológica temprana:** el nivel central necesita cruzar síndromes febriles por barrio con variables climáticas en tiempo real sin recibir datos personales (0 PII).

## 2. Mi rol y delimitación de autoría

El proyecto se ejecutó en 8 sprints semanales (`266/266 SP` totales, 285 horas) junto a Valeria Budiño (`90/90 SP`, Frontend & UX/UI) y Enrique Maximiliano González (`82/82 SP`, Backend & Datos), defendido el 15/12/2026 con calificación **10/10**.

Mi participación directa cubrió **`94/94 SP` (PRs `#16`–`#20`, `#22`–`#24`, `#33`–`#35` y despliegues finales)**:

- **Infraestructura, CI y gobernanza:** Docker Compose PHP 8.5 + PostGIS 3.7, pipeline GitHub Actions (`Pint + Vite + PHPUnit/PostGIS`), hooks de integridad Jira y contratos congelados entre sprints.
- **Admisión, triage y cola prioritaria:** flujo atómico admisión + triage, cálculo de posición en cola `#N` en una sola query PostgreSQL por comparación de tuplas, evolución de `/triage` y auditoría inmutable.
- **Pipeline ML y visor geoespacial:** features temporales `EpiWeek` rezagadas 7–14 días sin *data leakage*, entrenamiento de `RandomForestClassifier` (`rf-v1.0`), visor offline-resiliente Leaflet + `leaflet.heat` sobre 113 polígonos barriales y 17 CAPS reales en PostGIS.
- **QA E2E y despliegue productivo:** suite integral `FullSystemE2ETest`, `DemoScenarioSeeder` offline determinístico, y puesta en producción multi-stack Docker + Caddy 2 + Cloudflare + hardening VPS (Ubuntu 24.04, SSH puerto `5681`, UFW, Fail2ban, SMTP `smtps` y backups cifrados `AES-256-CBC`).

## 3. Decisiones técnicas clave y *trade-offs*

- **Topología Edge-to-Hub con patrón Outbox (vs. monolito centralizado):** elegimos nodos locales desacoplados con `AnonymizerService` por lista blanca y validación estricta `extra="forbid"` en FastAPI. El costo extra de sincronización Outbox se compensa con operación 100 % offline y cumplimiento real de privacidad por diseño.
- **Aislamiento físico de bases de datos:** la base analítica `centinela_hub` opera con un rol `hub_user` sin privilegio `CONNECT` sobre la base clínica `centinela` y en una red Docker interna separada (`hub_internal` vs `caps_internal`).
- **ML temporal sin *data leakage*:** en lugar de dividir aleatoriamente (`shuffle=True`), implementamos partición estrictamente cronológica por `week_start_date`, rezagos agrupados por `neighborhood_id` e índice bioclimático `vector_suitability_lag_7_14d`, logrando `recall high = 89,72 %` (`macro-F1 = 0,6897`).
- **Hardening OWASP + Green Software verificables en CI:** `SecurityHeadersMiddleware`, rate limiting dual (`email+IP` + `IP` global para redes NAT hospitalarias), 2FA TOTP RFC 6238 obligatorio en los 5 roles, y `QueryEfficiencyBudgetTest` asegurando complejidad SQL `O(1)` (`assertSame` entre 3 y 15 registros activos) con `SCI ~1,04 gCO₂eq/episodio`.

## 4. Acceso sin fricción y transparencia de seguridad

> Por cumplimiento de la Ley N.º 25.326, los paneles clínicos detrás de `/ingresar` exigen **2FA TOTP obligatorio** y rotación de clave inicial en producción.

Para evaluadores técnicos hoy están disponibles sin registro:
- **Pantalla pública en vivo (0 PII + Reverb `wss://`):** `https://caps.centinelafsa.site/sala-de-espera`
- **Estado del Hub analítico FastAPI:** `https://hub.centinelafsa.site/health`
- **Código fuente y releases (`v1.0.0` / `v1.1.0`):** `Gabiota2806/centinela` y portal `docs/README.md`.

## 5. Limitaciones honestas y evolución futura (`v2.0`)

- **Clave única `X-CAPS-Key`:** suficiente en etapa piloto, pero en despliegue multi-efector debe migrarse a credenciales por CAPS en `hub.caps_nodes` (formato `<caps_code>.<secreto>`) y eventualmente mTLS con la PKI de Caddy 2.
- **Calibración del modelo:** la inferencia ya consume telemetría y clima real de Open-Meteo, pero el entrenamiento base (`rf-v1.0`) utilizó series sintéticas de Formosa Capital por ausencia de histórico oficial SNVS 2.0; el pipeline está listo para reentrenar `rf-v2.0` sin modificar la API.
- **Sandbox interactivo (`v1.1`):** próximo hito dedicado (`demo.centinelafsa.site`) para permitir recorrer los 5 roles sin 2FA en un entorno aislado.
