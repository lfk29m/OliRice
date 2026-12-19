<script setup>
import site from '../content/site.json'
import steps from '../content/order-steps.json'
</script>

<template>
  <section id="how-to-order" class="section steps">
    <div class="container">
      <h2 class="section-heading">{{ site.orderSteps.heading }}</h2>
      <p class="section-intro">{{ site.orderSteps.intro }}</p>
      <ol class="steps__list">
        <li v-for="(s, i) in steps" :key="s.title">
          <span class="steps__num" aria-hidden="true">{{ i + 1 }}</span>
          <h3>{{ s.title }}</h3>
          <p>{{ s.text }}</p>
          <a v-if="i === 1" class="btn btn--sm steps__btn" :href="site.orderFormUrl" target="_blank" rel="noopener">{{ site.orderButtonLabel }}</a>
        </li>
      </ol>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.steps {
  background: $steam;
  &__list {
    display: grid; gap: 2rem; margin-top: 3rem;
    @include md { grid-template-columns: repeat(2, 1fr); }
    @include lg { grid-template-columns: repeat(4, 1fr); gap: 1.5rem; }
    li { position: relative; padding-top: 1rem; border-top: 2px solid $ink; }
    h3 { font-family: $font-serif; font-weight: 600; font-size: $fs-md; margin-top: 0.5rem; }
    p { color: $ink-soft; margin-top: 0.25rem; font-size: $fs-sm; }
  }
  &__num { font-family: $font-serif; font-weight: 900; font-size: $fs-xl; line-height: 1; color: $seal; }
  &__btn { margin-top: 1rem; }
}
</style>
