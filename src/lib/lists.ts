"use client";

import { useCallback, useEffect, useState } from "react";

const EVT = "paintslk-lists";

function read(key: string): number[] {
  try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch { return []; }
}

/** A small id list persisted in localStorage and synced across components and tabs. */
export function useIdList(key: string, max = 50) {
  const [ids, setIds] = useState<number[]>([]);
  useEffect(() => {
    const sync = () => setIds(read(key));
    sync();
    window.addEventListener(EVT, sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener(EVT, sync); window.removeEventListener("storage", sync); };
  }, [key]);
  const write = useCallback((next: number[]) => {
    try { localStorage.setItem(key, JSON.stringify(next.slice(0, max))); } catch {}
    window.dispatchEvent(new Event(EVT));
  }, [key, max]);
  const toggle = useCallback((id: number) => { const c = read(key); write(c.includes(id) ? c.filter((x) => x !== id) : [id, ...c]); }, [key, write]);
  const push = useCallback((id: number) => write([id, ...read(key).filter((x) => x !== id)]), [key, write]);
  return { ids, toggle, push, has: (id: number) => ids.includes(id) };
}

export const WISH = "paintslk-wishlist";
export const RECENT = "paintslk-recent";
