<script setup>
import { ref } from 'vue'
import WeddingIcon from './WeddingIcon.vue'
import { wedding } from '../wedding.js'

const localOnly = !wedding.rsvpEndpoint
const storageKey = `wedding-rsvp:${wedding.bride}:${wedding.groom}:${wedding.startsAt}`
const name = ref('')
const attending = ref('')
const guests = ref(1)
const note = ref('')
const confirmed = ref(false)
const submitting = ref(false)
const error = ref('')

if (localOnly) {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (saved && typeof saved.name === 'string' && ['yes', 'no'].includes(saved.attending)) {
      name.value = saved.name
      attending.value = saved.attending
      guests.value = saved.guests || 1
      note.value = saved.note || ''
      confirmed.value = true
    }
  } catch {
    // The form remains usable if stored data is unavailable.
  }
}

async function submitRsvp() {
  error.value = ''
  if (!name.value.trim()) {
    error.value = 'กรุณากรอกชื่อของคุณ'
    return
  }

  const response = {
    name: name.value.trim(),
    attending: attending.value,
    guests: attending.value === 'yes' ? Number(guests.value) : 0,
    note: note.value.trim(),
  }

  submitting.value = true
  try {
    if (localOnly) {
      localStorage.setItem(storageKey, JSON.stringify(response))
    } else {
      const result = await fetch(wedding.rsvpEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(response),
      })
      if (!result.ok) throw new Error('RSVP request failed')
    }
    confirmed.value = true
  } catch {
    error.value = localOnly
      ? 'บันทึกในอุปกรณ์นี้ไม่สำเร็จ กรุณาตรวจสอบการตั้งค่าการจัดเก็บของเบราว์เซอร์'
      : 'ส่งคำตอบไม่สำเร็จ กรุณาลองใหม่อีกครั้ง'
  } finally {
    submitting.value = false
  }
}
</script>

<template>
  <div v-if="confirmed" class="rsvp-confirmation" aria-live="polite">
    <div class="confirmation-icon"><WeddingIcon name="check" :size="27" /></div>
    <h3>ขอบคุณ คุณ{{ name.trim() }}</h3>
    <p>{{ attending === 'yes' ? 'แล้วพบกันในวันงานนะคะ' : 'ขอบคุณที่แจ้งให้เราทราบนะคะ' }}</p>
    <p class="form-note">{{ localOnly ? 'บันทึกคำตอบในอุปกรณ์นี้แล้ว' : 'ส่งคำตอบถึงเจ้าภาพแล้ว' }}</p>
    <button v-if="localOnly" class="text-button" type="button" @click="confirmed = false">แก้ไขคำตอบ</button>
  </div>
  <form v-else class="rsvp-form" @submit.prevent="submitRsvp">
    <p v-if="localOnly" class="form-note demo-note">แบบฟอร์มตัวอย่าง บันทึกคำตอบในอุปกรณ์นี้</p>
    <label class="field">
      <span>ชื่อและนามสกุล</span>
      <input v-model="name" required maxlength="120" autocomplete="name" placeholder="กรอกชื่อของคุณ" />
    </label>
    <fieldset>
      <legend>คุณจะมาร่วมงานไหม</legend>
      <div class="choices">
        <label><input v-model="attending" type="radio" name="attendance" value="yes" required /> ยินดีไปร่วมงาน</label>
        <label><input v-model="attending" type="radio" name="attendance" value="no" /> ไม่สะดวกไปร่วมงาน</label>
      </div>
    </fieldset>
    <label v-if="attending === 'yes'" class="field">
      <span>จำนวนผู้ร่วมงานรวมตัวคุณ</span>
      <select v-model="guests">
        <option v-for="number in 4" :key="number" :value="number">{{ number }} คน</option>
      </select>
    </label>
    <label class="field">
      <span>ข้อความถึงบ่าวสาว <span class="form-note">(ไม่บังคับ)</span></span>
      <textarea v-model="note" rows="3" maxlength="600" placeholder="ฝากคำอวยพรถึงเราได้เลย" />
    </label>
    <p v-if="error" class="form-error" role="alert">{{ error }}</p>
    <button class="button button-primary rsvp-submit" type="submit" :disabled="submitting">
      <WeddingIcon name="mail" :size="17" />
      {{ submitting ? 'กำลังส่งคำตอบ…' : 'ยืนยันคำตอบ' }}
    </button>
  </form>
</template>
