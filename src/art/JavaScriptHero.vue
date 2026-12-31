<script setup lang="ts">
import Face from './Face.vue';
import type { Mood } from './mood';

defineProps<{ mood: Mood }>();
</script>

<template>
  <g class="stroke-primary stroke-5 [stroke-linecap:round] [stroke-linejoin:round]">
    <path d="M78 162V184M124 162V184" class="fill-none stroke-7" />
    <path d="M85 191H56Q55 178 71 177L85 180ZM131 191H102Q101 178 117 177L131 180Z" class="fill-cherry" />
    <path v-if="mood === 'happy'" d="M46 112Q24 96 20 70M156 112Q178 96 182 70" class="fill-none stroke-7" />
    <path v-else d="M46 116Q26 124 28 146M156 112Q178 102 180 78" class="fill-none stroke-7" />
    <path d="M52 62L60 34L76 52L90 22L104 50L122 26L128 54L150 42L148 66Z" class="fill-primary" />
    <path d="M56 56H146Q158 56 158 68L156 152Q156 164 144 164H58Q46 164 46 152L44 68Q44 56 56 56Z" class="fill-javascript" />
  </g>
  <Face :x="101" :y="96" :mood="mood" mouth />
</template>
