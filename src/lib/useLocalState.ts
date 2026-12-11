"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * localStorage に保存する useState。
 * SSR との不一致を避けるため、初回は initial を返し、マウント後に保存値を読み込む。
 * Phase 2 では API(Prisma) 呼び出しに置き換える想定。
 */
export function useLocalState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(initial);
  const [ready, setReady] = useState(false);
  const initialRef = useRef(initial);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw) as T);
    } catch {
      /* 壊れた値は無視 */
    }
    setReady(true);
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const v = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(v));
        } catch {
          /* 容量超過などは無視 */
        }
        return v;
      });
    },
    [key],
  );

  return [value, update, ready, initialRef.current] as const;
}
