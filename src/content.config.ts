import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/proyectos' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    order: z.number().int().positive(),
    featured: z.boolean().default(true),
    anchor: z.boolean().default(false),
    category: z.string(),
    role: z.string(),
    period: z.string(),
    visibility: z.enum(['publico', 'privado_comercial', 'privado_personal']),
    visibilityLabel: z.string(),
    diagramId: z.enum(['centinela', 'clothes-system', 'finanzas-pro', 'atajaderos-formosa']),
    stack: z.array(z.string()),
    metrics: z.array(z.string()),
    repoUrl: z.url().optional(),
    docsUrl: z.url().optional(),
    liveUrl: z.url().optional(),
    liveLabel: z.string().optional(),
    healthUrl: z.url().optional(),
    videoUrl: z.url().optional(),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    gallery: z
      .array(
        z.object({
          src: z.string(),
          alt: z.string(),
          caption: z.string(),
        }),
      )
      .default([]),
    summary: z.string(),
  }),
});

export const collections = { proyectos };
