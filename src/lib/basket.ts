import { useSyncExternalStore } from "react";

/**
 * Lightweight shared basket counter connecting the untouched hero navbar badge
 * with the Our Products carousel without duplicating cart state.
 */
let basketCount = 0;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export function addToBasket(quantity = 1): void {
  if (quantity <= 0) return;
  basketCount += quantity;
  emit();
}

export function getBasketCount(): number {
  return basketCount;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useBasket(): number {
  return useSyncExternalStore(subscribe, getBasketCount, () => 0);
}
