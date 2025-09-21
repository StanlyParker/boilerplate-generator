import GeneratorForm from '../components/GeneratorForm.jsx';

export default function App(): JSX.Element {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow">
        <div className="max-w-4xl mx-auto py-6 px-4">
          <h1 className="text-2xl font-semibold">Boilerplate Code Generator</h1>
        </div>
      </header>
      <main className="max-w-4xl mx-auto mt-8 px-4">
        <GeneratorForm />
      </main>
    </div>
  );
}
