<script setup lang="ts">
import Face from './Face.vue';
import type { Mood } from './mood';

defineProps<{ mood: Mood }>();
</script>

<template>
  <g class="stroke-primary stroke-5 [stroke-linecap:round] [stroke-linejoin:round]">
    <path d="M80 160V184M122 160V184" class="fill-none stroke-7" />
    <path d="M87 191H58Q57 178 73 177L87 180ZM129 191H100Q99 178 115 177L129 180Z" class="fill-typescript" />
    <path v-if="mood === 'happy'" d="M38 118Q18 104 16 78M164 118Q184 104 186 78" class="fill-none stroke-7" />
    <path v-else d="M38 120Q18 128 20 150M164 120Q184 128 182 150" class="fill-none stroke-7" />
    <circle cx="101" cy="104" r="65" class="fill-lua" />
    <g class="fill-lua-light stroke-4"><circle cx="58" cy="134" r="9" /><circle cx="146" cy="128" r="12" /><circle cx="128" cy="154" r="6" /></g>
    <path d="M44 72Q62 18 118 14Q170 14 180 50Q160 40 148 48Q158 62 158 72Q102 48 44 72Z" class="fill-typescript" />
    <path d="M40 76Q102 46 162 76" class="fill-none stroke-surface stroke-14" />
    <path d="M36 70Q102 38 166 70M42 86Q102 58 160 86" class="fill-none" />
    <circle cx="180" cy="54" r="10" class="fill-surface" />
  </g>
  <Face :x="101" :y="106" :mood="mood" mouth />
</template>
