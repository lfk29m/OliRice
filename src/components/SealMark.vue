<script setup>
import { computed } from 'vue'
const props = defineProps({ text: { type: String, required: true }, size: { type: String, default: '3rem' } })
// 四字印章排成 2×2，由右而左直讀
const chars = computed(() => {
  const c = [...props.text]
  return c.length === 4 ? [c[2], c[0], c[3], c[1]] : c
})
</script>

<template>
  <span class="seal" :class="{ 'seal--grid': chars.length === 4 }" :style="{ '--size': size }" :aria-label="text" role="img">
    <span v-for="(c, i) in chars" :key="i" aria-hidden="true">{{ c }}</span>
  </span>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.seal {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: var(--size);
  height: var(--size);
  flex: none;
  background: $seal;
  color: $paper;
  font-family: $font-serif;
  font-weight: 900;
  font-size: calc(var(--size) * 0.5);
  line-height: 1;
  &--grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    place-items: center;
    padding: 8%;
    font-size: calc(var(--size) * 0.36);
  }
}
</style>
