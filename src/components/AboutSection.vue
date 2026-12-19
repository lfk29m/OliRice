<script setup>
import site from '../content/site.json'
const { about } = site
</script>

<template>
  <section class="section about">
    <div class="container about__inner">
      <div>
        <h2 class="section-heading">{{ about.heading }}</h2>
        <p v-for="p in about.paragraphs" :key="p" class="about__p">{{ p }}</p>
      </div>
      <ul class="about__points">
        <li v-for="pt in about.points" :key="pt.title">
          <h3>{{ pt.title }}</h3>
          <p>{{ pt.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.about {
  background: $steam;
  &__inner { display: grid; gap: 3rem; @include lg { grid-template-columns: 1fr 1fr; gap: 5rem; } }
  &__p { margin-top: 1.25rem; max-width: 34em; }
  &__points {
    display: grid; gap: 1.5rem; align-content: start;
    li { padding-left: 1.25rem; border-left: 3px solid $seal; }
    h3 { font-family: $font-serif; font-weight: 600; font-size: $fs-md; }
    p { color: $ink-soft; margin-top: 0.25rem; }
  }
}
</style>
