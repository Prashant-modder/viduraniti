// ElevenLabs text-to-speech client (client only). The student's own API key is kept in this browser (localStorage) and is
// sent only to api.elevenlabs.io. Audio is cached per (voice, model, text) so repeats cost one request.
const API = 'https://api.elevenlabs.io/v1';
export const KEY_URL = 'https://elevenlabs.io/app/settings/api-keys';
const KEY = 'vn-elevenlabs-key';

export const MODELS: [string, string][] = [
  ['eleven_flash_v2_5', 'Flash v2.5 (cheapest, fast)'],
  ['eleven_multilingual_v2', 'Multilingual v2 (steadiest)'],
  ['eleven_v4', 'Eleven v4 (newest)'],
];
export const DEFAULT_MODEL = MODELS[0][0];
export const FALLBACK_VOICE = { id: 'JBFqnCBsd6RMkjVDRZzb', name: 'George' }; // the example voice in ElevenLabs' docs

export const keyStore = {
  get: (): string => { try { return localStorage.getItem(KEY) || ''; } catch { return ''; } },
  set: (k: string) => { try { k ? localStorage.setItem(KEY, k) : localStorage.removeItem(KEY); } catch {} },
};

export class ElevenError extends Error {
  status: number;
  constructor(message: string, status: number) { super(message); this.status = status; }
}

async function readError(r: Response): Promise<ElevenError> {
  let msg = '';
  try {
    const j = await r.json();
    const d = j?.detail;
    msg = typeof d === 'string' ? d : d?.message || '';
  } catch {}
  if (r.status === 401) msg = 'ElevenLabs rejected the key.';
  return new ElevenError(msg || `ElevenLabs error ${r.status}.`, r.status);
}

export interface Voice { id: string; name: string; note: string; accent: string; gender: string }

export async function listVoices(key: string): Promise<Voice[]> {
  const r = await fetch(`${API}/voices`, { headers: { 'xi-api-key': key } });
  if (!r.ok) throw await readError(r);
  const j = await r.json();
  return (j.voices ?? []).map((v: any): Voice => {
    const accent = String(v.labels?.accent ?? '').toLowerCase();
    const gender = String(v.labels?.gender ?? '').toLowerCase();
    return { id: String(v.voice_id), name: String(v.name), accent, gender, note: [accent, gender].filter(Boolean).join(', ') };
  });
}

// Best quality first; falls back if the plan does not allow the format.
const FORMATS = ['mp3_44100_128', 'mp3_44100_64', 'mp3_22050_32'];
let fmt = 0;
const cache = new Map<string, string>();

export async function speechUrl(
  key: string, voice: string, model: string, text: string, prev?: string, next?: string, signal?: AbortSignal,
): Promise<string> {
  const ck = `${voice}|${model}|${text}`;
  const hit = cache.get(ck);
  if (hit) return hit;
  const body: Record<string, string> = { text, model_id: model };
  if (prev) body.previous_text = prev; // keeps the tone flowing between sentences
  if (next) body.next_text = next;
  for (;;) {
    const r = await fetch(`${API}/text-to-speech/${encodeURIComponent(voice)}?output_format=${FORMATS[fmt]}`, {
      method: 'POST',
      headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal,
    });
    if (r.ok) {
      const url = URL.createObjectURL(await r.blob());
      cache.set(ck, url);
      if (cache.size > 80) {
        const oldest = cache.keys().next().value as string;
        URL.revokeObjectURL(cache.get(oldest)!);
        cache.delete(oldest);
      }
      return url;
    }
    const err = await readError(r);
    if ([400, 403, 422].includes(r.status) && fmt < FORMATS.length - 1 && /format|tier|plan|subscription|upgrade/i.test(err.message)) { fmt++; continue; }
    throw err;
  }
}
