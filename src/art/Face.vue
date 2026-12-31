<script setup lang="ts">
import type { Mood } from './mood';

defineProps<{ x: number; y: number; mood: Mood; mouth?: boolean }>();
</script>

<template>
  <g :transform="`translate(${x} ${y})`" class="fill-none stroke-primary stroke-4 [stroke-linecap:round] [stroke-linejoin:round]">
    <path v-if="mood === 'happy'" d="M-31 4Q-18 -16 -5 4M5 4Q18 -16 31 4" class="stroke-5" />
    <g v-else class="origin-center animate-blink [transform-box:fill-box]">
      <ellipse cx="-17" cy="0" rx="14" ry="17" class="fill-surface" />
      <ellipse cx="17" cy="0" rx="14" ry="17" class="fill-surface" />
      <g v-if="mood === 'oh'" class="fill-primary stroke-none"><circle cx="-16" cy="1" r="4" /><circle cx="16" cy="1" r="4" /></g>
      <g v-else-if="mood === 'think'" class="fill-primary stroke-none"><circle cx="-11" cy="-7" r="6.5" /><circle cx="23" cy="-7" r="6.5" /></g>
      <g v-else class="fill-primary stroke-none"><circle cx="-13" cy="3" r="7" /><circle cx="17" cy="3" r="7" /></g>
    </g>
    <path v-if="mood === 'oh'" d="M-32 -26L-20 -30M32 -26L20 -30" />
    <template v-if="mouth">
      <path v-if="mood === 'happy'" d="M-17 20H17Q15 42 0 42T-17 20Z" class="fill-cherry" />
      <ellipse v-else-if="mood === 'oh'" cx="0" cy="32" rx="7" ry="9" class="fill-primary" />
      <path v-else-if="mood === 'think'" d="M-10 32Q2 27 12 31" />
      <path v-else d="M-17 25Q0 42 17 25" />
    </template>
  </g>
</template>
