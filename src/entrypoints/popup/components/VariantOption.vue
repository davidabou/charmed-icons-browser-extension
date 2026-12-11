<script setup lang="ts">
import type { Variant, VariantSetting } from '@/lib/settings'
import { computed } from 'vue'

const props = defineProps<{
  value: VariantSetting
  label: string
  hint: string
  outlined?: boolean
}>()
const selected = defineModel<VariantSetting>({ required: true })

const PREVIEW_ICONS = [
  '_folder',
  'typescript',
  'react',
  'luau',
  'json',
  'markdown'
]

const previews = computed(() =>
  PREVIEW_ICONS.map((icon, index) => {
    const variant: Variant
      = props.value === 'auto'
        ? index < PREVIEW_ICONS.length / 2
          ? 'base'
          : 'light'
        : props.value
    const name = icon === '_folder' && props.outlined
      ? '_folder_open'
      : icon
    return `/charmed/${variant}/${name}.svg`
  })
)
</script>

<template>
  <label class="variant" :class="`variant-${value}`">
    <input v-model="selected" type="radio" name="variant" :value="value">
    <span class="text">
      <strong>{{ label }}</strong>
      <small>{{ hint }}</small>
    </span>
    <span class="preview">
      <img v-for="src in previews" :key="src" :src="src" alt="" width="16" height="16">
    </span>
  </label>
</template>

<style scoped>
.variant {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 10px;
  border: 1px solid var(--border);
  border-radius: 8px;
  background: var(--surface);
  cursor: pointer;
}

.variant:hover {
  background: var(--surface-hover);
}

.variant:has(input:checked) {
  border-color: var(--accent);
  background: var(--accent-soft);
}

.variant:has(input:focus-visible) {
  outline: 2px solid var(--accent);
  outline-offset: 1px;
}

input {
  position: absolute;
  opacity: 0;
}

.text {
  display: flex;
  flex: 1;
  flex-direction: column;
}

.text small {
  color: var(--muted);
  font-size: 11px;
}

.preview {
  display: flex;
  gap: 5px;
  padding: 5px 7px;
  border-radius: 6px;
  background: #0d1117;
}

.variant-light .preview {
  background: #ffffff;
}

.variant-auto .preview {
  background: linear-gradient(90deg, #0d1117 50%, #ffffff 50%);
}
</style>
