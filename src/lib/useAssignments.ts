"use client";

import { useCallback, useMemo } from "react";
import type { Assignment } from "./types";
import { useLocalState } from "./useLocalState";

type Store = {
  created: Assignment[];
  overrides: Record<string, Partial<Assignment>>;
};

const EMPTY: Store = { created: [], overrides: {} };

/**
 * 学校(Graph)由来の課題 + 手動登録した課題 を統合して返す。
 * 手動登録・編集・提出状況の変更は localStorage に保存される(Phase 1)。
 */
export function useAssignments(base: Assignment[]) {
  const [store, setStore, ready] = useLocalState<Store>("portal.assignments.v1", EMPTY);

  const assignments = useMemo(() => {
    const merged = [...base, ...store.created].map((a) => ({ ...a, ...(store.overrides[a.id] ?? {}) }));
    return merged.sort((a, b) => a.due.localeCompare(b.due));
  }, [base, store]);

  const add = useCallback(
    (input: Omit<Assignment, "id">) => {
      const id = `local-${Date.now()}`;
      setStore((s) => ({ ...s, created: [...s.created, { ...input, id }] }));
      return id;
    },
    [setStore],
  );

  const update = useCallback(
    (id: string, patch: Partial<Assignment>) => {
      setStore((s) => {
        if (s.created.some((a) => a.id === id)) {
          return { ...s, created: s.created.map((a) => (a.id === id ? { ...a, ...patch } : a)) };
        }
        return { ...s, overrides: { ...s.overrides, [id]: { ...(s.overrides[id] ?? {}), ...patch } } };
      });
    },
    [setStore],
  );

  return { assignments, add, update, ready };
}
