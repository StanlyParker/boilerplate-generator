import { z } from 'zod';

export const TemplateOptionsSchema = z.object({
  useTypescript: z.boolean().default(true),
  useTailwind: z.boolean().default(true),
  useEslint: z.boolean().default(true),
  usePrettier: z.boolean().default(true),
  useVitest: z.boolean().default(true),
});

export const TemplateInputSchema = z.object({
  name: z
    .string()
    .min(1)
    .regex(/^[a-zA-Z0-9\-_]+$/, 'name must be alphanumerical, -, or _'),
  description: z.string().max(200).nullish(),
  author: z.string().nullish(),
  license: z.string().optional(),
  frontend: z.object({
    framework: z.enum(['react', 'vue', 'svelte']),
    options: TemplateOptionsSchema,
  }),
  backend: z.object({
    framework: z.enum(['node', 'express', 'fastify']),
    options: TemplateOptionsSchema,
  }),
});

export type TemplateInput = z.infer<typeof TemplateInputSchema>;

export function validateTemplateInput(
  payload: unknown,
): { success: true; data: TemplateInput } | { success: false; error: string } {
  const result = TemplateInputSchema.safeParse(payload);
  if (!result.success) {
    const errorMessages = result.error.issues.map((issue) => {
      const path = issue.path.join('.') || '(root)';
      return `${path}: ${issue.message}`;
    });
    return { success: false, error: errorMessages.join('; ') };
  }
  return { success: true, data: result.data };
}
