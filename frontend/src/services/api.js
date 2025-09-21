import axios from 'axios';
const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:4100';
export async function generateTemplate(payload) {
    const resp = await axios.post(`${API_BASE}/api/templates/generate`, payload, {
        headers: { 'Content-Type': 'application/json' },
    });
    return resp.data;
}
