<script setup>
import { ref } from 'vue'
import { useSeo } from './useSeo'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './components/HeroSection.vue'
import AboutSection from './components/AboutSection.vue'
import MenuSection from './components/MenuSection.vue'
import OrderSteps from './components/OrderSteps.vue'
import PaymentInfo from './components/PaymentInfo.vue'
import SiteFooter from './components/SiteFooter.vue'
import MobileOrderBar from './components/MobileOrderBar.vue'

useSeo()

const heroVisible = ref(true)
</script>

<template>
  <SiteHeader />
  <main>
    <HeroSection @visibility="heroVisible = $event" />
    <AboutSection />
    <MenuSection />
    <OrderSteps />
    <PaymentInfo />
  </main>
  <SiteFooter />
  <MobileOrderBar :hidden="heroVisible" />
</template>
