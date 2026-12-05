<script setup>
defineProps({
  name: { type: String, required: true },
  size: { type: Number, default: 20 },
})
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"
  >
    <template v-if="name === 'mail'">
      <rect x="3" y="5" width="18" height="14" rx="1.5" />
      <path d="m3.5 6 8.5 7 8.5-7" />
    </template>
    <path v-else-if="name === 'down'" d="M12 3v17m-5-5 5 5 5-5" />
    <path v-else-if="name === 'up'" d="M12 21V4m-5 5 5-5 5 5" />
    <path v-else-if="name === 'close'" d="m6 6 12 12M6 18 18 6" />
    <path v-else-if="name === 'menu'" d="M4 8h16M4 16h16" />
    <path v-else-if="name === 'heart'" d="M12 20 4.7 13a4.8 4.8 0 0 1 0-6.8 4.7 4.7 0 0 1 6.7 0l.6.6.6-.6a4.7 4.7 0 0 1 6.7 0 4.8 4.8 0 0 1 0 6.8Z" />
    <path v-else-if="name === 'check'" d="m5 12 4 4L19 6" />
    <template v-else-if="name === 'pin'">
      <path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 0 1 14 0Z" />
      <circle cx="12" cy="10" r="2.3" />
    </template>
    <template v-else-if="name === 'calendar'">
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M7 3v4m10-4v4M3 10h18m-12 5h6m-3-3v6" />
    </template>
    <path v-else-if="name === 'sparkles'" d="M10 4c0 4-2 6-6 6 4 0 6 2 6 6 0-4 2-6 6-6-4 0-6-2-6-6Zm8 9c0 2-1 3-3 3 2 0 3 1 3 3 0-2 1-3 3-3-2 0-3-1-3-3Z" />
    <template v-else-if="name === 'rings'">
      <circle cx="9" cy="13.5" r="5" />
      <path d="M14 9a5 5 0 1 1 0 9M7.5 8.2 6 5.7 7.5 4h3L12 5.7l-1.5 2.5" />
    </template>
    <path v-else-if="name === 'glass'" d="M8 3h8l1.5 5.5a5.7 5.7 0 1 1-11 0L8 3Zm4 12v6m-4 0h8M6.4 9h11.2" />
    <template v-else-if="name === 'bloom'">
      <path d="M12 10.5C5.5 7.5 9 2.5 12 5c3-2.5 6.5 2.5 0 5.5Zm1 1.7c4-6.5 9-3 6.5.1 1.7 3.5-4.5 5.5-6.5-.1Zm-1 1.3c6.5 3 3 8-0 5.5-3 2.5-6.5-2.5 0-5.5Zm-1-1.3c-2 5.6-8.2 3.6-6.5.1-2.5-3.1 2.5-6.6 6.5-.1Z" />
    </template>
  </svg>
</template>
