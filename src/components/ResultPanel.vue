<script setup lang="ts">
import { BugPlay, Check, X } from '@lucide/vue';
import { computed } from 'vue';
import type { Result } from '../engine/types';
import { show } from '../engine/values';
import { explain, explainDifference } from '../lib/explain';
import type { Exercise } from '../lib/exercises';
import type { OutputLine } from '../lib/snacks';
import BugJar from './BugJar.vue';
import ConsoleOutput from './ConsoleOutput.vue';
import ProblemBox from './ProblemBox.vue';
import StarRow from './StarRow.vue';

const { result, solved, stars } = defineProps<{ result: Result; solved: boolean; stars: number; exercise?: Exercise; /** Vergleich mit der Zielausgabe eines Snacks */ lines?: OutputLine[]; nextLink: string; nextLabel: string }>();
defineEmits<{ debug: [call: string] }>();

const praise = computed(() => ['Genau so soll es aussehen.', 'Mit Lösung. Fang neu an und hol dir mehr.', 'Mit Tipps gelöst. Ohne gibt es drei.', 'Ganz allein gelöst!'][stars]);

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
        <StarRow v-if="stars" :stars="stars" class="[&_svg]:size-8" />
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
      <li v-for="check in checks" :key="check.call" :class="['flex items-start max-sm:flex-wrap gap-3 rounded-lg px-3 py-2', check.ok ? 'bg-success-light' : 'bg-error-light']">
        <Check v-if="check.ok" class="mt-0.5 size-5 shrink-0 text-success" :stroke-width="4" aria-hidden="true" />
        <X v-else class="mt-0.5 size-5 shrink-0 text-error" :stroke-width="4" aria-hidden="true" />
        <div class="min-w-0 flex-1">
          <p class="code break-words"><span class="sr-only">{{ check.ok ? 'Bestanden:' : 'Nicht bestanden:' }}</span> {{ check.call }}</p>
          <p v-if="check.error" class="code break-words text-error">{{ check.error }}</p>
          <p v-if="check.error && explain(check.error)" class="font-semibold">{{ explain(check.error) }}</p>
          <p v-if="!check.error && !check.ok && check.got && check.want" class="break-words">
            erwartet <span class="code font-semibold">{{ show(check.want) }}</span
            >, bekommen <span class="code font-semibold text-error">{{ show(check.got) }}</span>
            <strong v-if="explainDifference(check.want, check.got)" class="block font-semibold">{{ explainDifference(check.want, check.got) }}</strong>
          </p>
        </div>
        <button v-if="!check.ok" type="button" class="btn btn-plain px-3 max-sm:w-full" :aria-label="`${check.call} im Debugger ansehen`" @click="$emit('debug', check.call)">
          <BugPlay class="size-5" aria-hidden="true" /> Ansehen
        </button>
      </li>
    </ul>

    <div v-if="lines && !result.error">
      <h3 class="mb-2 font-bold">Deine Ausgabe, Zeile für Zeile</h3>
      <ol class="space-y-2">
        <li v-for="(line, i) in lines" :key="i" :class="['flex items-start gap-3 rounded-lg px-3 py-2', line.ok ? 'bg-success-light' : 'bg-error-light']">
          <component :is="line.ok ? Check : X" :class="['mt-0.5 size-5 shrink-0', line.ok ? 'text-success' : 'text-error']" :stroke-width="4" aria-hidden="true" />
          <div class="min-w-0 flex-1">
            <span class="sr-only">{{ line.ok ? 'Richtig:' : 'Falsch:' }}</span>
            <p v-if="line.ok" class="code break-words whitespace-pre-wrap">{{ line.got }}</p>
            <template v-else>
              <p>erwartet <span class="code block font-semibold break-words whitespace-pre-wrap">{{ line.want ?? 'keine weitere Zeile' }}</span></p>
              <p>bekommen <span class="code block font-semibold break-words whitespace-pre-wrap text-error">{{ line.got ?? 'nichts' }}</span></p>
              <p v-if="line.close" class="font-semibold">Fast! Achte auf Leerzeichen und Großbuchstaben.</p>
            </template>
          </div>
        </li>
      </ol>
    </div>

    <ConsoleOutput v-else :output="result.output" />
    <p v-if="!lines && !result.output && !result.checks.length && !result.error" class="text-secondary">Das Programm lief durch, hat aber nichts ausgegeben.</p>
  </section>
</template>
