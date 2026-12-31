<script setup lang="ts">
import BugFigure from '../art/Bug.vue';
import { bugHunts, type Exercise } from '../lib/exercises';

const { exercise } = defineProps<{ exercise: Exercise; caught: boolean }>();

// Farbe kommt von der Sprache, das Muster unterscheidet Käfer derselben Sprache
const pattern = bugHunts.filter((e) => e.lang === exercise.lang).findIndex((e) => e.id === exercise.id) % 4;
</script>

<template>
  <svg :data-lang="exercise.lang" viewBox="0 0 120 150" aria-hidden="true" class="block stroke-primary stroke-4 [stroke-linejoin:round]">
    <path d="M24 28H96Q112 34 112 52V130Q112 146 96 146H24Q8 146 8 130V52Q8 34 24 28Z" class="fill-surface" />
    <svg v-if="caught" x="16" y="48" width="88" height="92" viewBox="0 0 200 200">
      <BugFigure mood="think" shell="fill-lang" head="fill-lang-light" :pattern="pattern" />
    </svg>
    <path v-else d="M46 82Q46 66 60 66T74 82Q74 92 60 98V106M60 120V121" class="fill-none stroke-border stroke-8 [stroke-linecap:round]" />
    <path d="M20 60V96" class="fill-none stroke-background stroke-5 [stroke-linecap:round]" />
    <rect x="18" y="6" width="84" height="24" rx="6" :class="caught ? 'fill-accent' : 'fill-muted'" />
  </svg>
</template>
