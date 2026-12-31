<script setup lang="ts">
import { BugPlay, Check, X } from '@lucide/vue';
import { computed } from 'vue';
import type { Result } from '../engine/types';
import { show } from '../engine/values';
import type { Exercise } from '../lib/exercises';
import BugJar from './BugJar.vue';
import ConsoleOutput from './ConsoleOutput.vue';
import ProblemBox from './ProblemBox.vue';
import StarRow from './StarRow.vue';

const { result, solved, stars } = defineProps<{ result: Result; solved: boolean; stars: number; exercise?: Exercise; nextLink: string; nextLabel: string }>();
defineEmits<{ debug: [call: string] }>();

const praise = computed(() => ['', 'Mit Lösung. Fang neu an und hol dir mehr.', 'Mit Tipps gelöst. Ohne gibt es drei.', 'Ganz allein gelöst!'][stars]);

// Bricht das Programm ab, sagt der Fehler alles. Die Tests dazu wären nur Lärm
const checks = computed(() => (result.error ? [] : result.checks));

// Sprechblase mit 14 Zacken, abwechselnd lang und kurz
const burst = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * 2 * Math.PI;
  const radius = i % 2 ? 0.76 : 1;
  return `${(100 + 97 * radius * Math.cos(angle)).toFixed(1)},${(60 + 57 * radius * Math.sin(angle)).toFixed(1)}`;
}).join(' ');
</script>

<template>
  <section aria-label="Ergebnis" class="min-h-0 space-y-4 overflow-auto p-4">
    <div v-if="solved" class="flex flex-wrap items-center gap-x-6 gap-y-3" role="status">
      <div class="relative grid w-64 max-w-full animate-pop place-items-center">
        <svg viewBox="0 0 200 120" aria-hidden="true" class="col-start-1 row-start-1 w-full overflow-visible">
          <polygon :points="burst" class="fill-accent stroke-primary stroke-4 [stroke-linejoin:round]" />
        </svg>
        <p class="headline col-start-1 row-start-1 -rotate-6 text-3xl">Klammer zu!</p>
      </div>
      <div class="space-y-2">
        <StarRow :stars="stars" class="[&_svg]:size-8" />
        <p class="font-semibold">{{ praise }}</p>
        <a :href="nextLink" class="btn btn-accent text-lg">{{ nextLabel }}</a>
      </div>
      <div v-if="exercise?.bug" class="flex items-center gap-3">
        <BugJar :exercise="exercise" caught class="w-20 shrink-0" />
        <p class="max-w-44">Gefangen: <strong>{{ exercise.bug }}</strong></p>
      </div>
    </div>

    <ProblemBox v-if="result.error" :problem="result.error" />

    <div v-if="result.types?.length" class="space-y-2">
      <h3 class="headline text-lg">TypeScript hat Einwände</h3>
      <ProblemBox v-for="(problem, i) in result.types" :key="i" :problem="problem" />
    </div>

    <ul v-if="checks.length" class="space-y-2">
      <li v-for="check in checks" :key="check.call" :class="['flex items-start gap-3 rounded-lg px-3 py-2', check.ok ? 'bg-success-light' : 'bg-error-light']">
        <Check v-if="check.ok" class="mt-0.5 size-5 shrink-0 text-success" :stroke-width="4" aria-hidden="true" />
        <X v-else class="mt-0.5 size-5 shrink-0 text-error" :stroke-width="4" aria-hidden="true" />
        <div class="min-w-0 flex-1">
          <p class="code break-words"><span class="sr-only">{{ check.ok ? 'Bestanden:' : 'Nicht bestanden:' }}</span> {{ check.call }}</p>
          <p v-if="check.error" class="code break-words text-error">{{ check.error }}</p>
          <p v-else-if="!check.ok && check.got && check.want" class="break-words">
            erwartet <span class="code font-semibold">{{ show(check.want) }}</span
            >, bekommen <span class="code font-semibold text-error">{{ show(check.got) }}</span>
          </p>
        </div>
        <button v-if="!check.ok" type="button" class="btn btn-plain px-3" :aria-label="`${check.call} im Debugger ansehen`" @click="$emit('debug', check.call)">
          <BugPlay class="size-5" aria-hidden="true" /> Ansehen
        </button>
      </li>
    </ul>

    <ConsoleOutput :output="result.output" />
    <p v-if="!result.output && !result.checks.length && !result.error" class="text-secondary">Das Programm lief durch, hat aber nichts ausgegeben.</p>
  </section>
</template>
