<script setup>
import WeddingIcon from './WeddingIcon.vue'
import { wedding } from '../wedding.js'

defineProps({
  date: { type: String, required: true },
})
</script>

<template>
  <div class="envelope" aria-hidden="true">
    <div class="envelope-back"></div>
    <div class="envelope-flap"></div>
    <div class="envelope-letter" lang="en">
      <WeddingIcon name="bloom" :size="24" />
      <span class="envelope-names">{{ wedding.bride }} &amp; {{ wedding.groom }}</span>
      <span class="envelope-date">{{ date }}</span>
    </div>
    <div class="envelope-front"></div>
    <div class="wax-seal"><WeddingIcon name="heart" :size="20" /></div>
  </div>
</template>
