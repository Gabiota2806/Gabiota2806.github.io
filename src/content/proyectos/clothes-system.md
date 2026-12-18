---
title: "Clothes System (VGM)"
subtitle: "ERP SaaS Multi-Inquilino y Multi-Sucursal para Roperías"
order: 2
featured: true
anchor: false
category: "SaaS Comercial · VGM"
role: "Co-fundador, Arquitectura, QA y Team Lead (equipo de 3)"
period: "Ago. 2026 – Actualidad · Release v1.4.2"
visibility: "privado_comercial"
visibilityLabel: "Privado comercial (VGM)"
diagramId: "clothes-system"
stack:
  - "PHP 8.3+ / Laravel 13"
  - "Livewire 4 + Alpine.js"
  - "Tailwind CSS v4"
  - "MariaDB 11.4 + Redis"
  - "Pest (1.474 tests)"
  - "Docker Sail + GitHub Actions"
metrics:
  - "1.474 tests Pest en verde (220 archivos de test)"
  - "43+ tablas aisladas por tenant_id con Global Scope"
  - "Cascada cambiaria de 3 APIs con fallback histórico"
  - "Ciclo comercial activo en 3 planes SaaS"
coverImage: "/images/proyectos/clothes-system/01-dashboard.webp"
coverAlt: "Dashboard principal de Clothes System con comercio de ejemplo"
gallery:
  - src: "/images/proyectos/clothes-system/01-dashboard.webp"
    alt: "Dashboard principal de Clothes System"
    caption: "Panel operativo multi-sucursal sobre un inquilino ficticio de demostración (Gabiota Boutique)."
  - src: "/images/proyectos/clothes-system/02-pos.webp"
    alt: "Terminal POS reactiva de Clothes System"
    caption: "Terminal punto de venta reactiva en Livewire 4 con soporte de talles, colores y medios de pago."
  - src: "/images/proyectos/clothes-system/03-inventario.webp"
    alt: "Catálogo e inventario distribuido por sucursal"
    caption: "Gestión de catálogo y stock distribuido por sucursal aislado por tenant_id."
  - src: "/images/proyectos/clothes-system/04-superadmin.webp"
    alt: "Consola Superadmin SaaS de Clothes System"
    caption: "Consola Superadmin para gestión de inquilinos, planes comerciales y feature flags."
summary: "Plataforma ERP SaaS multi-inquilino y multi-sucursal desarrollada en sociedad bajo VGM para tiendas de ropa. Resuelve catálogo por talles/colores, POS reactivo, stock por sucursal, cuentas corrientes, impresión térmica y facturación prepaga resiliente."
---

## 1. Problema y contexto comercial

Las tiendas de indumentaria y roperías con más de una sucursal suelen gestionar talles, colores, cambios, cuentas corrientes y cierres de caja en planillas desconectadas o sistemas de escritorio obsoletos. Bajo **VGM** (emprendimiento comercial junto a Valeria Budiño y Matías Nuñez) diseñamos un SaaS listo para operar múltiples comercios desde una sola plataforma con planes escalonados (*Inicial*, *Profesional Multi-Sucursal* y *Enterprise*).

> Por tratarse de un producto comercial propietario, el repositorio fuente es privado. Este caso documenta la arquitectura, decisiones y estándares de ingeniería aplicados sin exponer código ni datos de clientes.

## 2. Mi rol y liderazgo técnico

Como **Co-fundador, Lead Architect y QA**:
- Definí el estándar multi-inquilino, contratos financieros, revisión obligatoria de Pull Requests sin auto-merge y el flujo **Spec-Driven Development** (`docs/specs/`, `.ai/rules/`, espejo local de Jira `VC` y Quality Gate en GitHub Actions).
- Diseñé los módulos críticos de aislamiento `BelongsToTenant`, la facturación SaaS con cascada cambiaria y el sistema de impresión térmica aislada.

## 3. Decisiones técnicas clave y *trade-offs*

- **Multi-Tenancy lógico en base compartida (vs. una BD por cliente):** aplicamos el trait `BelongsToTenant` + Global Scope y el middleware `EnsureTenantIsActive` sobre `43+` tablas, con *feature flags* booleanas por plan y bypass controlado para Superadmin. Elegimos *Single DB* para mantener costos operativos bajos y migraciones instantáneas en pymes argentinas, blindando el aislamiento con tests automatizados en Pest.
- **Trazabilidad financiera estricta:** toda operación que combina movimiento de dinero y stock corre dentro de un único `DB::transaction()`. Prohibimos acoplar lógica al nombre editable de un medio de pago (`PaymentMethod::$name`), usando códigos tipados (`code`, `isCash()`) y conservando `bank_account_id` con `nullOnDelete`.
- **Resiliencia cambiaria en facturación SaaS (`HU-84`):** para emitir cobros prepagos idempotentes sin caídas ante fallos de proveedores externos, construimos una cascada `DolarApi → Bluelytics → CriptoYa` con fallback al último valor histórico en `SaasConfiguration` y ventana de *catch-up* de 10 días.
- **Impresión térmica `<= 20mm` sin popups:** en lugar de abrir ventanas emergentes bloqueadas por navegadores, el modal inyecta el HTML en un `<iframe>` oculto con reglas `@page` exactas en milímetros.

## 4. Calidad y verificación

- **1.474 pruebas automatizadas en Pest** distribuidas en `220` archivos de test + Laravel Pint en `pr-quality-gate.yml`.
- Despliegue automatizado por FTPS a Hostinger (`deploy.yml`) con exclusiones estrictas y guardia contra comandos destructivos de base de datos.

## 5. Limitaciones honestas y próximos pasos

- **Medios y archivos en nube (`HU-59`):** las fotos de prendas y logos siguen en almacenamiento local; está planificada la migración a Cloudflare R2 con conversión automática a WebP.
- **Conciliación contable avanzada (`HU-85`):** próximo sprint enfocado en conciliación bancaria/devoluciones y exportación CSV para contadores.
