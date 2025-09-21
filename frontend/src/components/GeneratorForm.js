import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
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
const defaultData = {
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
export default function GeneratorForm() {
    const [form, setForm] = useState(defaultData);
    const [error, setError] = useState(null);
    const [zipPath, setZipPath] = useState(null);
    const [loading, setLoading] = useState(false);
    function update(key, value) {
        setForm((prev) => ({ ...prev, [key]: value }));
    }
    async function onSubmit(e) {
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
        }
        catch (err) {
            setError(err.message ?? 'Unknown error');
        }
        finally {
            setLoading(false);
        }
    }
    return (_jsxs("form", { onSubmit: onSubmit, className: "bg-white p-6 rounded shadow", children: [_jsx("label", { className: "block mb-2 font-medium", children: "Project name" }), _jsx("input", { value: form.name, onChange: (e) => update('name', e.target.value), className: "w-full border rounded px-3 py-2 mb-4", placeholder: "my-app", required: true }), _jsx("label", { className: "blok mb-2 font-medium", children: "Description" }), _jsx("input", { value: form.description ?? '', onChange: (e) => update('description', e.target.value), className: "w-full border rounded px-3 py-2 mb-4", placeholder: "Short description" }), _jsx("label", { className: "block mb-2 font-medium", children: "Author" }), _jsx("input", { value: form.author ?? '', onChange: (e) => update('author', e.target.value), className: "w-full border rounded px-3 py-2 mb-4", placeholder: "Your name" }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-semibold mb-2", children: "Frontend options" }), _jsx(TemplateOptions, { options: form.frontend.options, onChange: (opts) => update('frontend', { ...form.frontend, options: opts }), kind: "frontend" })] }), _jsxs("div", { children: [_jsx("h3", { className: "font-semibold mb-2", children: "Backend options" }), _jsx(TemplateOptions, { options: form.backend.options, onChange: (opts) => update('backend', { ...form.backend, options: opts }), kind: "backend" })] })] }), error && _jsx("div", { className: "mt-4 text-red-600", children: error }), _jsxs("div", { className: "mt-6 flex gap-3", children: [_jsx("button", { type: "submit", className: "bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-60", disabled: loading, children: loading ? 'Generating...' : 'Generate' }), _jsx("button", { type: "button", className: "px-4 py-2 border rounded", onClick: () => {
                            setForm(defaultData);
                            setZipPath(null);
                            setError(null);
                        }, children: "Reset" })] }), zipPath && (_jsx("div", { className: "mt-4", children: _jsx(DownloadLink, { path: zipPath }) }))] }));
}
