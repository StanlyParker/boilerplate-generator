export type FrontendOptions = {
  useTypescript: boolean;
  useTailwind?: boolean;
  useEslint: boolean;
  usePrettier: boolean;
  useVitest: boolean;
};

export type BackendOptions = {
  useTypescript: boolean;
  useTailwind?: boolean;
  useEslint: boolean;
  usePrettier: boolean;
  useVitest: boolean;
};

export type TemplateInput = {
  name: string;
  description?: string;
  author?: string;
  license?: string;
  frontend: {
    framework: 'react';
    options: FrontendOptions;
  };
  backend: {
    framework: 'node';
    options: BackendOptions;
  };
};
