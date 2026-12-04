"use client";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Année du copyright : recalculée dans le navigateur pour rester juste sur une page mise en cache. */
export function CurrentYear() {
  const year = useSyncExternalStore(subscribe, () => new Date().getFullYear(), () => new Date().getFullYear());
  return <span>{year}</span>;
}
