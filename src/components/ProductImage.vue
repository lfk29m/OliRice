<script setup>
import { ref, watch } from 'vue'
// src 為完整路徑（例如 /images/products/xxx.jpg）；空字串或檔案不存在時顯示文字佔位圖
const props = defineProps({ src: String, alt: String, label: String })
const failed = ref(false)
watch(() => props.src, () => { failed.value = false })
</script>

<template>
  <img v-if="src && !failed" :src="src" :alt="alt" loading="lazy" class="pimg" @error="failed = true" />
  <div v-else class="pimg pimg--empty" role="img" :aria-label="alt">
    <span aria-hidden="true">{{ label }}</span>
  </div>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.pimg {
  width: 100%; height: 100%; object-fit: cover;
  &--empty {
    display: grid; place-items: center;
    background: $steam;
    span { font-family: $font-serif; font-weight: 900; font-size: 2.2em; color: rgba($ink, 0.16); }
  }
}
</style>
