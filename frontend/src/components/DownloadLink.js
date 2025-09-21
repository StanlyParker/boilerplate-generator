import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function DownloadLink({ path }) {
    const apiBase = import.meta.env.VITE_API_URL ?? 'http://localhost:4100';
    const url = `${apiBase}/download?path=${encodeURIComponent(path)}`;
    return (_jsxs("div", { className: "p-3 border rounded bg-slate-50", children: [_jsx("p", { className: "mb-2", children: "Project generated successfully." }), _jsx("a", { href: url, className: "text-blue-600 underline", target: "_blank", rel: "noreferrer", children: "Download ZIP" })] }));
}
