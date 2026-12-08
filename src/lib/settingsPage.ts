// The Settings page (/settings). Imported by src/pages/settings.astro (client only).
// Everything is saved in this browser. API keys never leave it except to call Google or ElevenLabs directly.
import { h, field, check, button, select, load, save } from '@/lib/dom';
import { getSettings, setSettings } from '@/lib/taskbar';
import { THEME_LIST, getReadTheme, setReadTheme, openStyleEditor } from '@/lib/readstyle';
import { sizeControls } from '@/lib/resize';
import { raConfig, saveRaConfig } from '@/lib/readaloud';
import { getAlign, setAlign } from '@/lib/imagealign';
import type { Align } from '@/lib/imagealign';
import { listVoices, MODELS, KEY_URL, ElevenError } from '@/lib/eleven';

const GEMINI_KEY = 'vn-gemini-key';
const GEMINI_MODEL = 'vn-gemini-model';
const GEMINI_DEFAULT = 'gemini-3.8-flash'; // the same default as the world map tool
const GEMINI_URL = 'https://aistudio.google.com/app/apikey';
const ELEVEN_KEY = 'vn-elevenlabs-key';
// Everything below is exported, imported and reset together. API keys are kept apart (never exported).
const SETTING_KEYS = ['vn-settings', 'vn-ui', 'vn-style', 'vn-sizes', 'vn-ra', 'vn-export', 'vn-images', 'vn-theme', 'vn-music', 'vn-timer'];
const SECRET_KEYS = [GEMINI_KEY, GEMINI_MODEL, ELEVEN_KEY];

const get = (k: string) => { try { return localStorage.getItem(k) || ''; } catch { return ''; } };
const put = (k: string, v: string) => { try { v ? localStorage.setItem(k, v) : localStorage.removeItem(k); } catch {} };

function card(title: string, intro = ''): HTMLElement {
  const c = h('section', 'st-card');
  c.append(h('h2', '', title));
  if (intro) c.append(h('p', 'st-intro', intro));
  return c;
}
function link(label: string, href: string): HTMLAnchorElement {
  const a = h('a', 'st-link', label);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}
function download(name: string, text: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ---------- appearance ----------
function appearance(): HTMLElement {
  const c = card('Appearance', 'The site colours and the reading style for lessons.');
  const cur = get('vn-theme') || 'auto';
  c.append(
    field('Site theme', select([['light', 'Light'], ['dark', 'Dark'], ['auto', 'Match my device']], cur, (v) => {
      const html = document.documentElement;
      if (v === 'auto') {
        put('vn-theme', '');
        html.setAttribute('data-theme', window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      } else {
        put('vn-theme', v);
        html.setAttribute('data-theme', v);
      }
    })),
  );

  const chips = h('div', 'vn-themes');
  const list: HTMLButtonElement[] = [];
  for (const [id, label] of THEME_LIST) {
    const b = button(label, () => { setReadTheme(id); list.forEach((x) => x.classList.toggle('on', x === b)); }, 'vn-chip');
    b.classList.toggle('on', id === getReadTheme());
    list.push(b);
    chips.append(b);
  }
  const row = h('div', 'st-row');
  row.append(button('Edit with blocks', () => openStyleEditor('blocks')), button('Edit CSS', () => openStyleEditor('css')));
  c.append(h('p', 'st-label', 'Reading style'), chips, row);
  return c;
}

// ---------- images ----------
function images(): HTMLElement {
  const c = card('Images', 'Where pictures sit in lessons.');
  const seg = h('div', 'vn-themes');
  const opts: [Align, string][] = [['default', 'As written'], ['left', 'Left'], ['center', 'Center'], ['right', 'Right']];
  const btns: HTMLButtonElement[] = [];
  for (const [v, label] of opts) {
    const b = button(label, () => { setAlign(v); btns.forEach((x) => x.classList.toggle('on', x === b)); }, 'vn-chip');
    b.classList.toggle('on', v === getAlign());
    btns.push(b);
    seg.append(b);
  }
  const svg = "<svg xmlns='http://www.w3.org/2000/svg' width='160' height='90'><rect width='160' height='90' rx='8' fill='#E8940A'/><text x='80' y='52' font-size='16' text-anchor='middle' fill='white' font-family='sans-serif'>Image</text></svg>";
  const prev = h('div', 'prose st-prev');
  const img = h('img');
  img.src = `data:image/svg+xml,${encodeURIComponent(svg)}`;
  img.alt = 'Sample image';
  img.width = 160;
  img.height = 90;
  prev.append(img);
  c.append(seg, prev);
  return c;
}

// ---------- taskbar and sizes ----------
function taskbar(): HTMLElement {
  const c = card('Taskbar and sizes', 'How the taskbar behaves, and how wide things are.');
  c.append(
    field('Taskbar', select(
      [['always', 'Always visible'], ['collapsed', 'Collapsed (show on hover or tap)']],
      getSettings().railMode, (v) => { setSettings({ railMode: v as 'always' | 'collapsed' }); },
    )),
  );
  const host = h('div', 'st-stack');
  sizeControls(host);
  c.append(host);
  return c;
}

// ---------- study tools ----------
function studyTools(): HTMLElement {
  const c = card('Study tools', 'What is switched on when a page opens.');
  const base = { fullq: false, hide: false, ruler: false };
  const ui = load<typeof base>('vn-ui', base);
  const set = (k: keyof typeof base, v: boolean) => save('vn-ui', { ...load('vn-ui', base), [k]: v });
  c.append(
    check('Show the full question (word box and question tables) by default', ui.fullq, (v) => set('fullq', v)),
    check('Hide answers until tapped, by default', ui.hide, (v) => set('hide', v)),
    check('Reading ruler on', ui.ruler, (v) => set('ruler', v)),
  );
  return c;
}

// ---------- read aloud ----------
function readAloud(): HTMLElement {
  const c = card('Read aloud', 'The basics. Pauses, accent and pronunciation fixes are in the Read aloud tool in the taskbar.');
  const repeat = h('input');
  repeat.type = 'number'; repeat.min = '1'; repeat.max = '10'; repeat.value = String(raConfig.repeat);
  repeat.onchange = () => { raConfig.repeat = Math.min(10, Math.max(1, Math.round(Number(repeat.value)) || 1)); repeat.value = String(raConfig.repeat); saveRaConfig(); };
  c.append(
    field('Voice engine', select(
      [['device', 'Device voice'], ['eleven', 'ElevenLabs (natural AI voice, needs a key below)']],
      raConfig.engine, (v) => { raConfig.engine = v as 'device' | 'eleven'; saveRaConfig(); },
    )),
    field('Repeat each part (times)', repeat),
    field('Speed', select(
      [['0.6', 'Very slow'], ['0.7', 'Slower'], ['0.85', 'Slow'], ['1', 'Normal'], ['1.15', 'Fast']],
      String(raConfig.rate), (v) => { raConfig.rate = Number(v); saveRaConfig(); },
    )),
    check('Voice commands (continue, repeat, previous, pause, play)', raConfig.voiceCmd, (v) => { raConfig.voiceCmd = v; saveRaConfig(); }),
  );
  return c;
}

// ---------- API keys ----------
function keyBlock(opts: {
  title: string; storeKey: string; placeholder: string; getUrl: string; getLabel: string;
  test: (key: string) => Promise<string>; extra?: HTMLElement[];
}): HTMLElement {
  const box = h('div', 'st-key');
  box.append(h('h3', '', opts.title));
  const input = h('input');
  input.type = 'password';
  input.autocomplete = 'off';
  input.placeholder = opts.placeholder;
  input.value = get(opts.storeKey);
  const msg = h('p', 'vn-empty', get(opts.storeKey) ? 'A key is saved in this browser.' : 'No key saved.');
  const row = h('div', 'st-row');
  row.append(
    button('Save', () => {
      put(opts.storeKey, input.value.trim());
      msg.textContent = input.value.trim() ? 'Saved in this browser.' : 'No key saved.';
    }, 'vn-btn primary'),
    button('Test', async () => {
      const k = input.value.trim();
      if (!k) { msg.textContent = 'Paste a key first.'; return; }
      msg.textContent = 'Testing…';
      try { msg.textContent = await opts.test(k); } catch (e: any) { msg.textContent = e?.message || 'The test failed.'; }
    }),
    button('Remove', () => { put(opts.storeKey, ''); input.value = ''; msg.textContent = 'Key removed.'; }),
  );
  box.append(field('Key', input), row, link(opts.getLabel, opts.getUrl), ...(opts.extra ?? []), msg);
  return box;
}

function apiKeys(): HTMLElement {
  const c = card('API keys', 'Your own keys, kept only in this browser. They are sent straight to Google or ElevenLabs and nowhere else. Do not share them.');

  const model = h('input');
  model.value = get(GEMINI_MODEL) || GEMINI_DEFAULT;
  model.onchange = () => put(GEMINI_MODEL, model.value.trim() === GEMINI_DEFAULT ? '' : model.value.trim());
  c.append(keyBlock({
    title: 'Gemini (rephrase, answer modes, map tool)',
    storeKey: GEMINI_KEY,
    placeholder: 'Paste your Gemini key',
    getUrl: GEMINI_URL,
    getLabel: 'Get a free Gemini key (opens Google AI Studio)',
    extra: [field('Model (change this if Google retires it)', model)],
    test: async (key) => {
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1', { headers: { 'x-goog-api-key': key } });
      if (r.ok) return 'The key works.';
      let why = '';
      try { why = (await r.json())?.error?.message || ''; } catch {}
      throw new Error(why || `Google rejected the key (${r.status}).`);
    },
  }));

  const eModel = select(MODELS, raConfig.elModel, (v) => { raConfig.elModel = v; saveRaConfig(); });
  c.append(keyBlock({
    title: 'ElevenLabs (natural read-aloud voice)',
    storeKey: ELEVEN_KEY,
    placeholder: 'Paste your ElevenLabs key',
    getUrl: KEY_URL,
    getLabel: 'Get a key (opens ElevenLabs)',
    extra: [field('Quality', eModel)],
    test: async (key) => {
      try {
        const voices = await listVoices(key);
        return `The key works. ${voices.length} voice${voices.length === 1 ? '' : 's'} available.`;
      } catch (e: any) {
        throw new Error(e instanceof ElevenError ? e.message : 'Could not reach ElevenLabs.');
      }
    },
  }));
  return c;
}

// ---------- your data ----------
function data(): HTMLElement {
  const c = card('Your data', 'Export your settings, bring them to another device, or start fresh. API keys are never exported.');
  const file = h('input');
  file.type = 'file';
  file.accept = '.json,application/json';
  file.hidden = true;
  file.onchange = async () => {
    const f = file.files?.[0];
    if (!f) return;
    try {
      const j = JSON.parse(await f.text());
      const d = j?.data;
      if (j?.app !== 'viduraniti' || !d || typeof d !== 'object') throw new Error('bad file');
      for (const [k, v] of Object.entries(d)) if (SETTING_KEYS.includes(k) && typeof v === 'string') put(k, v);
      location.reload();
    } catch {
      msg.textContent = 'That file is not a ViduraNiti settings file.';
    }
    file.value = '';
  };
  const msg = h('p', 'vn-empty');
  let withKeys = false;
  const row = h('div', 'st-row');
  row.append(
    button('Export settings', () => {
      const out: Record<string, string> = {};
      for (const k of SETTING_KEYS) { const v = get(k); if (v) out[k] = v; }
      download('viduraniti-settings.json', JSON.stringify({ app: 'viduraniti', version: 1, data: out }, null, 2));
    }),
    button('Import settings', () => file.click()),
  );
  c.append(
    row, file,
    check('Also remove my API keys when resetting', false, (v) => { withKeys = v; }),
    button('Reset all settings', () => {
      if (!confirm('Reset every setting on this device?')) return;
      for (const k of SETTING_KEYS) put(k, '');
      if (withKeys) for (const k of SECRET_KEYS) put(k, '');
      location.reload();
    }),
    msg,
  );
  return c;
}

const root = document.getElementById('st-root');
if (root) root.append(appearance(), images(), taskbar(), studyTools(), readAloud(), apiKeys(), data());
