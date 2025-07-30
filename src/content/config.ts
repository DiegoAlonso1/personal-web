import { defineCollection, z } from 'astro:content';

// const blogCollection = defineCollection({
//   schema: z.object({
//     title: z.string(),
//     description: z.string(),
//     pubDate: z.coerce.date(),
//     updatedDate: z.coerce.date().optional(),
//     author: z.string(),
//     image: z.string().optional(),
//     tags: z.array(z.string()).optional(),
//     draft: z.boolean().optional(),
//     featured: z.boolean().optional(),
//     theme: z.string().optional(),
//   }),
// });

const coursesCollection = defineCollection({
  schema: z.object({
    title: z.string(),
    description: z.string(),
    category: z.string(),
    active: z.boolean().optional(),
    order: z.number().optional(),
    coverImage: z.string().optional(),
  }),
});

// export const collections = {
//   'blog': blogCollection,
//   'courses': coursesCollection,
// } as const;


// import { defineCollection, z } from 'astro:content';

// Definición del esquema para la colección de blog
const blogCollection = defineCollection({
  // Tipo de colección: 'content' para archivos MDX/Markdown
  type: 'content',
  schema: z.object({
    // Título del post - Requerido
    title: z.string().min(1, "El título es requerido"),

    // Descripción para SEO y previews - Requerido
    description: z.string().min(1, "La descripción es requerida"),

    // Fecha de publicación - Requerida
    pubDate: z.coerce.date(),

    // Fecha de actualización - Opcional
    updatedDate: z.coerce.date().optional(),

    // Información del autor - Requerida
    author: z.object({
      fullName: z.string(),
      avatar: z.string()//.url(),
      // Podrías agregar más campos como bio, redes sociales, etc.
    }),

    // Imagen principal del post - Opcional
    image: z.string(),//.url().optional(),

    // URL de la imagen de previsualización para redes sociales - Opcional
    ogImage: z.string().url().optional(),

    // Tags para categorización - Array de strings
    tags: z.array(z.string()).default([]),

    // Tema principal del post
    theme: z.enum([
      'tech',
      'personal-development',
      'tutorial',
      'thoughts',
      'other'
    ]),

    // Post destacado en la página principal del blog
    featured: z.boolean().default(false),

    // Borrador - No se muestra en producción si es true
    draft: z.boolean().default(true),

    // Tiempo estimado de lectura en minutos - Opcional
    readingTime: z.number().positive().optional(),

    // Nivel de dificultad para posts técnicos - Opcional
    difficulty: z.enum(['beginner', 'intermediate', 'advanced']).optional(),

    // Series de blog - Opcional
    // Para agrupar posts relacionados
    series: z.object({
      name: z.string(),
      order: z.number().positive(),
    }).optional(),

    // Canonical URL - Opcional
    // Para posts que existen en otros sitios
    canonical: z.string().url().optional(),

    // Metadatos personalizados - Opcional
    // Para cualquier metadata adicional que puedas necesitar
    meta: z.record(z.any()).optional(),
  }),
});

// // Exporta las colecciones
// export const collections = {
//   blog,
//   // Aquí puedes agregar más colecciones en el futuro
//   // Por ejemplo: projects, courses, etc.
// };


export const collections = {
  'blog': blogCollection,
  // 'courses': coursesCollection,
} as const;