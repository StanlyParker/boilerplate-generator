#!/usr/bin/env node
import 'dotenv/config';
import { Command } from 'commander';
import path from 'path';
import fs from 'fs-extra';
import logger from '../utils/logger.js';
import { generateProjectTemplate } from '../services/templateService.js';
import { TemplateInput } from '../validators/templateValidators.js';

const program = new Command();

program.name('generate-boilerplate').description('Generate a project scaffold').version('1.0.0');

program
  .command('generate')
  .description('Generate a project')
  .argument('<json>', 'path to JSON file with template input')
  .option(
    '-o, --out <dir>',
    'workspace root',
    process.env.WORKSPACE_ROOT ?? path.join(process.cwd(), '../workspace'),
  )
  .action(async (json: string, options: { out: string }) => {
    try {
      const file = await fs.readFile(json, 'utf-8');
      const payload = JSON.parse(file) as TemplateInput;
      const zipPath = await generateProjectTemplate(payload, options.out);
      logger.info({ zipPath }, 'Project generated');
    } catch (err) {
      logger.error({ err }, 'CLI failed');
      process.exit(1);
    }
  });

program.parse(process.argv);
