import request from 'supertest';
import { describe, it, expect, beforeAll, afterAll } from 'vitest';
import fs from 'fs-extra';
import path from 'path';
import app from '../../app.js';
import { TemplateInput } from '../../validators/templateValidators.js';
import { console } from 'inspector';

const tmpWorkSpace = path.join(process.cwd(), 'test-integ-workspace');

describe('templateRoutes', () => {
  beforeAll(async () => {
    process.env.WORKSPACE_ROOT = tmpWorkSpace;
    await fs.remove(tmpWorkSpace).catch((err) => console.warn('Cleanup failed', err));
    await fs.ensureDir(tmpWorkSpace);
  });

  afterAll(async () => {
    await fs.remove(tmpWorkSpace).catch((err) => console.warn('Cleanup failed', err));
  });

  it('POST /api/templates/generate returns 201 and zip path', async () => {
    const payload: TemplateInput = {
      name: 'integproj',
      description: 'integration test',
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

    const res = await request(app).post('/api/templates/generate').send(payload).expect(201);
    expect(res.body).toHaveProperty('zipPath');
    const exists = await fs.pathExists(res.body.zipPath as string);
    expect(exists).toBe(true);
  });
});
