<script setup lang="ts">
import type { Component } from 'vue';
import type { Mood } from '../art/mood';

withDefaults(defineProps<{ figure: Component; mood?: Mood }>(), { mood: 'calm' });
</script>

<template>
  <svg viewBox="0 0 208 196" aria-hidden="true" class="block overflow-visible">
    <component :is="figure" :mood="mood" />
  </svg>
</template>
