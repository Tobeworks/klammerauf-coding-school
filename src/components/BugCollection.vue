<script setup lang="ts">
import { computed } from 'vue';
import { t } from '../lib/i18n';
import { bugHunts } from '../lib/exercises';
import { languages } from '../lib/languages';
import { progress } from '../lib/progress';
import { exerciseLink } from '../lib/route';
import BugJar from './BugJar.vue';

const caught = computed(() => bugHunts.filter((exercise) => progress.solved[exercise.id]).length);
</script>

<template>
  <section aria-labelledby="sammlung" class="bg-grass">
    <div class="mx-auto max-w-7xl px-5 pt-4 pb-12 lg:px-8">
      <h2 id="sammlung" class="headline text-3xl">{{ t('Deine Käfersammlung', 'Your beetle collection') }}</h2>
      <p class="mt-1 text-lg">{{ t(`${caught} von ${bugHunts.length} gefangen. Jede Bug-Jagd bringt dir einen neuen ins Glas.`, `${caught} of ${bugHunts.length} caught. Every bug hunt puts a new one in the jar.`) }}</p>
      <ul class="mt-6 grid grid-cols-3 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
        <li v-for="exercise in bugHunts" :key="exercise.id">
          <a :href="exerciseLink(exercise.id)" class="group flex flex-col items-center gap-2 rounded-xl text-center">
            <BugJar :exercise="exercise" :caught="!!progress.solved[exercise.id]" class="w-24 transition-transform group-hover:-rotate-4" />
            <span class="leading-snug font-semibold group-hover:underline">{{ progress.solved[exercise.id] ? exercise.bug : t('Noch frei', 'Still at large') }}</span>
            <span class="text-sm">{{ languages[exercise.lang].name }}<span class="sr-only">: {{ exercise.title }}</span></span>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>
