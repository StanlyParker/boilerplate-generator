type SharedOptions = BackendOptions | FrontendOptions;

type FrontendOptions = {
  useTypescript: boolean;
  useTailwind: boolean;
  useEslint: boolean;
  usePrettier: boolean;
  useVitest: boolean;
};

type BackendOptions = {
  useTypescript: boolean;
  useTailwind: boolean;
  useEslint: boolean;
  usePrettier: boolean;
  useVitest: boolean;
};

type Props =
  | {
      kind: 'frontend';
      options: FrontendOptions;
      onChange: (o: FrontendOptions) => void;
    }
  | {
      kind: 'backend';
      options: BackendOptions;
      onChange: (o: BackendOptions) => void;
    };

export default function TemplateOptions(props: Props): JSX.Element {
  const { options, onChange } = props as {
    options: SharedOptions;
    onChange: (o: SharedOptions) => void;
  };
  function toggle<K extends keyof SharedOptions>(key: K) {
    onChange({ ...options, [key]: !options[key] });
  }
  return (
    <div className="space-y-2">
      {'useTypescript' in options && (
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={options.useTypescript}
            onChange={() => toggle('useTypescript')}
          />
          <span>Typescript</span>
        </label>
      )}
      {'useTailwind' in options && (
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={options.useTailwind}
            onChange={() => toggle('useTailwind')}
          />
          <span>Tailwind</span>
        </label>
      )}
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={options.useEslint} onChange={() => toggle('useEslint')} />
        <span>ESLint</span>
      </label>
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={options.usePrettier}
          onChange={() => toggle('usePrettier')}
        />
        <span>Prettier</span>
      </label>
      <label className="flex items-center gap-2">
        <input type="checkbox" checked={options.useVitest} onChange={() => toggle('useVitest')} />
        <span>Vitest</span>
      </label>
    </div>
  );
}
