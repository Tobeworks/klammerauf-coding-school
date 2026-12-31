<script setup lang="ts">
import Face from './Face.vue';
import type { Mood } from './mood';

defineProps<{ mood: Mood }>();
</script>

<template>
  <g class="stroke-primary stroke-5 [stroke-linecap:round] [stroke-linejoin:round]">
    <path d="M158 176Q190 180 188 148Q178 160 160 156Z" class="fill-python" />
    <ellipse cx="100" cy="169" rx="74" ry="22" class="fill-python" />
    <ellipse cx="102" cy="145" rx="56" ry="19" class="fill-python" />
    <path d="M112 140C158 118 52 112 98 70" class="fill-none stroke-46" />
    <path d="M112 140C158 118 52 112 98 70" class="fill-none stroke-python stroke-36" />
    <path d="M92 124L112 118M84 106L104 104" class="fill-none stroke-javascript stroke-7" />
    <path d="M44 162L56 178M70 168L80 184M112 170L118 186M138 164L148 178" class="fill-none stroke-javascript stroke-7" />
    <path d="M100 14C140 14 152 38 148 58C144 82 122 90 100 90S56 82 52 58C48 38 60 14 100 14Z" class="fill-python" />
  </g>
  <Face :x="100" :y="46" :mood="mood" mouth />
  <path v-if="mood === 'calm'" d="M117 73Q128 82 138 80M138 80L150 74M138 80L149 88" class="fill-none stroke-cherry stroke-5 [stroke-linecap:round] [stroke-linejoin:round]" />
</template>
