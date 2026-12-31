<script setup lang="ts">
import { Star } from '@lucide/vue';
import { t } from '../lib/i18n';

defineProps<{ stars: number }>();
</script>

<template>
  <span class="flex gap-0.5">
    <Star v-for="n in 3" :key="n" :class="n <= stars ? 'fill-accent' : 'fill-surface text-secondary'" aria-hidden="true" />
    <span class="sr-only">{{ t(`${stars} von 3 Sternen`, `${stars} of 3 stars`) }}</span>
  </span>
</template>
