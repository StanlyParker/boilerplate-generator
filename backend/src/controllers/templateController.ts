import { Request, Response } from 'express';
import path from 'path';
import { TemplateInput, validateTemplateInput } from '../validators/templateValidators.js';
import { generateProjectTemplate } from '../services/templateService.js';
import logger from '../utils/logger.js';

export async function generateTemplate(req: Request, res: Response): Promise<void> {
  const parseResult = validateTemplateInput(req.body);
  if (!parseResult.success) {
    res.status(400).json({ errors: parseResult.error });
    return;
  }

  const payload: TemplateInput = parseResult.data;

  try {
    const workspaceRoot = process.env.WORKSPACE_ROOT ?? path.resolve(process.cwd(), '../workspace');
    const zipPath = await generateProjectTemplate(payload, workspaceRoot);
    res.status(201).json({ message: 'generated', zipPath });
  } catch (err) {
    logger.info({ err }, 'generateTemplate failed');
    res.status(500).json({ error: 'Failed to generate template' });
  }
}
