<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { wedding } from '../wedding.js'

const secondsLeft = ref(0)
const startTime = new Date(wedding.startsAt).getTime()
const endTime = new Date(wedding.endsAt).getTime()
const eventState = ref('upcoming')
let timer

function updateCountdown() {
  const now = Date.now()
  secondsLeft.value = Math.max(0, Math.ceil((startTime - now) / 1000))
  eventState.value = now >= endTime ? 'ended' : now >= startTime ? 'today' : 'upcoming'
}

const countdown = computed(() => [
  { label: 'วัน', value: Math.floor(secondsLeft.value / 86400) },
  { label: 'ชั่วโมง', value: Math.floor(secondsLeft.value / 3600) % 24 },
  { label: 'นาที', value: Math.floor(secondsLeft.value / 60) % 60 },
  { label: 'วินาที', value: secondsLeft.value % 60 },
])

updateCountdown()
onMounted(() => { timer = window.setInterval(updateCountdown, 1000) })
onUnmounted(() => window.clearInterval(timer))
</script>

<template>
  <div v-if="eventState === 'upcoming'" class="countdown-grid" aria-label="เวลาที่เหลือก่อนเริ่มงาน">
    <div v-for="unit in countdown" :key="unit.label" class="countdown-cell">
      <span class="countdown-number">{{ String(unit.value).padStart(2, '0') }}</span>
      <span>{{ unit.label }}</span>
    </div>
  </div>
  <p v-else class="countdown-ended">
    {{ eventState === 'today' ? 'วันนี้แล้ว เจอกันในงานนะ!' : 'ขอบคุณที่มาร่วมฉลองกับเรา' }}
  </p>
</template>
