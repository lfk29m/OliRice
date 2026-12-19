<script setup>
import site from '../content/site.json'
defineProps({ hidden: Boolean })
</script>

<template>
  <div class="bar" :class="{ 'bar--hidden': hidden }" :aria-hidden="hidden">
    <span>{{ site.mobileBar.text }}</span>
    <a class="btn btn--sm" :href="site.orderFormUrl" target="_blank" rel="noopener" :tabindex="hidden ? -1 : 0">{{ site.mobileBar.buttonLabel }}</a>
  </div>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.bar {
  position: fixed; inset: auto 0 0 0; z-index: 20;
  display: flex; align-items: center; justify-content: space-between; gap: 1rem;
  padding: 0.75rem $gutter calc(0.75rem + env(safe-area-inset-bottom));
  background: $paper; border-top: 1px solid $line;
  font-family: $font-serif; font-weight: 600;
  transition: transform 0.25s ease;
  &--hidden { transform: translateY(100%); }
  @include md { display: none; }
}
</style>
