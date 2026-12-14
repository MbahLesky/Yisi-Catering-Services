'use client';
// Current year for the footer, worked out in the visitor's browser.
import { useSyncExternalStore } from 'react';

const noop = () => () => {};
export default function Year() {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => null);
  return <>{year}</>;
}
