'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

// Server-rendered controlled fields should only accept input once their handlers are ready.
export function useHydrated() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
