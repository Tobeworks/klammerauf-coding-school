<script setup lang="ts">
import Face from './Face.vue';
import type { Mood } from './mood';

defineProps<{ mood: Mood }>();
</script>

<template>
  <g class="stroke-primary stroke-5 [stroke-linecap:round] [stroke-linejoin:round]">
    <path d="M40 130L16 118M36 152L12 156M46 172L28 188M160 130L184 118M164 152L188 156M154 172L172 188" class="fill-none stroke-7" />
    <path d="M78 46Q72 18 50 20M122 46Q128 18 150 20" class="fill-none" />
    <circle cx="48" cy="20" r="6" class="fill-cherry" />
    <circle cx="152" cy="20" r="6" class="fill-cherry" />
    <path d="M100 84C152 84 168 122 164 150C160 178 134 190 100 190S40 178 36 150C32 122 48 84 100 84Z" class="fill-cherry" />
    <path d="M100 100V190" class="fill-none" />
    <g class="fill-primary stroke-none"><circle cx="64" cy="138" r="11" /><circle cx="138" cy="136" r="11" /><circle cx="80" cy="168" r="8" /><circle cx="122" cy="168" r="8" /></g>
    <path d="M100 36C140 36 150 60 146 82C142 108 122 114 100 114S58 108 54 82C50 60 60 36 100 36Z" class="fill-bug" />
  </g>
  <Face :x="100" :y="68" :mood="mood" mouth />
</template>
