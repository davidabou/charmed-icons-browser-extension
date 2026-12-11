<script setup lang="ts">
defineProps<{ label: string }>();
const checked = defineModel<boolean>({ required: true });
</script>

<template>
  <label class="switch" :title="label">
    <input v-model="checked" type="checkbox" />
    <span class="track" aria-hidden="true"></span>
    <span class="sr-only">{{ label }}</span>
  </label>
</template>

<style scoped>
.switch {
  position: relative;
  display: inline-flex;
  cursor: pointer;
}

input {
  position: absolute;
  opacity: 0;
}

.track {
  width: 34px;
  height: 20px;
  border-radius: 999px;
  background: var(--border);
  transition: background 0.15s;
}

.track::after {
  content: '';
  position: absolute;
  top: 3px;
  left: 3px;
  width: 14px;
  height: 14px;
  border-radius: 50%;
  background: var(--text);
  transition: transform 0.15s;
}

input:checked + .track {
  background: var(--accent);
}

input:checked + .track::after {
  transform: translateX(14px);
}

input:focus-visible + .track {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
}
</style>
