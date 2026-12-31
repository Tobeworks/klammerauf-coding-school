<script setup lang="ts">
import Face from './Face.vue';
import type { Mood } from './mood';

defineProps<{ mood: Mood }>();
</script>

<template>
  <g class="stroke-primary stroke-5 [stroke-linecap:round] [stroke-linejoin:round]">
    <path d="M56 138Q52 190 58 190H86V178H116V190H144Q150 190 146 138Z" class="fill-php" />
    <path d="M62 180H78M124 180H140" class="fill-none stroke-surface" />
    <path d="M64 46C20 14 0 58 14 96C22 118 48 122 62 104Z" class="fill-php" />
    <path d="M138 46C182 14 202 58 188 96C180 118 154 122 140 104Z" class="fill-php" />
    <path d="M52 56C30 44 22 68 30 88C36 100 46 102 54 94ZM150 56C172 44 180 68 172 88C166 100 156 102 148 94Z" class="fill-background stroke-none" />
    <path d="M101 22C142 22 154 50 152 84C150 120 130 140 101 140S52 120 50 84C48 50 60 22 101 22Z" class="fill-php" />
    <path d="M92 24Q90 8 82 8M102 22Q104 6 112 6" class="fill-none" />
    <path v-if="mood !== 'oh'" d="M66 116Q74 128 84 124" class="fill-none stroke-4" />
    <path v-if="mood === 'happy'" d="M101 100C98 150 156 146 154 104" class="fill-none stroke-28" />
    <path v-else d="M101 100C100 140 98 162 124 158" class="fill-none stroke-28" />
    <path v-if="mood === 'happy'" d="M101 96C98 150 156 146 154 104" class="fill-none stroke-php stroke-18" />
    <path v-else d="M101 96C100 140 98 162 124 158" class="fill-none stroke-php stroke-18" />
    <path d="M94 114L108 114M95 127L109 125" class="fill-none stroke-3" />
  </g>
  <Face :x="101" :y="70" :mood="mood" />
</template>
