<script setup lang="ts">
import Face from './Face.vue';
import type { Mood } from './mood';

defineProps<{ mood: Mood }>();
</script>

<template>
  <g class="stroke-primary stroke-5 [stroke-linecap:round] [stroke-linejoin:round]">
    <path d="M78 162V184M124 162V184" class="fill-none stroke-7" />
    <path d="M85 191H56Q55 178 71 177L85 180ZM131 191H102Q101 178 117 177L131 180Z" class="fill-surface" />
    <path v-if="mood === 'happy'" d="M46 112Q24 96 20 70" class="fill-none stroke-7" />
    <path v-else d="M46 112Q22 120 26 142" class="fill-none stroke-7" />
    <path d="M56 56H146Q158 56 158 68L156 152Q156 164 144 164H58Q46 164 46 152L44 68Q44 56 56 56Z" class="fill-typescript" />
    <path d="M42 62Q42 18 101 18T160 62Z" class="fill-javascript" />
    <path d="M86 20Q84 40 86 60M116 20Q118 40 116 60" class="fill-none" />
    <path d="M32 62H172" class="stroke-10" />
    <path d="M152 146L174 78L188 83L166 151Z" class="fill-surface" />
    <path d="M171 90L176 92M167 102L175 105M163 115L168 117M159 127L167 130" class="fill-none stroke-3" />
    <path d="M154 116Q166 124 172 116" class="fill-none stroke-7" />
  </g>
  <Face :x="101" :y="98" :mood="mood" mouth />
</template>
