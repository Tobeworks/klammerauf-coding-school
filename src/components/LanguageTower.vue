<script setup lang="ts">
import { Bug, Cookie } from '@lucide/vue';
import { computed, ref } from 'vue';
import type { Lang } from '../engine/types';
import { exercises } from '../lib/exercises';
import { languages, levelName } from '../lib/languages';
import { progress, starsOf } from '../lib/progress';
import { exerciseLink, playgroundLink, snackLink } from '../lib/route';
import { nextSnack } from '../lib/snacks';
import HeroFigure from './HeroFigure.vue';
import StarRow from './StarRow.vue';

const { lang } = defineProps<{ lang: Lang }>();

const own = exercises.filter((exercise) => exercise.lang === lang);
// Das höchste Level steht oben
const floors = [...new Set(own.map((exercise) => exercise.level))].sort((a, b) => b - a).map((level) => ({ level, exercises: own.filter((e) => e.level === level) }));
const WIDTHS = ['w-full', 'w-[95%]', 'w-[90%]', 'w-[85%]'];
const width = (index: number) => WIDTHS[Math.min(floors.length - 1 - index, WIDTHS.length - 1)];

const visited = ref(false);
const done = computed(() => own.every((exercise) => progress.solved[exercise.id]));
</script>

<template>
  <section :data-lang="lang" class="relative flex flex-col items-center sm:before:absolute sm:before:-inset-x-[100vw] sm:before:-bottom-10 sm:before:-z-10 sm:before:h-28 sm:before:border-t-[0.1875rem] sm:before:border-primary sm:before:bg-grass" @pointerenter="visited = true" @pointerleave="visited = false">
    <HeroFigure :figure="languages[lang].hero" :mood="visited || done ? 'happy' : 'calm'" class="-mb-1 w-32" />

    <div v-for="(floor, index) in floors" :key="floor.level" :class="[width(index), 'panel -mb-[0.1875rem] overflow-hidden']">
      <h3 class="flex items-baseline justify-between gap-2 border-b-[0.1875rem] border-primary bg-lang px-3 pt-1 pb-1.5">
        <span class="headline text-lg">Level {{ floor.level }}</span>
        <span class="text-sm font-semibold">{{ levelName(floor.level) }}</span>
      </h3>
      <ul class="divide-y-2 divide-border">
        <li v-for="exercise in floor.exercises" :key="exercise.id">
          <a
            :href="exerciseLink(exercise.id)"
            :class="['flex min-h-12 items-center gap-2.5 px-3 py-2 leading-snug font-semibold -outline-offset-4 hover:bg-lang-light', progress.solved[exercise.id] && 'bg-lang-light']"
          >
            <span aria-hidden="true" class="headline w-6 shrink-0 text-2xl">{{ progress.solved[exercise.id] ? '{}' : '{' }}</span>
            <span class="min-w-0 flex-1">
              {{ exercise.title }}
              <StarRow v-if="progress.solved[exercise.id]" :stars="starsOf(exercise.id)" class="[&_svg]:size-4" />
            </span>
            <Bug v-if="exercise.bug" class="size-5 shrink-0 fill-bug" aria-hidden="true" />
            <span class="sr-only">{{ exercise.bug ? ', Bug-Jagd' : '' }}{{ progress.solved[exercise.id] ? ', gelöst' : '' }}</span>
          </a>
        </li>
      </ul>
    </div>

    <div class="w-full rounded-[0.875rem] bg-primary p-2.5 text-primary-fg">
      <p class="headline text-center text-xl">{{ languages[lang].name }}</p>
      <div class="mt-2 grid grid-cols-2 gap-2 text-primary">
        <a :href="snackLink(nextSnack(lang).id)" class="btn btn-plain px-2"><Cookie class="size-5 fill-lang" aria-hidden="true" /> Snack</a>
        <a :href="playgroundLink(lang)" class="btn btn-plain px-2">Spielwiese</a>
      </div>
    </div>
  </section>
</template>
