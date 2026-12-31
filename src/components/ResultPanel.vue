<script setup lang="ts">
import { BugPlay, Check, X } from '@lucide/vue';
import { t } from '../lib/i18n';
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

const { result, solved, stars } = defineProps<{ result: Result; solved: boolean; stars: number; exercise?: Exercise; /** Comparison with a snack's target output */ lines?: OutputLine[]; nextLink: string; nextLabel: string }>();
defineEmits<{ debug: [call: string] }>();

const praise = computed(() => [
  t('Genau so soll es aussehen.', 'That is exactly how it should look.'),
  t('Mit Lösung. Fang neu an und hol dir mehr.', 'With the solution. Start over and earn more.'),
  t('Mit Tipps gelöst. Ohne gibt es drei.', 'Solved with hints. Without them you get three.'),
  t('Ganz allein gelöst!', 'Solved all on your own!'),
][stars]);

// If the program crashes, the error says it all. The tests would only be noise
const checks = computed(() => (result.error ? [] : result.checks));

// Speech bubble with 14 spikes, alternating long and short
const burst = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * 2 * Math.PI;
  const radius = i % 2 ? 0.76 : 1;
  return `${(100 + 97 * radius * Math.cos(angle)).toFixed(1)},${(60 + 57 * radius * Math.sin(angle)).toFixed(1)}`;
}).join(' ');
</script>

<template>
  <section :aria-label="t('Ergebnis', 'Result')" class="min-h-0 space-y-4 overflow-auto p-4">
    <div v-if="solved" class="flex flex-wrap items-center gap-x-6 gap-y-3" role="status">
      <div class="relative grid w-64 max-w-full animate-pop place-items-center">
        <svg viewBox="0 0 200 120" aria-hidden="true" class="col-start-1 row-start-1 w-full overflow-visible">
          <polygon :points="burst" class="fill-accent stroke-primary stroke-4 [stroke-linejoin:round]" />
        </svg>
        <p class="headline col-start-1 row-start-1 -rotate-6 text-3xl">{{ t('Klammer zu!', 'Bracket closed!') }}</p>
      </div>
      <div class="space-y-2">
        <StarRow v-if="stars" :stars="stars" class="[&_svg]:size-8" />
        <p class="font-semibold">{{ praise }}</p>
        <a :href="nextLink" class="btn btn-accent text-lg">{{ nextLabel }}</a>
      </div>
      <div v-if="exercise?.bug" class="flex items-center gap-3">
        <BugJar :exercise="exercise" caught class="w-20 shrink-0" />
        <p class="max-w-44">{{ t('Gefangen:', 'Caught:') }} <strong>{{ exercise.bug }}</strong></p>
      </div>
    </div>

    <ProblemBox v-if="result.error" :problem="result.error" />

    <div v-if="result.types?.length" class="space-y-2">
      <h3 class="headline text-lg">{{ t('TypeScript hat Einwände', 'TypeScript objects') }}</h3>
      <ProblemBox v-for="(problem, i) in result.types" :key="i" :problem="problem" />
    </div>

    <ul v-if="checks.length" class="space-y-2">
      <li v-for="check in checks" :key="check.call" :class="['flex items-start max-sm:flex-wrap gap-3 rounded-lg px-3 py-2', check.ok ? 'bg-success-light' : 'bg-error-light']">
        <Check v-if="check.ok" class="mt-0.5 size-5 shrink-0 text-success" :stroke-width="4" aria-hidden="true" />
        <X v-else class="mt-0.5 size-5 shrink-0 text-error" :stroke-width="4" aria-hidden="true" />
        <div class="min-w-0 flex-1">
          <p class="code break-words"><span class="sr-only">{{ check.ok ? t('Bestanden:', 'Passed:') : t('Nicht bestanden:', 'Failed:') }}</span> {{ check.call }}</p>
          <p v-if="check.error" class="code break-words text-error">{{ check.error }}</p>
          <p v-if="check.error && explain(check.error)" class="font-semibold">{{ explain(check.error) }}</p>
          <p v-if="!check.error && !check.ok && check.got && check.want" class="break-words">
            {{ t('erwartet', 'expected') }} <span class="code font-semibold">{{ show(check.want) }}</span
            >, {{ t('bekommen', 'got') }} <span class="code font-semibold text-error">{{ show(check.got) }}</span>
            <strong v-if="explainDifference(check.want, check.got)" class="block font-semibold">{{ explainDifference(check.want, check.got) }}</strong>
          </p>
        </div>
        <button v-if="!check.ok" type="button" class="btn btn-plain px-3 max-sm:w-full" :aria-label="t(`${check.call} im Debugger ansehen`, `View ${check.call} in the debugger`)" @click="$emit('debug', check.call)">
          <BugPlay class="size-5" aria-hidden="true" /> {{ t('Ansehen', 'Take a look') }}
        </button>
      </li>
    </ul>

    <div v-if="lines && !result.error">
      <h3 class="mb-2 font-bold">{{ t('Deine Ausgabe, Zeile für Zeile', 'Your output, line by line') }}</h3>
      <ol class="space-y-2">
        <li v-for="(line, i) in lines" :key="i" :class="['flex items-start gap-3 rounded-lg px-3 py-2', line.ok ? 'bg-success-light' : 'bg-error-light']">
          <component :is="line.ok ? Check : X" :class="['mt-0.5 size-5 shrink-0', line.ok ? 'text-success' : 'text-error']" :stroke-width="4" aria-hidden="true" />
          <div class="min-w-0 flex-1">
            <span class="sr-only">{{ line.ok ? t('Richtig:', 'Right:') : t('Falsch:', 'Wrong:') }}</span>
            <p v-if="line.ok" class="code break-words whitespace-pre-wrap">{{ line.got }}</p>
            <template v-else>
              <p>{{ t('erwartet', 'expected') }} <span class="code block font-semibold break-words whitespace-pre-wrap">{{ line.want ?? t('keine weitere Zeile', 'no further line') }}</span></p>
              <p>{{ t('bekommen', 'got') }} <span class="code block font-semibold break-words whitespace-pre-wrap text-error">{{ line.got ?? t('nichts', 'nothing') }}</span></p>
              <p v-if="line.close" class="font-semibold">{{ t('Fast! Achte auf Leerzeichen und Großbuchstaben.', 'Almost! Watch the spaces and capital letters.') }}</p>
            </template>
          </div>
        </li>
      </ol>
    </div>

    <ConsoleOutput v-else :output="result.output" />
    <p v-if="!lines && !result.output && !result.checks.length && !result.error" class="text-secondary">{{ t('Das Programm lief durch, hat aber nichts ausgegeben.', 'The program ran through but printed nothing.') }}</p>
  </section>
</template>
