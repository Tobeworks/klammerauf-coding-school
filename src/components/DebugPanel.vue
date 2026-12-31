<script setup lang="ts">
import { Pause, Play, SkipBack, SkipForward, StepBack, StepForward, X } from '@lucide/vue';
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
  if (!line) return call ? `Aufruf ${call}` : 'Programm zu Ende';
  return fn ? `Zeile ${line} in ${fn}` : `Zeile ${line}`;
});

/** Variablen, dazu ob sie sich seit dem letzten Schritt in derselben Funktion geändert haben */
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
  // Der Regler kennt die Pfeiltasten schon selbst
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
        <button type="button" class="btn btn-plain px-2.5" :disabled="index === 0" aria-label="Zum Anfang" title="Zum Anfang" @click="move(0)"><SkipBack class="size-5" /></button>
        <button type="button" class="btn btn-plain px-2.5" :disabled="index === 0" aria-label="Schritt zurück" title="Schritt zurück (Pfeil links)" @click="move(index - 1)"><StepBack class="size-5" /></button>
        <button type="button" class="btn btn-plain px-2.5" :aria-label="playing ? 'Anhalten' : 'Abspielen'" :title="playing ? 'Anhalten' : 'Abspielen'" @click="toggle">
          <component :is="playing ? Pause : Play" class="size-5" />
        </button>
        <button ref="forward" type="button" class="btn btn-accent px-2.5" :aria-disabled="atEnd" aria-label="Schritt vor" title="Schritt vor (Pfeil rechts)" @click="move(index + 1)"><StepForward class="size-5" /></button>
        <button type="button" class="btn btn-plain px-2.5" :disabled="atEnd" aria-label="Zum Ende" title="Zum Ende" @click="move(last)"><SkipForward class="size-5" /></button>
      </div>
      <label class="flex min-w-48 flex-1 items-center gap-3">
        <span class="font-semibold whitespace-nowrap tabular-nums">Schritt {{ index + 1 }} von {{ last + 1 }}</span>
        <input v-model.number="index" type="range" min="0" :max="last" class="h-8 min-w-0 flex-1 accent-cherry" @input="pause" />
      </label>
      <button type="button" class="btn btn-plain px-2.5" aria-label="Debugger schließen" title="Debugger schließen" @click="$emit('close')"><X class="size-5" /></button>
    </div>

    <div class="min-h-0 flex-1 space-y-4 overflow-auto p-4">
      <p class="headline text-xl break-words" aria-live="polite">{{ place }}</p>

      <ProblemBox v-if="result.error && atEnd" :problem="result.error" />
      <p v-if="result.stopped && atEnd" class="rounded-lg border-2 border-error bg-error-light px-3 py-2 font-semibold">
        Nach {{ last + 1 }} Schritten angehalten. Dreht sich hier eine Schleife ohne Ende?
      </p>

      <div v-if="step.ret" class="flex flex-wrap items-center gap-3">
        <span class="headline rounded-lg bg-primary px-3 py-1.5 text-primary-fg">{{ step.line ? 'gibt zurück' : 'Ergebnis' }}</span>
        <ValueBox :value="step.ret" />
      </div>

      <dl v-if="variables.length" class="flex flex-wrap items-start gap-3">
        <div v-for="variable in variables" :key="variable.name" class="panel max-w-full overflow-hidden">
          <dt class="code border-b-2 border-primary bg-lang px-3 py-0.5 font-bold">{{ variable.name }}</dt>
          <!-- Der Schlüssel startet die Animation bei jeder Änderung neu -->
          <dd :key="variable.changed ? index : 'gleich'" :class="['overflow-x-auto px-3 py-2', variable.changed && 'animate-changed']"><ValueBox :value="variable.value" /></dd>
        </div>
      </dl>
      <p v-else-if="step.line" class="text-secondary">Hier gibt es noch keine Variablen.</p>

      <ConsoleOutput :output="result.output.slice(0, step.out)" />
      <p class="text-sm text-secondary">Ein Klick auf eine Zeilennummer springt zum nächsten Schritt in dieser Zeile.</p>
    </div>
  </section>
</template>
