import React, { useState } from 'react';
import { z } from 'zod';
import { generateTemplate } from '../services/api';
import TemplateOptions from './TemplateOptions';
import DownloadLink from './DownloadLink';

const TemplateSchema = z.object({
  name: z
    .string()
    .min(1)
    .regex(/^[a-zA-Z0-9\-_]+$/),
  description: z.string().max(200).optional(),
  author: z.string().optional(),
  license: z.string().optional(),
  frontend: z.object({
    framework: z.literal('react'),
    options: z.object({
      useTypescript: z.boolean(),
      useTailwind: z.boolean(),
      useEslint: z.boolean(),
      usePrettier: z.boolean(),
      useVitest: z.boolean(),
    }),
  }),
  backend: z.object({
    framework: z.literal('node'),
    options: z.object({
      useTypescript: z.boolean(),
      useTailwind: z.boolean(),
      useEslint: z.boolean(),
      usePrettier: z.boolean(),
      useVitest: z.boolean(),
    }),
  }),
});

type FormData = z.infer<typeof TemplateSchema>;

const defaultData: FormData = {
  name: '',
  description: '',
  author: '',
  license: 'MIT',
  frontend: {
    framework: 'react',
    options: {
      useTypescript: true,
      useTailwind: true,
      useEslint: true,
      usePrettier: true,
      useVitest: true,
    },
  },
  backend: {
    framework: 'node',
    options: {
      useTypescript: true,
      useTailwind: true,
      useEslint: true,
      usePrettier: true,
      useVitest: true,
    },
  },
};

export default function GeneratorForm(): JSX.Element {
  const [form, setForm] = useState<FormData>(defaultData);
  const [error, setError] = useState<string | null>(null);
  const [zipPath, setZipPath] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const parsed = TemplateSchema.safeParse(form);
    if (!parsed.success) {
      const messages = parsed.error.issues.map((issue) => {
        return `${issue.path.join('.')} - ${issue.message}`;
      });

      setError(messages.join('\n'));
      return;
    }
    setLoading(true);
    try {
      const resp = await generateTemplate(parsed.data);
      setZipPath(resp.zipPath);
    } catch (err: unknown) {
      setError((err as Error).message ?? 'Unknown error');
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="bg-white p-6 rounded shadow">
      <label className="block mb-2 font-medium">Project name</label>
      <input
        value={form.name}
        onChange={(e) => update('name', e.target.value)}
        className="w-full border rounded px-3 py-2 mb-4"
        placeholder="my-app"
        required={true}
      />

      <label className="blok mb-2 font-medium">Description</label>
      <input
        value={form.description ?? ''}
        onChange={(e) => update('description', e.target.value)}
        className="w-full border rounded px-3 py-2 mb-4"
        placeholder="Short description"
      />

      <label className="block mb-2 font-medium">Author</label>
      <input
        value={form.author ?? ''}
        onChange={(e) => update('author', e.target.value)}
        className="w-full border rounded px-3 py-2 mb-4"
        placeholder="Your name"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-2">Frontend options</h3>
          <TemplateOptions
            options={form.frontend.options}
            onChange={(opts) => update('frontend', { ...form.frontend, options: opts })}
            kind="frontend"
          />
        </div>
        <div>
          <h3 className="font-semibold mb-2">Backend options</h3>
          <TemplateOptions
            options={form.backend.options}
            onChange={(opts) => update('backend', { ...form.backend, options: opts })}
            kind="backend"
          />
        </div>
      </div>

      {error && <div className="mt-4 text-red-600">{error}</div>}

      <div className="mt-6 flex gap-3">
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60"
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate'}
        </button>
        <button
          type="button"
          className="px-4 py-2 border rounded"
          onClick={() => {
            setForm(defaultData);
            setZipPath(null);
            setError(null);
          }}
        >
          Reset
        </button>
      </div>

      {zipPath && (
        <div className="mt-4">
          <DownloadLink path={zipPath} />
        </div>
      )}
    </form>
  );
}
