<script setup lang="ts">
// Nach der Vorlage HoldButton von ui.tobeworks.de: Halten füllt den Knopf, erst voll löst er aus.
// Wer nicht halten kann, drückt kurz und bestätigt mit einem zweiten Druck.
import { onBeforeUnmount, ref } from 'vue';

const { label, againLabel, doneLabel } = defineProps<{ label: string; againLabel: string; doneLabel: string }>();
const emit = defineEmits<{ confirm: [] }>();

const DURATION = 900;
const state = ref<'idle' | 'again' | 'done'>('idle');
const holding = ref(false);
let filled = false;
let armed = 0;
let holdTimer = 0;
let calmTimer = 0;

const calmDown = (ms: number) => {
  clearTimeout(calmTimer);
  calmTimer = window.setTimeout(() => (state.value = 'idle'), ms);
};
function confirm() {
  holding.value = false;
  state.value = 'done';
  emit('confirm');
  calmDown(1800);
}
function press() {
  filled = false;
  if (state.value === 'done') return;
  holding.value = true;
  holdTimer = window.setTimeout(() => {
    filled = true;
    confirm();
  }, DURATION);
}
function release() {
  clearTimeout(holdTimer);
  holding.value = false;
}
function click() {
  if (filled || state.value === 'done') return;
  if (state.value === 'again') {
    // Ein Doppelklick zählt nicht als Bestätigung
    if (performance.now() - armed > 500) confirm();
    return;
  }
  armed = performance.now();
  state.value = 'again';
  calmDown(5000);
}
onBeforeUnmount(() => {
  clearTimeout(holdTimer);
  clearTimeout(calmTimer);
});
</script>

<template>
  <button
    type="button"
    :data-state="state"
    class="btn btn-plain relative touch-manipulation overflow-hidden select-none"
    @pointerdown="$event.button === 0 && press()"
    @pointerup="release"
    @pointerleave="release"
    @pointercancel="release"
    @blur="release"
    @contextmenu="holding && $event.preventDefault()"
    @click="click"
  >
    <span
      aria-hidden="true"
      :class="['absolute inset-0 origin-left bg-bug transition-transform', holding ? 'scale-x-100 duration-900 ease-linear' : 'scale-x-0 duration-200']"
    />
    <svg viewBox="0 0 24 24" aria-hidden="true" class="relative size-5 overflow-visible fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]">
      <path data-bin-paper d="M9.5 6h5v5h-5z" class="origin-center fill-current stroke-none opacity-0 [transform-box:fill-box]" />
      <path d="M10 11v6M14 11v6M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path data-bin-lid d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" class="origin-bottom-left [transform-box:fill-box]" />
    </svg>
    <span class="relative" aria-live="polite">{{ { idle: label, again: againLabel, done: doneLabel }[state] }}</span>
  </button>
</template>
