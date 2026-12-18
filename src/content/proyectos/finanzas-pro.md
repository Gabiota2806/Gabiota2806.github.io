---
title: "Organización Financiera (Finanzas Pro)"
subtitle: "Plataforma Web + Android de Finanzas Personales con IA y Offline-First"
order: 3
featured: true
anchor: false
category: "Producto Personal · Web + Android"
role: "Autor único (Full Stack Laravel + React/TS + Capacitor)"
period: "2026 · Release v1.3.0 en producción"
visibility: "privado_personal"
visibilityLabel: "Privado personal · Web + Android"
diagramId: "finanzas-pro"
stack:
  - "Laravel 13 + Sanctum"
  - "Inertia.js + React 19 + TypeScript"
  - "Tailwind CSS + Headless UI"
  - "Capacitor 8 (Android + Biometría)"
  - "MariaDB 11"
  - "Google Gemini API (Proxy + TTL)"
metrics:
  - "122 tests PHPUnit + 18 specs E2E en Playwright"
  - "Sincronización Offline-First híbrida Last-Write-Wins"
  - "APK Android ligero con biometría nativa y fallback offline"
  - "Proxy Gemini con fallback determinístico y purga TTL 24h"
coverImage: "/images/proyectos/finanzas-pro/01-dashboard.webp"
coverAlt: "Dashboard principal de Finanzas Pro con datos ficticios"
gallery:
  - src: "/images/proyectos/finanzas-pro/01-dashboard.webp"
    alt: "Dashboard principal de Finanzas Pro"
    caption: "Panel general en React 19 + TypeScript (datos ficticios de demostración en estándar es-AR)."
  - src: "/images/proyectos/finanzas-pro/02-registro-rapido.webp"
    alt: "Vista de registro rápido de movimientos en Finanzas Pro"
    caption: "Registro rápido de movimientos con soporte offline-first y sincronización Last-Write-Wins."
  - src: "/images/proyectos/finanzas-pro/03-cuentas-bolsas.webp"
    alt: "Gestión de cuentas remuneradas y bolsas presupuestarias"
    caption: "Cuentas remuneradas con acreditación diaria de TNA y bolsas presupuestarias."
  - src: "/images/proyectos/finanzas-pro/04-asistente-ia.webp"
    alt: "Asistente financiero IA con proxy Gemini"
    caption: "Asistente IA con proxy seguro en Laravel, fallback determinístico y purga TTL 24h."
summary: "Aplicación personal web y Android adaptada al estándar financiero argentino (es-AR): billeteras remuneradas con acreditación diaria de TNA, bóveda multi-divisa, bolsas presupuestarias, deudas P2P con división de gastos, sincronización offline-first y asistente IA seguro."
---

## 1. Problema y motivación

Las apps genéricas de gastos no contemplan dinámicas cotidianas de Argentina: billeteras virtuales que acreditan intereses diarios por TNA, bóvedas multi-divisa, gastos compartidos P2P con compensación cruzada y uso frecuente desde el celular con conectividad intermitente. Construí **Finanzas Pro** como sistema de uso real diario (web + APK Android) aplicando rigor de producto.

> El repositorio y la instancia productiva en Hostinger son privados para proteger información financiera real; en esta ficha se muestran capturas limpias generadas con datos ficticios de demostración.

## 2. Decisiones técnicas clave y *trade-offs*

- **Sincronización Offline-First híbrida (Snapshot + Relacional):** el frontend en React 19 + TypeScript opera inmediatamente contra `localStorage` aislado por usuario (`finanzas_state_user_{id}`) y sincroniza con debounce vía `useAutoSync`. En el backend, `FinanzasSyncService` resuelve conflictos mediante *Last-Write-Wins* (`client_updated_at`) dentro de `DB::transaction()` con `lockForUpdate()`, manteniendo consistentes tanto el snapshot JSON como las 12 tablas normalizadas.
- **Mobile Shell Android con Capacitor 8 sin recompilar APK:** en lugar de empaquetar el bundle estático dentro del APK, `mobile-shell/index.html` valida biometría nativa (`@capgo/capacitor-native-biometric`) y conectividad contra `/up` antes de cargar el origen HTTPS de producción, mostrando una vista offline elegante si no hay red. Así cada deploy web actualiza la app Android sin redistribuir el APK.
- **Asistente IA con guardrails y degradación controlada:** `GeminiAiService` mantiene la `GEMINI_API_KEY` exclusivamente en el servidor, inyecta el contexto patrimonial real del usuario autenticado, aplica fallback entre modelos y **degrada a un motor determinístico local** si la API falla. Al parsear comandos en lenguaje natural exige `understood === true && amount > 0` antes de impactar contabilidad, y el scheduler purga sesiones inactivas mayores a 24 horas (`ai:prune-expired-chats`).
- **Motor contable y P2P atómico:** toda edición aplica reversión exacta (`accountingEngine.ts`), admite pagos divididos entre múltiples cuentas (`account_splits`) y resuelve divisiones P2P mediante *Strategy Pattern* con compensación FIFO.

## 3. Calidad y verificación

- **122 pruebas PHPUnit** en backend + tests unitarios Node + **18 pruebas E2E con Playwright** validando flujos completos en navegador.
- Workflow de despliegue FTPS a Hostinger con guardia automatizada que impide subir o ejecutar `migrate:fresh` / `db:wipe`.

## 4. Limitaciones honestas y próximos pasos

- **Resolución de conflictos LWW:** *Last-Write-Wins* es ideal para uso individual multi-dispositivo, pero no serviría para edición concurrente colaborativa (requeriría CRDTs o *event sourcing*).
- **Bot de Telegram por inquilino (`HU-08`):** próximo módulo planificado con webhook aislado por secreto y tokens cifrados en base de datos.
