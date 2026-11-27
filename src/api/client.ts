import type { DemoResponse } from '../types';

const baseUrl = (import.meta.env.VITE_API_BASE_URL || (import.meta.env.PROD ? 'https://api.wangyuchang.icu' : '')).replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(public status: number, message: string) { super(message); }
}

export async function runDemo(projectId: string, input: string, signal?: AbortSignal): Promise<DemoResponse> {
  const response = await fetch(`${baseUrl}/api/projects/${encodeURIComponent(projectId)}/demo`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ input }),
    signal,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const message = typeof data?.detail?.message === 'string' ? data.detail.message : '请求失败，请稍后重试。';
    throw new ApiError(response.status, message);
  }
  if (data?.project_id !== projectId || typeof data?.output !== 'string') throw new Error('接口返回格式有误。');
  return data;
}
