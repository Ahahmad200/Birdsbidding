import { useActor as useCaffeineActor } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";
import type { Backend } from "../backend";

export function useActor(): { actor: Backend | null; isFetching: boolean } {
  const { actor, isFetching } = useCaffeineActor(createActor);
  return { actor: actor as Backend | null, isFetching };
}
