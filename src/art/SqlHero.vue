<script setup lang="ts">
import Face from './Face.vue';
import type { Mood } from './mood';

defineProps<{ mood: Mood }>();
</script>

<template>
  <g class="stroke-primary stroke-5 [stroke-linecap:round] [stroke-linejoin:round]">
    <path d="M78 166V184M124 166V184" class="fill-none stroke-7" />
    <path d="M85 191H56Q55 178 71 177L85 180ZM131 191H102Q101 178 117 177L131 180Z" class="fill-surface" />
    <path v-if="mood === 'happy'" d="M42 112Q22 98 18 72M160 112Q180 98 184 72" class="fill-none stroke-7" />
    <path v-else d="M42 116Q22 126 26 148M160 116Q180 126 176 148" class="fill-none stroke-7" />
    <path d="M42 38V146Q42 168 101 168T160 146V38Z" class="fill-sql" />
    <path d="M42 124Q42 146 101 146T160 124" class="fill-none" />
    <ellipse cx="101" cy="38" rx="59" ry="20" class="fill-sql-light" />
    <path d="M74 38H128M88 31V45M114 31V45" class="fill-none stroke-4" />
  </g>
  <Face :x="101" :y="86" :mood="mood" mouth />
</template>
