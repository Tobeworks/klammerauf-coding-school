<script setup lang="ts">
import { Shuffle, Star } from '@lucide/vue';
import { computed } from 'vue';
import Bug from '../art/Bug.vue';
import { exercises } from '../lib/exercises';
import { langs, languages } from '../lib/languages';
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

const showTower = (lang: string) => document.getElementById(`turm-${lang}`)?.scrollIntoView({ inline: 'center', block: 'nearest' });
const play = () => (location.hash = exerciseLink(startSession()));
</script>

<template>
  <div class="relative isolate flex min-h-dvh flex-col overflow-hidden">
    <svg viewBox="0 0 1440 420" preserveAspectRatio="xMidYMin slice" aria-hidden="true" class="absolute inset-x-0 top-0 -z-10 h-105 w-full fill-surface">
      <path d="M-20 150q10-46 58-40 18-42 66-30 44-16 62 24 44 0 44 46zM640 74q8-32 42-28 14-30 48-20 32-10 44 18 32 0 32 30zM1190 236q10-44 56-38 18-42 64-30 42-14 60 24 42 0 44 44z" />
    </svg>

    <header class="mx-auto flex w-full max-w-7xl flex-wrap items-end justify-between gap-x-10 gap-y-4 px-5 pt-8 sm:gap-y-8 lg:px-8">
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
        <HeroFigure :figure="Bug" :mood="solved === exercises.length ? 'oh' : 'happy'" class="w-20 shrink-0 sm:w-36" />
        <p class="bubble mb-4 max-w-60 sm:mb-10 font-semibold">{{ teasing }}</p>
      </div>
    </header>

    <main class="mt-auto pt-6 sm:pt-12">
      <h2 class="sr-only">Aufgaben nach Sprache</h2>
      <nav aria-label="Zum Turm" class="grid grid-cols-3 gap-2 px-5 pb-4 sm:hidden">
        <button v-for="lang in langs" :key="lang" type="button" :data-lang="lang" class="ink min-h-11 rounded-xl bg-lang text-sm font-bold" @click="showTower(lang)">{{ languages[lang].name }}</button>
      </nav>
      <!-- Auf dem Handy liegen die Türme nebeneinander zum Wischen, der Rasen gehört dann zum Rahmen statt zum Turm -->
      <div class="relative max-sm:before:absolute max-sm:before:inset-x-0 max-sm:before:bottom-0 max-sm:before:-z-10 max-sm:before:h-28 max-sm:before:border-t-[0.1875rem] max-sm:before:border-primary max-sm:before:bg-grass">
        <div class="mx-auto flex max-w-7xl snap-x snap-mandatory items-end gap-x-4 overflow-x-auto px-8 pb-10 motion-safe:scroll-smooth sm:flex-wrap sm:justify-center sm:gap-x-8 sm:gap-y-20 sm:overflow-visible sm:px-5 lg:px-8">
          <LanguageTower v-for="lang in langs" :id="`turm-${lang}`" :key="lang" :lang="lang" class="w-full shrink-0 max-sm:snap-center sm:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)]" />
        </div>
      </div>
      <BugCollection />
    </main>
  </div>
</template>
