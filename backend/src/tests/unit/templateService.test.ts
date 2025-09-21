import fs from 'fs-extra';
import path from 'path';
import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { generateProjectTemplate } from '../../services/templateService.js';
import { TemplateInput } from '../../validators/templateValidators.js';

const tmpWorkSpace = path.join(process.cwd(), 'test workspace');

describe('templateService', () => {
  beforeEach(async () => {
    await fs.remove(tmpWorkSpace).catch(() => {});
    await fs.ensureDir(tmpWorkSpace);
  });

  afterEach(async () => {
    await fs.remove(tmpWorkSpace).catch((err) => console.warn('Cleanup failed', err));
  });

  it('generates a project scaffold and returns zip path', async () => {
    const payload: TemplateInput = {
      name: 'testproj',
      description: 'a test project',
      author: 'tester',
      license: 'MIT',
      frontend: {
        framework: 'react',
        options: {
          useEslint: true,
          usePrettier: true,
          useTailwind: true,
          useTypescript: true,
          useVitest: true,
        },
      },
      backend: {
        framework: 'node',
        options: {
          useEslint: true,
          usePrettier: true,
          useTailwind: true,
          useTypescript: true,
          useVitest: true,
        },
      },
    };

    const zipPath = await generateProjectTemplate(payload, tmpWorkSpace);
    expect(zipPath).toMatch(/\.zip$/);
    const exists = await fs.pathExists(zipPath);
    expect(exists).toBe(true);
  });
});
