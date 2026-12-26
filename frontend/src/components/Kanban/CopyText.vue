<template>
  <span class="group/copy inline-flex min-w-0 max-w-full items-center gap-1">
    <span class="truncate"><slot /></span>
    <button
      type="button"
      class="pointer-events-auto relative z-10 shrink-0 rounded p-0.5 text-ink-gray-4 opacity-0 transition-opacity hover:bg-surface-gray-2 hover:text-ink-gray-8 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-outline-gray-4 group-hover/copy:opacity-100 [@media(hover:none)]:opacity-70"
      :aria-label="__('Copy')"
      :title="__('Copy')"
      @mousedown.stop
      @touchstart.stop
      @click.stop.prevent="copyToClipboard(text)"
    >
      <i class="lucide-copy block h-3.5 w-3.5" />
    </button>
  </span>
</template>

<script setup>
import { copyToClipboard } from '@/utils'

defineProps({
  text: { type: String, required: true },
})
</script>
