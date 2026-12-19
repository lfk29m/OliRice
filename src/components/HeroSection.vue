<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import site from '../content/site.json'
import ProductImage from './ProductImage.vue'

const emit = defineEmits(['visibility'])
const root = ref(null)
let observer
onMounted(() => {
  observer = new IntersectionObserver(([e]) => emit('visibility', e.isIntersecting), { threshold: 0.1 })
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
const { hero } = site
</script>

<template>
  <section id="top" ref="root" class="hero">
    <div class="container hero__inner">
      <h1 class="hero__title">
        <span v-for="line in hero.titleLines" :key="line">{{ line }}</span>
      </h1>
      <div class="hero__body">
        <p class="hero__lead">{{ hero.lead }}</p>
        <p class="hero__desc">{{ hero.description }}</p>
        <div class="hero__actions">
          <a class="btn" :href="site.orderFormUrl" target="_blank" rel="noopener">{{ site.orderButtonLabel }}</a>
          <a class="btn btn--ghost" href="#menu">看菜單</a>
        </div>
      </div>
      <div class="hero__photo">
        <ProductImage :src="hero.image" :alt="hero.imageAlt" :label="site.shopName.slice(-2)" />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.hero {
  padding-block: 2.5rem 4rem;
  @include md { padding-block: 4rem 6rem; }

  &__inner {
    display: grid;
    grid-template-columns: auto 1fr;
    grid-template-areas: 'title photo' 'body body';
    gap: 2rem 1.25rem;
    align-items: start;
    @include lg {
      grid-template-columns: auto minmax(0, 26rem) 1fr;
      grid-template-areas: 'title body photo';
      gap: 3rem;
      align-items: end;
    }
  }

  &__title {
    grid-area: title;
    writing-mode: vertical-rl;
    display: flex;
    flex-direction: column;
    gap: 0.15em;
    font-family: $font-serif;
    font-weight: 900;
    font-size: $fs-hero;
    line-height: 1.05;
    letter-spacing: 0.08em;
    span:last-child { color: $seal; padding-top: 0.6em; }
  }

  &__photo {
    grid-area: photo;
    aspect-ratio: 4 / 5;
    overflow: hidden;
    font-size: clamp(2rem, 10vw, 4.5rem);
  }

  &__body { grid-area: body; }
  &__lead { font-family: $font-serif; font-weight: 600; font-size: $fs-lg; line-height: 1.4; }
  &__desc { margin-top: 1rem; color: $ink-soft; max-width: 32em; }
  &__actions { display: flex; flex-wrap: wrap; gap: 0.75rem; margin-top: 2rem; }
}
</style>
