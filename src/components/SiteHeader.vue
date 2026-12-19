<script setup>
import site from '../content/site.json'
import SealMark from './SealMark.vue'
</script>

<template>
  <header class="header">
    <div class="container header__inner">
      <a href="#top" class="header__brand">
        <SealMark :text="site.sealText" size="2.5rem" />
        <span class="header__name">{{ site.shopName }}</span>
      </a>
      <nav class="header__nav" aria-label="主選單">
        <a v-for="item in site.nav" :key="item.target" :href="`#${item.target}`">{{ item.label }}</a>
      </nav>
      <a class="btn btn--sm header__cta" :href="site.orderFormUrl" target="_blank" rel="noopener">{{ site.orderButtonLabel }}</a>
    </div>
  </header>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.header {
  position: sticky; top: 0; z-index: 10;
  background: rgba($paper, 0.94);
  backdrop-filter: blur(6px);
  border-bottom: 1px solid $line;
  &__inner { display: flex; align-items: center; gap: 1.5rem; height: 4rem; }
  &__brand { display: flex; align-items: center; gap: 0.75rem; text-decoration: none; }
  &__name { font-family: $font-serif; font-weight: 900; font-size: $fs-md; letter-spacing: 0.1em; }
  &__nav {
    display: none; margin-left: auto; gap: 1.75rem;
    a { text-decoration: none; color: $ink-soft; &:hover { color: $seal; } }
    @include md { display: flex; }
  }
  &__cta { display: none; @include md { display: inline-flex; } }
}
</style>
