<script setup lang="ts">
import Face from './Face.vue';
import type { Mood } from './mood';

withDefaults(defineProps<{ mood: Mood; shell?: string; head?: string; pattern?: number }>(), { shell: 'fill-cherry', head: 'fill-bug', pattern: 0 });
</script>

<template>
  <g class="stroke-primary stroke-5 [stroke-linecap:round] [stroke-linejoin:round]">
    <path d="M40 130L16 118M36 152L12 156M46 172L28 188M160 130L184 118M164 152L188 156M154 172L172 188" class="fill-none stroke-7" />
    <path d="M78 46Q72 18 50 20M122 46Q128 18 150 20" class="fill-none" />
    <circle cx="48" cy="20" r="6" class="fill-cherry" />
    <circle cx="152" cy="20" r="6" class="fill-cherry" />
    <path d="M100 84C152 84 168 122 164 150C160 178 134 190 100 190S40 178 36 150C32 122 48 84 100 84Z" :class="shell" />
    <path d="M100 100V190" class="fill-none" />
    <path v-if="pattern === 1" d="M46 130H86M114 130H154M46 154H88M112 154H154" class="fill-none stroke-8" />
    <path v-else-if="pattern === 2" d="M46 142L56 130L66 142L76 130L86 142M114 142L124 130L134 142L144 130L154 142M62 168L74 158L86 168M114 168L126 158L138 168" class="fill-none" />
    <g v-else-if="pattern === 3" class="fill-surface"><circle cx="68" cy="142" r="13" /><circle cx="132" cy="142" r="13" /></g>
    <g v-else class="fill-primary stroke-none"><circle cx="64" cy="138" r="11" /><circle cx="138" cy="136" r="11" /><circle cx="80" cy="168" r="8" /><circle cx="122" cy="168" r="8" /></g>
    <path d="M100 36C140 36 150 60 146 82C142 108 122 114 100 114S58 108 54 82C50 60 60 36 100 36Z" :class="head" />
  </g>
  <Face :x="100" :y="68" :mood="mood" mouth />
</template>
