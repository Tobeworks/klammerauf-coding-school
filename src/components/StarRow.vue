<script setup lang="ts">
import { Star } from '@lucide/vue';

defineProps<{ stars: number }>();
</script>

<template>
  <span class="flex gap-0.5">
    <Star v-for="n in 3" :key="n" :class="n <= stars ? 'fill-accent' : 'fill-surface text-secondary'" aria-hidden="true" />
    <span class="sr-only">{{ stars }} von 3 Sternen</span>
  </span>
</template>
