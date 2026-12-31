<script setup lang="ts">
import { nextTick, watch } from 'vue';
import HomeView from './components/HomeView.vue';
import WorkshopView from './components/WorkshopView.vue';
import { languages } from './lib/languages';
import { route } from './lib/route';
import { endSession } from './lib/session';

watch(
  route,
  async (to, from) => {
    // Zurück bei den Türmen ist die 10-Minuten-Runde vorbei
    if (!to) endSession();
    const page = to && (to.exercise?.title ?? to.snack?.title ?? `Spielwiese ${languages[to.lang].name}`);
    document.title = page ? `${page} – Klammer auf!` : 'Klammer auf!';
    if (from === undefined && to === undefined) return;
    await nextTick();
    scrollTo(0, 0);
    // Screenreader sollen den Seitenwechsel mitbekommen
    document.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  },
  { immediate: true },
);
</script>

<template>
  <WorkshopView v-if="route" :key="route.exercise?.id ?? route.snack?.id ?? route.lang" :lang="route.lang" :exercise="route.exercise" :snack="route.snack" />
  <HomeView v-else />
</template>
