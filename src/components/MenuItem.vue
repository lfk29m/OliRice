<script setup>
import ProductImage from './ProductImage.vue'
defineProps({ item: { type: Object, required: true }, soldOutLabel: String })
const fmt = n => `$${n.toLocaleString('zh-TW')}`
</script>

<template>
  <li class="item" :class="{ 'item--out': !item.available }">
    <div class="item__img">
      <ProductImage :src="item.image" :alt="item.name" :label="item.name.slice(0, 1)" />
    </div>
    <div class="item__body">
      <div class="item__row">
        <h4 class="item__name">
          {{ item.name }}
          <span v-if="item.badge" class="item__badge">{{ item.badge }}</span>
        </h4>
        <span class="item__leader" aria-hidden="true"></span>
        <span class="item__price">
          <template v-if="item.available">{{ fmt(item.price) }}</template>
          <template v-else>{{ soldOutLabel }}</template>
        </span>
      </div>
      <p class="item__spec">{{ item.spec }}</p>
      <p class="item__desc">{{ item.description }}</p>
    </div>
  </li>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.item {
  display: grid;
  grid-template-columns: 5.5rem 1fr;
  gap: 1rem;
  padding-block: 1.25rem;
  border-bottom: 1px solid $line;
  @include md { grid-template-columns: 7rem 1fr; gap: 1.25rem; }

  &__img { aspect-ratio: 1; overflow: hidden; font-size: 1.4rem; @include md { font-size: 1.8rem; } }
  &__row { display: flex; align-items: baseline; gap: 0.5rem; }
  &__name { font-family: $font-serif; font-weight: 600; font-size: $fs-md; line-height: 1.35; }
  &__badge {
    display: inline-block; margin-left: 0.4rem; padding: 0 0.4em;
    border: 1px solid $seal; color: $seal;
    font: 500 0.75rem/1.6 $font-sans; vertical-align: 0.2em;
  }
  &__leader { flex: 1; min-width: 1rem; border-bottom: 2px dotted rgba($ink, 0.3); transform: translateY(-0.3em); }
  &__price { font-family: $font-serif; font-weight: 900; font-size: $fs-md; color: $seal; white-space: nowrap; font-variant-numeric: tabular-nums; }
  &__spec { font-size: $fs-sm; color: $ink-soft; }
  &__desc { margin-top: 0.25rem; font-size: $fs-sm; line-height: 1.7; }

  &--out {
    .item__img, .item__name, .item__desc { opacity: 0.45; }
    .item__price { color: $ink-soft; font-family: $font-sans; font-weight: 500; font-size: $fs-sm; }
  }
}
</style>
