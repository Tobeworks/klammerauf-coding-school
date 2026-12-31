<script setup lang="ts">
import { Lightbulb } from '@lucide/vue';
import { t } from '../lib/i18n';
import { computed, ref } from 'vue';
import type { Exercise } from '../lib/exercises';
import { inline, markdown } from '../lib/markdown';
import { solutionHelp } from '../lib/progress';

const { exercise } = defineProps<{ exercise: Exercise }>();
const emit = defineEmits<{ solution: [] }>();
/** Number of hints shown, the solution counts as one more */
const tips = defineModel<number>({ required: true });

const TABS = { task: t('Aufgabe', 'Task'), sheet: t('Spickzettel', 'Cheat sheet') };
const tab = ref<keyof typeof TABS>('task');
const allTips = computed(() => tips.value >= exercise.tips.length);
const price = computed(() => {
  if (!tips.value) return t('Ohne Hilfe gibt es drei Sterne, mit Tipps zwei.', 'Three stars without help, two with hints.');
  if (tips.value < solutionHelp(exercise)) return t('Mit Tipps gibt es zwei Sterne, mit der Lösung einen.', 'Two stars with hints, one with the solution.');
  return t('Für mehr Sterne: „Halten: neu anfangen“ und selbst lösen.', 'For more stars: “Hold to start over” and solve it yourself.');
});

function showSolution() {
  tips.value = solutionHelp(exercise);
  emit('solution');
}

function switchTab(event: KeyboardEvent) {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  // With two tabs, both arrows lead to the other one
  tab.value = tab.value === 'task' ? 'sheet' : 'task';
  document.getElementById(`tab-${tab.value}`)?.focus();
}
</script>

<template>
  <section class="panel flex min-h-0 flex-col overflow-hidden">
    <div role="tablist" :aria-label="t('Aufgabe und Spickzettel', 'Task and cheat sheet')" class="grid grid-cols-2 border-b-[0.1875rem] border-primary" @keydown="switchTab">
      <button
        v-for="(label, name) in TABS"
        :id="`tab-${name}`"
        :key="name"
        type="button"
        role="tab"
        :aria-selected="tab === name"
        :tabindex="tab === name ? 0 : -1"
        aria-controls="tab-content"
        :class="['headline min-h-11 text-lg -outline-offset-4 not-first:border-l-[0.1875rem] not-first:border-primary', tab === name ? 'bg-surface' : 'bg-lang-light text-secondary hover:text-primary']"
        @click="tab = name"
      >
        {{ label }}
      </button>
    </div>

    <div id="tab-content" role="tabpanel" :aria-labelledby="`tab-${tab}`" tabindex="0" class="min-h-0 flex-1 overflow-auto p-5 -outline-offset-4">
      <template v-if="tab === 'task'">
        <div class="prose-comic" v-html="markdown(exercise.story)" />

        <ol v-if="tips" class="mt-5 space-y-2" aria-live="polite">
          <li v-for="tip in exercise.tips.slice(0, tips)" :key="tip" class="flex gap-2.5 rounded-lg bg-lang-light px-3 py-2">
            <Lightbulb class="mt-0.5 size-5 shrink-0 fill-accent" aria-hidden="true" />
            <span class="prose-comic min-w-0" v-html="inline(tip)" />
          </li>
        </ol>
        <button v-if="!allTips" type="button" class="btn btn-plain mt-5" @click="tips++">
          <Lightbulb class="size-5" aria-hidden="true" />
          {{ tips ? t('Noch ein Tipp', 'Another hint') : t('Tipp zeigen', 'Show a hint') }}
        </button>
        <button v-else type="button" class="btn btn-plain mt-5" @click="showSolution">{{ t('Lösung in den Editor', 'Put solution in editor') }}</button>
        <p class="mt-2 text-sm text-secondary">{{ price }}</p>
      </template>

      <template v-else>
        <div class="prose-comic" v-html="markdown(exercise.sheet)" />
        <h3 class="headline mt-6 mb-2 text-lg">{{ t('Im Handbuch', 'In the manual') }}</h3>
        <div class="prose-comic" v-html="markdown(exercise.manual)" />
      </template>
    </div>
  </section>
</template>
