<template>
  <div>
    <app-navbar />
    <demo-banner />
    <main>
      <slot />
    </main>
    <app-footer />
  </div>
</template>

<script setup>
import AppNavbar from '@/components/AppNavbar.vue'
import AppFooter from '@/components/AppFooter.vue'
import DemoBanner from '@/components/DemoBanner.vue'
</script>
