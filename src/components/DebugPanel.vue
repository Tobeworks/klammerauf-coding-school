<script setup lang="ts">
import { Pause, Play, SkipBack, SkipForward, StepBack, StepForward, X } from '@lucide/vue';
import { t } from '../lib/i18n';
import { computed, onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';
import type { Result } from '../engine/types';
import ConsoleOutput from './ConsoleOutput.vue';
import ProblemBox from './ProblemBox.vue';
import ValueBox from './ValueBox.vue';

const { result, call } = defineProps<{ result: Result; call?: string }>();
const index = defineModel<number>({ required: true });
defineEmits<{ close: [] }>();

const last = computed(() => result.steps.length - 1);
const step = computed(() => result.steps[index.value]);
const atEnd = computed(() => index.value === last.value);

const place = computed(() => {
  const { line, fn } = step.value;
  if (!line) return call ? t(`Aufruf ${call}`, `Call ${call}`) : t('Programm zu Ende', 'End of the program');
  return t('Zeile', 'Line') + ` ${line}` + (fn && ` in ${fn}`);
});

/** Variables, and whether they changed since the last step in the same function */
const variables = computed(() => {
  const before = result.steps.slice(0, index.value).findLast((s) => s.fn === step.value.fn);
  const old = new Map(before?.vars.map(([name, value]) => [name, JSON.stringify(value)]));
  return step.value.vars.map(([name, value]) => ({ name, value, changed: old.get(name) !== JSON.stringify(value) }));
});

const go = (to: number) => (index.value = Math.max(0, Math.min(last.value, to)));

const playing = ref(false);
let timer = 0;
function pause() {
  clearInterval(timer);
  playing.value = false;
}
function toggle() {
  if (playing.value) return pause();
  if (atEnd.value) go(0);
  playing.value = true;
  timer = window.setInterval(() => (atEnd.value ? pause() : go(index.value + 1)), 700);
}
function move(to: number) {
  pause();
  go(to);
}
function keys(event: KeyboardEvent) {
  // The slider already handles the arrow keys itself
  if (event.target instanceof HTMLInputElement) return;
  if (event.key === 'ArrowRight') move(index.value + 1);
  else if (event.key === 'ArrowLeft') move(index.value - 1);
  else return;
  event.preventDefault();
}

const forward = useTemplateRef('forward');
onMounted(() => forward.value?.focus({ preventScroll: true }));
onBeforeUnmount(pause);
</script>

<template>
  <section aria-label="Debugger" class="flex min-h-0 flex-col" @keydown="keys">
    <div class="flex flex-wrap items-center gap-2 border-b-[0.1875rem] border-primary bg-lang-light p-2.5">
      <div class="flex gap-1.5">
        <button type="button" class="btn btn-plain px-2.5" :disabled="index === 0" :aria-label="t('Zum Anfang', 'To the start')" :title="t('Zum Anfang', 'To the start')" @click="move(0)"><SkipBack class="size-5" /></button>
        <button type="button" class="btn btn-plain px-2.5" :disabled="index === 0" :aria-label="t('Schritt zurück', 'Step back')" :title="t('Schritt zurück (Pfeil links)', 'Step back (left arrow)')" @click="move(index - 1)"><StepBack class="size-5" /></button>
        <button type="button" class="btn btn-plain px-2.5" :aria-label="playing ? t('Anhalten', 'Pause') : t('Abspielen', 'Play')" :title="playing ? t('Anhalten', 'Pause') : t('Abspielen', 'Play')" @click="toggle">
          <component :is="playing ? Pause : Play" class="size-5" />
        </button>
        <button ref="forward" type="button" class="btn btn-accent px-2.5" :aria-disabled="atEnd" :aria-label="t('Schritt vor', 'Step forward')" :title="t('Schritt vor (Pfeil rechts)', 'Step forward (right arrow)')" @click="move(index + 1)"><StepForward class="size-5" /></button>
        <button type="button" class="btn btn-plain px-2.5" :disabled="atEnd" :aria-label="t('Zum Ende', 'To the end')" :title="t('Zum Ende', 'To the end')" @click="move(last)"><SkipForward class="size-5" /></button>
      </div>
      <label class="flex min-w-48 flex-1 items-center gap-3">
        <span class="font-semibold whitespace-nowrap tabular-nums">{{ t(`Schritt ${index + 1} von ${last + 1}`, `Step ${index + 1} of ${last + 1}`) }}</span>
        <input v-model.number="index" type="range" min="0" :max="last" class="h-8 min-w-0 flex-1 accent-cherry" @input="pause" />
      </label>
      <button type="button" class="btn btn-plain px-2.5" :aria-label="t('Debugger schließen', 'Close debugger')" :title="t('Debugger schließen', 'Close debugger')" @click="$emit('close')"><X class="size-5" /></button>
    </div>

    <div class="min-h-0 flex-1 space-y-4 overflow-auto p-4">
      <p class="headline text-xl break-words" aria-live="polite">{{ place }}</p>

      <ProblemBox v-if="result.error && atEnd" :problem="result.error" />
      <p v-if="result.stopped && atEnd" class="rounded-lg border-2 border-error bg-error-light px-3 py-2 font-semibold">
        {{ t(`Nach ${last + 1} Schritten angehalten. Dreht sich hier eine Schleife ohne Ende?`, `Stopped after ${last + 1} steps. Is there a loop that never ends?`) }}
      </p>

      <div v-if="step.ret" class="flex flex-wrap items-center gap-3">
        <span class="headline rounded-lg bg-primary px-3 py-1.5 text-primary-fg">{{ step.line ? t('gibt zurück', 'returns') : t('Ergebnis', 'Result') }}</span>
        <ValueBox :value="step.ret" />
      </div>

      <dl v-if="variables.length" class="flex flex-wrap items-start gap-3">
        <div v-for="variable in variables" :key="variable.name" class="panel max-w-full overflow-hidden">
          <dt class="code border-b-2 border-primary bg-lang px-3 py-0.5 font-bold">{{ variable.name }}</dt>
          <!-- The key restarts the animation on every change -->
          <dd :key="variable.changed ? index : 'same'" :class="['overflow-x-auto px-3 py-2', variable.changed && 'animate-changed']"><ValueBox :value="variable.value" /></dd>
        </div>
      </dl>
      <p v-else-if="step.line" class="text-secondary">{{ t('Hier gibt es noch keine Variablen.', 'There are no variables here yet.') }}</p>

      <ConsoleOutput :output="result.output.slice(0, step.out)" />
      <p class="text-sm text-secondary">{{ t('Ein Klick auf eine Zeilennummer springt zum nächsten Schritt in dieser Zeile.', 'Click a line number to jump to the next step in that line.') }}</p>
    </div>
  </section>
</template>
