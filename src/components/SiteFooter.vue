<script setup>
import site from '../content/site.json'
import SealMark from './SealMark.vue'
</script>

<template>
  <footer class="footer">
    <div class="container footer__inner">
      <div class="footer__brand">
        <SealMark :text="site.sealText" size="4rem" />
        <div>
          <h2 class="footer__heading">{{ site.contact.heading }}</h2>
          <ul class="footer__contact">
            <li v-for="c in site.contact.items" :key="c.label">
              <span>{{ c.label }}</span>
              <a :href="c.url" target="_blank" rel="noopener">{{ c.value }}</a>
            </li>
          </ul>
        </div>
      </div>
      <div class="footer__meta">
        <p>{{ site.footer.note }}</p>
        <p>{{ site.footer.copyright }}</p>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.footer {
  background: $ink; color: $paper;
  padding-block: 3.5rem 6rem;
  @include md { padding-block: 4rem; }
  &__inner { display: grid; gap: 2.5rem; @include lg { grid-template-columns: 1fr auto; align-items: end; } }
  &__brand { display: flex; gap: 1.5rem; align-items: flex-start; }
  &__heading { font-family: $font-serif; font-weight: 600; font-size: $fs-md; }
  &__contact {
    margin-top: 0.75rem; display: grid; gap: 0.25rem;
    li { display: flex; gap: 0.75rem; }
    span { min-width: 5.5rem; color: rgba($paper, 0.6); font-size: $fs-sm; padding-top: 0.15em; }
    a { text-decoration: none; &:hover { text-decoration: underline; } }
  }
  &__meta { font-size: $fs-sm; color: rgba($paper, 0.6); display: grid; gap: 0.25rem; @include lg { text-align: right; } }
}
</style>
