<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import WeddingIcon from './components/WeddingIcon.vue'
import WeddingCountdown from './components/WeddingCountdown.vue'
import WeddingEnvelope from './components/WeddingEnvelope.vue'
import WeddingRsvp from './components/WeddingRsvp.vue'
import flowers from './assets/blue-botanicals.webp'
import { wedding } from './wedding.js'

const navigation = [
  { id: 'story', title: 'เรื่องราวของเรา' },
  { id: 'schedule', title: 'กำหนดการ' },
  { id: 'venue', title: 'สถานที่' },
]

const weddingDate = new Date(wedding.startsAt)
const dateOptions = { dateStyle: 'full', timeZone: wedding.timeZone }
const dateEnglish = new Intl.DateTimeFormat('en-GB', dateOptions).format(weddingDate)
const dateThai = new Intl.DateTimeFormat('th-TH', dateOptions).format(weddingDate)
const envelopeDate = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeZone: wedding.timeZone }).format(weddingDate)
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(wedding.mapQuery)}`
const monogram = `${wedding.bride[0]} & ${wedding.groom[0]}`

function calendarDate(date) {
  return new Date(date).toISOString().replace(/[-:]|\.\d{3}/g, '')
}

function calendarText(text) {
  return text.replaceAll('\\', '\\\\').replaceAll('\n', '\\n').replaceAll(',', '\\,').replaceAll(';', '\\;')
}

const calendar = [
  'BEGIN:VCALENDAR',
  'VERSION:2.0',
  'PRODID:-//Wedding Invitation//TH',
  'BEGIN:VEVENT',
  `UID:${calendarDate(wedding.startsAt)}-${wedding.bride}-${wedding.groom}@wedding.local`,
  `DTSTAMP:${calendarDate(new Date())}`,
  `DTSTART:${calendarDate(wedding.startsAt)}`,
  `DTEND:${calendarDate(wedding.endsAt)}`,
  `SUMMARY:${calendarText(`งานแต่งงาน ${wedding.bride} & ${wedding.groom}`)}`,
  `LOCATION:${calendarText(`${wedding.venue}, ${wedding.address}`)}`,
  'END:VEVENT',
  'END:VCALENDAR',
  '',
].join('\r\n')
const calendarUrl = `data:text/calendar;charset=utf-8,${encodeURIComponent(calendar)}`

const showMenu = ref(false)
const invitation = ref(null)
const storyHeading = ref(null)
const main = ref(null)
const progressBar = ref(null)
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
const invitationDuration = 4000
let openingTimer
let afterInvitation
let scrollFrame
let revealObserver
let parallaxFrames = []

function goToStory() {
  if (location.hash !== '#story') history.pushState(null, '', '#story')
  storyHeading.value.focus({ preventScroll: true })
  storyHeading.value.closest('section').scrollIntoView({ block: 'start' })
}

function playInvitation(onComplete) {
  if (motionPreference.matches || !invitation.value.showModal) {
    onComplete?.()
    return
  }
  if (invitation.value.open) return

  afterInvitation = onComplete
  invitation.value.showModal()
  openingTimer = window.setTimeout(finishInvitation, invitationDuration)
}

function finishInvitation() {
  if (!invitation.value.open) return

  const onComplete = afterInvitation
  stopOpening()
  invitation.value.close()
  onComplete?.()
}

function stopOpening() {
  window.clearTimeout(openingTimer)
  afterInvitation = undefined
}

function updateScrollEffects() {
  scrollFrame = undefined
  if (motionPreference.matches) return

  const viewportHeight = window.innerHeight
  const available = document.documentElement.scrollHeight - viewportHeight
  const progress = available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0

  // Measure the frames before writing transforms for this scroll frame.
  for (const frame of parallaxFrames) {
    const { top, bottom, height } = frame.element.getBoundingClientRect()
    frame.visible = bottom > 0 && top < viewportHeight
    frame.travel = height * (viewportHeight - top - bottom) / (viewportHeight + height)
  }

  progressBar.value.style.transform = `scaleX(${progress})`
  for (const { visible, travel, layers } of parallaxFrames) {
    if (!visible) continue
    for (const { element, depth } of layers) {
      element.style.setProperty('--parallax-y', `${(travel * depth).toFixed(2)}px`)
    }
  }
}

function queueScrollEffects() {
  if (!motionPreference.matches && scrollFrame === undefined) {
    scrollFrame = window.requestAnimationFrame(updateScrollEffects)
  }
}

function updateMotionPreference() {
  if (motionPreference.matches) finishInvitation()
  queueScrollEffects()
}

onMounted(() => {
  parallaxFrames = Array.from(main.value.querySelectorAll('[data-parallax-frame]'), (element) => ({
    element,
    layers: Array.from(element.querySelectorAll('[data-parallax]'), (layer) => ({
      element: layer,
      depth: Number(layer.dataset.parallax),
    })),
  }))

  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          revealObserver.unobserve(entry.target)
        }
      }
    }, { threshold: 0.12 })

    for (const element of main.value.querySelectorAll('[data-reveal]')) {
      const { top } = element.getBoundingClientRect()
      if (top >= window.innerHeight) {
        element.classList.add('will-reveal')
        revealObserver.observe(element)
      }
    }
  }

  window.addEventListener('scroll', queueScrollEffects, { passive: true })
  window.addEventListener('resize', queueScrollEffects)
  motionPreference.addEventListener('change', updateMotionPreference)
  updateScrollEffects()

  if (!location.hash || location.hash === '#top') playInvitation()
})

onUnmounted(() => {
  revealObserver?.disconnect()
  window.removeEventListener('scroll', queueScrollEffects)
  window.removeEventListener('resize', queueScrollEffects)
  motionPreference.removeEventListener('change', updateMotionPreference)
  window.cancelAnimationFrame(scrollFrame)
  stopOpening()
})
</script>

<template>
  <a class="skip-link" href="#top">ข้ามไปยังการ์ดเชิญ</a>
  <header class="site-header" @keydown.esc="showMenu = false">
    <div class="header-inner">
      <a class="monogram" href="#top" :aria-label="`หน้าแรก งานแต่ง ${wedding.bride} และ ${wedding.groom}`" @click="showMenu = false">
        {{ wedding.bride[0] }} <span>&amp;</span> {{ wedding.groom[0] }}
      </a>
      <nav id="main-navigation" aria-label="เมนูหลัก" class="main-nav" :class="{ 'is-open': showMenu }">
        <a v-for="link in navigation" :key="link.id" :href="`#${link.id}`" @click="showMenu = false">{{ link.title }}</a>
      </nav>
      <div class="header-actions">
        <a class="button button-outline header-rsvp" href="#rsvp" aria-label="ตอบกลับคำเชิญ RSVP" @click="showMenu = false">
          <span lang="en">RSVP</span>
          <WeddingIcon name="heart" :size="15" />
        </a>
        <button class="menu-toggle" type="button" aria-controls="main-navigation" :aria-expanded="showMenu"
          :aria-label="showMenu ? 'ปิดเมนู' : 'เปิดเมนู'" @click="showMenu = !showMenu"
        >
          <WeddingIcon :name="showMenu ? 'close' : 'menu'" :size="23" />
        </button>
      </div>
    </div>
    <div ref="progressBar" class="scroll-progress" aria-hidden="true"></div>
  </header>

  <main id="top" ref="main" tabindex="-1">
    <section class="hero" aria-labelledby="couple-name">
      <img class="hero-edge-bloom" :src="flowers" alt="" aria-hidden="true" />
      <div class="hero-grid page-width">
        <div class="hero-copy">
          <div class="hero-intro">
            <p class="eyebrow hero-eyebrow" lang="en">The Wedding of</p>
            <h1 id="couple-name" class="couple-name" lang="en" :aria-label="`${wedding.bride} & ${wedding.groom}`">
              <span class="name-mask"><span class="name-piece">{{ wedding.bride }}</span></span>
              <span class="name-mask name-ampersand"><em class="name-piece">&amp;</em></span>
              <span class="name-mask"><span class="name-piece">{{ wedding.groom }}</span></span>
            </h1>
            <div class="ornament hero-ornament" aria-hidden="true"><WeddingIcon name="bloom" :size="25" /></div>
            <p class="hero-invitation">ขอเชิญร่วมเป็นเกียรติในงานแต่งงานของเรา</p>
            <div class="hero-details">
              <time class="event-date" :datetime="wedding.startsAt" lang="en">{{ dateEnglish }}</time>
              <p>{{ wedding.venue }} · {{ wedding.city }}</p>
            </div>
          </div>
          <button class="button button-primary hero-button" type="button" @click="playInvitation(goToStory)">
            <WeddingIcon name="mail" :size="19" />
            เปิดการ์ดเชิญ
          </button>
        </div>
        <figure class="hero-visual" data-parallax-frame>
          <div class="photo-arch">
            <div class="cover-window">
              <img data-parallax="0.06" :src="wedding.coverPhoto" alt="บ่าวสาวยืนแนบหน้าผากกันบนทางเดินในสวน"
                width="1056" height="1320" fetchpriority="high"
              />
            </div>
          </div>
          <img class="hero-flowers" data-parallax="-0.11" :src="flowers" alt="" aria-hidden="true" width="850" height="638" />
        </figure>
      </div>
      <a class="scroll-link" href="#countdown">
        <WeddingIcon name="down" :size="15" />
        <span>เลื่อนเพื่อดูรายละเอียด</span>
      </a>
    </section>

    <section id="countdown" class="countdown-band" aria-labelledby="countdown-title">
      <div class="page-width countdown-inner" data-reveal>
        <div>
          <p class="eyebrow" lang="en">Save the Date</p>
          <h2 id="countdown-title"><span class="text-mask"><span class="text-line">นับถอยหลังสู่วันของเรา</span></span></h2>
        </div>
        <WeddingCountdown />
      </div>
    </section>

    <section id="story" class="story section-space" aria-labelledby="story-title">
      <div class="page-width story-grid">
        <div class="story-copy" data-reveal>
          <p class="eyebrow" lang="en">Our Story</p>
          <h2 id="story-title" ref="storyHeading" class="section-title" tabindex="-1">
            <span v-for="line in wedding.storyTitle" :key="line" class="text-mask"><span class="text-line">{{ line }}</span></span>
          </h2>
          <div class="ornament" aria-hidden="true"><WeddingIcon name="bloom" :size="23" /></div>
          <p v-for="paragraph in wedding.story" :key="paragraph">{{ paragraph }}</p>
          <p class="signature" lang="en">{{ wedding.bride }} &amp; {{ wedding.groom }}</p>
        </div>
        <figure class="story-photo" data-reveal data-parallax-frame>
          <div class="story-photo-window">
            <img data-parallax="0.065" :src="wedding.storyPhoto" alt="บ่าวสาวนั่งหัวเราะด้วยกันในสวน" width="850" height="1062" loading="lazy" />
          </div>
        </figure>
      </div>
    </section>

    <section id="schedule" class="schedule section-space" aria-labelledby="schedule-title">
      <div class="page-width">
        <div class="section-heading" data-reveal>
          <p class="eyebrow" lang="en">The Celebration</p>
          <h2 id="schedule-title" class="section-title"><span class="text-mask"><span class="text-line">กำหนดการวันแต่งงาน</span></span></h2>
          <p>{{ dateThai }}</p>
        </div>
        <ol class="timeline" data-reveal>
          <li v-for="item in wedding.schedule" :key="item.time">
            <span class="timeline-icon"><WeddingIcon :name="item.icon" :size="28" /></span>
            <time :datetime="item.time">{{ item.time }} <span>น.</span></time>
            <h3>{{ item.title }}</h3>
            <p>{{ item.detail }}</p>
          </li>
        </ol>
        <div class="dress-code" data-reveal>
          <div>
            <p class="eyebrow" lang="en">Dress Code</p>
            <p>ชุดสุภาพโทนสีตามธีมสวน</p>
          </div>
          <ul class="swatches" aria-label="สีธีมงาน">
            <li v-for="shade in wedding.dressCode" :key="shade.name">
              <span class="swatch" :style="{ '--swatch-color': shade.color }"></span>
              {{ shade.name }}
            </li>
          </ul>
        </div>
      </div>
    </section>

    <section id="venue" class="venue section-space" aria-labelledby="venue-title">
      <div class="page-width">
        <div class="venue-card" data-reveal>
          <img class="venue-flower" :src="flowers" alt="" loading="lazy" />
          <div class="venue-content">
            <WeddingIcon name="pin" :size="28" />
            <p class="eyebrow" lang="en">The Venue</p>
            <h2 id="venue-title" class="section-title"><span class="text-mask"><span class="text-line">{{ wedding.venue }}</span></span></h2>
            <p class="venue-english" lang="en">{{ wedding.venueEnglish }}</p>
            <p>{{ wedding.address }}</p>
            <div class="venue-actions">
              <a class="button button-primary" :href="mapUrl" target="_blank" rel="noopener noreferrer">
                <WeddingIcon name="pin" :size="17" /> เปิดแผนที่
              </a>
              <a class="button button-outline" :href="calendarUrl" download="wedding.ics">
                <WeddingIcon name="calendar" :size="17" /> เพิ่มลงปฏิทิน
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="rsvp" class="rsvp section-space" aria-labelledby="rsvp-title">
      <div class="page-width rsvp-grid">
        <div class="rsvp-copy" data-reveal>
          <p class="eyebrow" lang="en">RSVP</p>
          <h2 id="rsvp-title" class="section-title">
            <span class="text-mask"><span class="text-line">แล้วพบกัน</span></span>
            <span class="text-mask"><span class="text-line">ในวันสำคัญของเรา</span></span>
          </h2>
          <p>แจ้งให้เราทราบว่าคุณจะมาร่วมงานได้ไหม เพื่อให้เราเตรียมที่นั่งต้อนรับคุณได้พอดี</p>
          <div class="ornament" aria-hidden="true"><WeddingIcon name="heart" :size="22" /></div>
        </div>
        <div class="rsvp-panel" data-reveal>
          <WeddingRsvp />
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="page-width footer-inner">
      <span class="monogram" lang="en">{{ monogram }}</span>
      <p>ด้วยรัก จาก{{ wedding.brideThai }}และ{{ wedding.groomThai }}</p>
      <a class="back-top" href="#top" aria-label="กลับด้านบน"><WeddingIcon name="up" :size="18" /></a>
    </div>
  </footer>

  <dialog ref="invitation" class="invitation-dialog" aria-labelledby="invitation-label" @cancel="stopOpening">
    <h2 id="invitation-label" class="sr-only">กำลังเปิดการ์ดเชิญ</h2>
    <button class="dialog-close" type="button" aria-label="ข้ามแอนิเมชันเปิดการ์ด" @click="finishInvitation">
      ข้าม <WeddingIcon name="close" :size="16" />
    </button>
    <WeddingEnvelope :date="envelopeDate" />
  </dialog>
</template>
