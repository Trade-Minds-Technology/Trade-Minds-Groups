// The content repository boundary: what exists, what may be shown, and in which mode.
export type Stage = 'preview' | 'product-review' | 'evidence-pending' | 'draft-only' | 'approved';
export type Mode = 'review' | 'public';
export interface RouteRecord { id: number; title: string | null; path: string | null; stage: Stage; purpose: string; next: string | null; tagline?: string; ctaLabel?: string; masterPages: number[] }

/** Review mode shows everything with a destination; public mode requires explicit approval. A preview record alone is never consent to publish. */
export function isVisible(route: RouteRecord, mode: Mode): boolean {
  if (!route.path || route.stage === 'draft-only') return false;
  return mode === 'review' || route.stage === 'approved';
}

export function createRepository(routes: RouteRecord[], mode: Mode) {
  const visible = routes.filter((r) => isVisible(r, mode));
  const paths = new Set(visible.map((r) => r.path as string));
  return {
    mode,
    routes: visible,
    allRecords: routes,
    byId: (id: number) => visible.find((r) => r.id === id),
    byPath: (path: string) => visible.find((r) => r.path === path),
    /** A link is offered only when its destination is visible in this mode. */
    canLink: (href: string) => href.startsWith('#') || paths.has(href.split(/[?#]/)[0]),
  };
}
