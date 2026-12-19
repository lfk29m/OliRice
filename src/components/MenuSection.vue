<script setup>
import site from '../content/site.json'
import products from '../content/products.json'
import MenuItem from './MenuItem.vue'

const groups = products.categories.map(c => ({
  ...c,
  items: products.items.filter(i => i.category === c.id),
}))
</script>

<template>
  <section id="menu" class="section menu">
    <div class="container">
      <h2 class="section-heading">{{ site.menu.heading }}</h2>
      <p class="section-intro">{{ site.menu.intro }}</p>

      <div class="menu__groups">
        <section v-for="g in groups" :key="g.id" class="menu__group" :aria-labelledby="`cat-${g.id}`">
          <header class="menu__group-head">
            <h3 :id="`cat-${g.id}`">{{ g.name }}</h3>
            <p>{{ g.description }}</p>
          </header>
          <ul>
            <MenuItem v-for="item in g.items" :key="item.id" :item="item" :sold-out-label="site.menu.soldOutLabel" />
          </ul>
        </section>
      </div>

      <div class="menu__cta">
        <a class="btn" :href="site.orderFormUrl" target="_blank" rel="noopener">{{ site.orderButtonLabel }}</a>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.menu {
  &__groups { display: grid; gap: 3.5rem; margin-top: 3rem; @include lg { grid-template-columns: 1fr 1fr; gap: 4rem; } }
  &__group-head {
    display: flex; align-items: baseline; gap: 1rem; flex-wrap: wrap;
    padding-bottom: 0.75rem;
    border-bottom: 2px solid $ink;
    h3 { font-family: $font-serif; font-weight: 900; font-size: $fs-xl; line-height: 1; letter-spacing: 0.15em; }
    p { color: $ink-soft; font-size: $fs-sm; }
  }
  &__cta { margin-top: 3.5rem; text-align: center; }
}
</style>
