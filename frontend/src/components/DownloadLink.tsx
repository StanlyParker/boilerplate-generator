type Props = { path: string };

export default function DownloadLink({ path }: Props): JSX.Element {
  const apiBase = import.meta.env.VITE_API_URL ?? 'http://localhost:4100';
  const url = `${apiBase}/download?path=${encodeURIComponent(path)}`;
  return (
    <div className="p-3 border rounded bg-slate-50">
      <p className="mb-2">Project generated successfully.</p>
      <a href={url} className="text-blue-600 underline" target="_blank" rel="noreferrer">
        Download ZIP
      </a>
    </div>
  );
}
