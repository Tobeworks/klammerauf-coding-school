<script setup lang="ts">
import { nextTick, watch } from 'vue';
import { t } from './lib/i18n';
import HomeView from './components/HomeView.vue';
import WorkshopView from './components/WorkshopView.vue';
import { languages } from './lib/languages';
import { route } from './lib/route';
import { endSession } from './lib/session';

watch(
  route,
  async (to, from) => {
    // Going back to the towers ends the 10-minute round
    if (!to) endSession();
    const page = to && (to.exercise?.title ?? to.snack?.title ?? `${t('Spielwiese', 'Playground')} ${languages[to.lang].name}`);
    document.title = page ? `${page} – Klammer auf!` : 'Klammer auf!';
    if (from === undefined && to === undefined) return;
    await nextTick();
    scrollTo(0, 0);
    // Let screen readers notice the page change
    document.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
  },
  { immediate: true },
);
</script>

<template>
  <WorkshopView v-if="route" :key="route.exercise?.id ?? route.snack?.id ?? route.lang" :lang="route.lang" :exercise="route.exercise" :snack="route.snack" />
  <HomeView v-else />
</template>
