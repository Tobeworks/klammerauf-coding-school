<script setup lang="ts">
import { Bug } from '@lucide/vue';
import { computed, ref } from 'vue';
import type { Lang } from '../engine/types';
import { exercises } from '../lib/exercises';
import { languages, levelName } from '../lib/languages';
import { progress } from '../lib/progress';
import { exerciseLink, playgroundLink } from '../lib/route';
import HeroFigure from './HeroFigure.vue';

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
  <section :data-lang="lang" class="flex flex-col items-center" @pointerenter="visited = true" @pointerleave="visited = false">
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
            <span class="min-w-0 flex-1">{{ exercise.title }}</span>
            <Bug v-if="exercise.bug" class="size-5 shrink-0 fill-bug" aria-hidden="true" />
            <span class="sr-only">{{ exercise.bug ? ', Bug-Jagd' : '' }}{{ progress.solved[exercise.id] ? ', gelöst' : '' }}</span>
          </a>
        </li>
      </ul>
    </div>

    <a :href="playgroundLink(lang)" class="ink flex w-full items-center justify-between gap-2 rounded-[0.875rem] bg-primary px-3 py-2.5 text-primary-fg hover:underline">
      <span class="headline text-xl">{{ languages[lang].name }}</span>
      <span class="text-sm font-semibold">Spielwiese</span>
    </a>
  </section>
</template>
