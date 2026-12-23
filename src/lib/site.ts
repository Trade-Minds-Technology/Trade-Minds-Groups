import siteMap from '@content/site-map.json';
import { createRepository, type Mode, type RouteRecord } from './repository';

export const mode: Mode = process.env.SITE_MODE === 'public' ? 'public' : 'review';
// The Pages preview is publicly reachable even when built with the review navigation.
export const showPrivateReview = mode === 'review' && process.env.GITHUB_PAGES !== 'true';
const records = siteMap.routes as RouteRecord[];
// Core navigation, cross-links, contact and legal copy form one release.
const core = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 19, 20, 21];
export const onHold = mode === 'public' && (
  !core.every(id => records.some(r => r.id === id && r.stage === 'approved' && r.path))
  || process.env.RELEASE_APPROVED !== 'yes' || process.env.PHOTOS_APPROVED !== 'yes'
);
export const repository = createRepository(onHold ? [] : records, mode);
export const canLink = repository.canLink;
export const route = (id: number) => repository.byId(id);
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
export const assetPath = (path: string) => `${basePath}${path.startsWith('/') ? path : `/${path}`}`;
