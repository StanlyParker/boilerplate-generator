import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export default function TemplateOptions(props) {
    const { options, onChange } = props;
    function toggle(key) {
        onChange({ ...options, [key]: !options[key] });
    }
    return (_jsxs("div", { className: "space-y-2", children: ['useTypescript' in options && (_jsxs("label", { className: "flex items-center gap-2", children: [_jsx("input", { type: "checkbox", checked: options.useTypescript, onChange: () => toggle('useTypescript') }), _jsx("span", { children: "Typescript" })] })), 'useTailwind' in options && (_jsxs("label", { className: "flex items-center gap-2", children: [_jsx("input", { type: "checkbox", checked: options.useTailwind, onChange: () => toggle('useTailwind') }), _jsx("span", { children: "Tailwind" })] })), _jsxs("label", { className: "flex items-center gap-2", children: [_jsx("input", { type: "checkbox", checked: options.useEslint, onChange: () => toggle('useEslint') }), _jsx("span", { children: "ESLint" })] }), _jsxs("label", { className: "flex items-center gap-2", children: [_jsx("input", { type: "checkbox", checked: options.usePrettier, onChange: () => toggle('usePrettier') }), _jsx("span", { children: "Prettier" })] }), _jsxs("label", { className: "flex items-center gap-2", children: [_jsx("input", { type: "checkbox", checked: options.useVitest, onChange: () => toggle('useVitest') }), _jsx("span", { children: "Vitest" })] })] }));
}
