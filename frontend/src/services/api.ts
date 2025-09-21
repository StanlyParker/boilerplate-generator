import axios from 'axios';
import { TemplateInput } from '../types/types';

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:4100';

export async function generateTemplate(payload: TemplateInput): Promise<{ zipPath: string }> {
  const resp = await axios.post<{ zipPath: string }>(
    `${API_BASE}/api/templates/generate`,
    payload,
    {
      headers: { 'Content-Type': 'application/json' },
    }
  );
  return resp.data;
}
