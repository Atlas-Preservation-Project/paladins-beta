import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const news = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/news" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date().optional(),
    categories: z.array(z.string()).default([]),
    excerpt: z.string().optional(),
    image: z.string(),
    postId: z.number().int().optional(),
    order: z.number().int().optional(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { news };
