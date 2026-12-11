import type { Ref } from 'vue'
import type { WxtStorageItem } from '#imports'
import { onScopeDispose, ref, watch } from 'vue'

export function useStorageItem<T>(
  item: WxtStorageItem<T, Record<string, unknown>>
): Ref<T> {
  const value = ref(item.fallback) as Ref<T>
  let stored = item.fallback

  const set = (next: T) => {
    stored = next
    value.value = next
  }

  void item.getValue().then(set)
  const unwatch = item.watch(set)
  onScopeDispose(unwatch)

  watch(value, (next) => {
    if (next === stored)
      return
    stored = next
    void item.setValue(next)
  })

  return value
}
