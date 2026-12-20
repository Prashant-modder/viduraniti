// Taskbar settings + tool registry. Client-side only: import it from <script> blocks, never from frontmatter.
// A feature adds itself to the taskbar with registerTool(); Taskbar.astro only renders what is registered.

export type Scope = 'all' | 'solutions' | 'reading'; // 'reading' = any page with <main class="chapter-main"> (lessons, Reader)

export interface Tool {
  id: string;
  label: string;
  icon: string;                       // trusted inline <svg> string (stroke="currentColor")
  scope?: Scope;                      // 'solutions' = solutions pages only; 'reading' = lessons and the Reader. Default 'all'.
  order?: number;                     // lower = higher in the rail. Default 50.
  toggle?: boolean;                   // shows a pressed state; onClick receives the new state
  onClick?: (active: boolean) => void;
  panel?: (el: HTMLElement) => void;  // fills the side panel when the tool is clicked
}

export interface Settings {
  railMode: 'always' | 'collapsed';
}

const KEY = 'vn-settings';
const DEFAULTS: Settings = { railMode: 'always' };
const RAIL_MODES = ['always', 'collapsed'];

export function getSettings(): Settings {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}');
    return { railMode: RAIL_MODES.includes(raw.railMode) ? raw.railMode : DEFAULTS.railMode };
  } catch {
    return { ...DEFAULTS };
  }
}

export function setSettings(patch: Partial<Settings>): Settings {
  const next = { ...getSettings(), ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch {}
  window.dispatchEvent(new CustomEvent('vn:settings', { detail: next }));
  return next;
}

// Registry lives on window so every bundle shares one list.
interface Store { tools: Map<string, Tool>; active: Set<string> }
const store = (): Store => {
  const w = window as any;
  return (w.__vnTaskbar ||= { tools: new Map(), active: new Set() });
};

export function registerTool(tool: Tool): void {
  store().tools.set(tool.id, tool);
  window.dispatchEvent(new Event('vn:tools'));
}

export function listTools(): Tool[] {
  return [...store().tools.values()].sort((a, b) => (a.order ?? 50) - (b.order ?? 50));
}

export const isActive = (id: string): boolean => store().active.has(id);

export function setToolActive(id: string, on: boolean): void {
  on ? store().active.add(id) : store().active.delete(id);
  window.dispatchEvent(new Event('vn:tools'));
}
