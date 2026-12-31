<script setup lang="ts">
import { Shuffle, Star } from '@lucide/vue';
import { computed } from 'vue';
import Bug from '../art/Bug.vue';
import { exercises } from '../lib/exercises';
import { langs } from '../lib/languages';
import { progress, starsOf, streak } from '../lib/progress';
import { exerciseLink } from '../lib/route';
import { startSession } from '../lib/session';
import BugCollection from './BugCollection.vue';
import HeroFigure from './HeroFigure.vue';
import LanguageTower from './LanguageTower.vue';
import StreakBadge from './StreakBadge.vue';

const solved = computed(() => exercises.filter((exercise) => progress.solved[exercise.id]).length);

const stars = computed(() => exercises.reduce((sum, exercise) => sum + starsOf(exercise.id), 0));

const teasing = computed(() => {
  if (!solved.value) return 'Hihi. Ich wohne in deinem Code. Fang mich doch!';
  if (solved.value === exercises.length) return 'Du hast mich überall gefunden. Ich ziehe aus.';
  return `${solved.value} von ${exercises.length} Klammern zu. Mich kriegst du trotzdem nicht.`;
});

const play = () => (location.hash = exerciseLink(startSession()));
</script>

<template>
  <div class="relative isolate flex min-h-dvh flex-col overflow-hidden">
    <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMin slice" aria-hidden="true" class="absolute inset-x-0 top-0 -z-10 h-105 w-full fill-surface">
      <path d="M-20 150q10-46 58-40 18-42 66-30 44-16 62 24 44 0 44 46zM640 74q8-32 42-28 14-30 48-20 32-10 44 18 32 0 32 30zM1190 236q10-44 56-38 18-42 64-30 42-14 60 24 42 0 44 44z" />
    </svg>

    <header class="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-x-10 gap-y-8 px-5 pt-8 lg:px-8">
      <div>
        <h1 tabindex="-1" class="comic-title -rotate-2 outline-none">Klammer auf!</h1>
        <p class="mt-5 max-w-lg text-lg">
          Die Programmierschule für zwischendurch. Nimm dir zehn Minuten, einen Turm und deinen eigenen Kopf.
        </p>
        <div class="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button type="button" class="btn btn-accent min-h-13 px-6 text-lg" @click="play">
            <Shuffle class="size-5" aria-hidden="true" />
            10 Minuten üben
          </button>
          <StreakBadge v-if="streak" />
          <p v-if="stars" class="flex items-center gap-1.5 font-bold whitespace-nowrap">
            <Star class="size-6 fill-accent" aria-hidden="true" />
            {{ stars }} von {{ exercises.length * 3 }}<span class="sr-only"> Sternen</span>
          </p>
        </div>
      </div>

      <div class="flex items-end gap-5">
        <HeroFigure :figure="Bug" :mood="solved === exercises.length ? 'oh' : 'happy'" class="w-28 shrink-0 sm:w-36" />
        <p class="bubble mb-10 max-w-60 font-semibold">{{ teasing }}</p>
      </div>
    </header>

    <main class="mt-auto pt-12">
      <h2 class="sr-only">Aufgaben nach Sprache</h2>
      <div class="relative">
        <div class="absolute inset-x-0 bottom-0 -z-10 h-28 border-t-[0.1875rem] border-primary bg-grass" />
        <div class="mx-auto grid max-w-7xl items-end gap-x-6 gap-y-12 px-5 pb-10 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <LanguageTower v-for="lang in langs" :key="lang" :lang="lang" />
        </div>
      </div>
      <BugCollection />
    </main>
  </div>
</template>
