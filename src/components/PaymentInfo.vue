<script setup>
import { ref } from 'vue'
import payment from '../content/payment.json'

const copied = ref(null)
async function copy(text, key) {
  const digits = text.replace(/\D/g, '')
  try {
    await navigator.clipboard.writeText(digits)
  } catch {
    const ta = Object.assign(document.createElement('textarea'), { value: digits })
    document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove()
  }
  copied.value = key
  setTimeout(() => { if (copied.value === key) copied.value = null }, 2000)
}
</script>

<template>
  <section id="payment" class="section pay">
    <div class="container pay__inner">
      <div>
        <h2 class="section-heading">{{ payment.heading }}</h2>
        <p class="section-intro">{{ payment.intro }}</p>

        <div v-for="(acc, i) in payment.accounts" :key="acc.accountNumber" class="pay__account">
          <dl>
            <div><dt>銀行</dt><dd>{{ acc.bankName }}（{{ acc.bankCode }}）</dd></div>
            <div><dt>戶名</dt><dd>{{ acc.accountName }}</dd></div>
            <div class="pay__number">
              <dt>帳號</dt>
              <dd>
                <span>{{ acc.accountNumber }}</span>
                <button type="button" class="btn btn--ghost btn--sm" @click="copy(acc.accountNumber, i)">
                  {{ copied === i ? '已複製' : '複製帳號' }}
                </button>
              </dd>
            </div>
          </dl>
          <p class="visually-hidden" aria-live="polite">{{ copied === i ? '帳號已複製' : '' }}</p>
        </div>

        <ul class="pay__notes">
          <li v-for="n in payment.transferNotes" :key="n">{{ n }}</li>
        </ul>
      </div>

      <div>
        <h3 class="pay__sub">{{ payment.shipping.heading }}</h3>
        <dl class="pay__ship">
          <div v-for="s in payment.shipping.items" :key="s.label"><dt>{{ s.label }}</dt><dd>{{ s.value }}</dd></div>
        </dl>
        <ul class="pay__notes">
          <li v-for="n in payment.shipping.notes" :key="n">{{ n }}</li>
        </ul>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
@use '../styles/tokens' as *;
.pay {
  &__inner { display: grid; gap: 3.5rem; @include lg { grid-template-columns: 1fr 1fr; gap: 5rem; } }

  &__account {
    margin-top: 2rem;
    border: 2px solid $ink;
    padding: 1.25rem;
    @include md { padding: 1.5rem 1.75rem; }
  }

  dl > div {
    display: grid; grid-template-columns: 4.5rem 1fr; gap: 0.5rem;
    padding-block: 0.6rem;
    & + div { border-top: 1px solid $line; }
  }
  dt { color: $ink-soft; font-size: $fs-sm; padding-top: 0.15em; }

  &__number dd {
    display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 1rem;
    span { font-family: $font-serif; font-weight: 900; font-size: $fs-lg; letter-spacing: 0.04em; font-variant-numeric: tabular-nums; }
  }

  &__sub { font-family: $font-serif; font-weight: 900; font-size: $fs-lg; padding-bottom: 0.5rem; border-bottom: 2px solid $ink; }
  &__ship { margin-top: 0.5rem; }

  &__notes {
    margin-top: 1.5rem; display: grid; gap: 0.5rem;
    li { position: relative; padding-left: 1.1rem; font-size: $fs-sm; color: $ink-soft; }
    li::before { content: ''; position: absolute; left: 0; top: 0.75em; width: 0.4rem; height: 0.4rem; background: $seal; }
  }
}
</style>
