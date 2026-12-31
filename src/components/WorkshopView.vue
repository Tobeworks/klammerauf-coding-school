<script setup lang="ts">
import { ArrowLeft, BugPlay, Play, Timer } from '@lucide/vue';
import { t } from '../lib/i18n';
import { computed, onBeforeUnmount, ref, shallowRef, watch } from 'vue';
import BugFigure from '../art/Bug.vue';
import type { Mood } from '../art/mood';
import { run, warmUp } from '../engine/run';
import type { Lang, Result } from '../engine/types';
import type { Exercise } from '../lib/exercises';
import { languages, levelName } from '../lib/languages';
import { markSolved, practisedToday, progress } from '../lib/progress';
import { exerciseLink, snackLink } from '../lib/route';
import { endSession, nextExercise, session } from '../lib/session';
import { compareOutput, eatSnack, nextSnack, type Snack } from '../lib/snacks';
import CodeEditor from './CodeEditor.vue';
import DebugPanel from './DebugPanel.vue';
import HeroFigure from './HeroFigure.vue';
import HoldButton from './HoldButton.vue';
import ResultPanel from './ResultPanel.vue';
import SnackPanel from './SnackPanel.vue';
import StreakBadge from './StreakBadge.vue';
import TaskPanel from './TaskPanel.vue';

const { lang, exercise, snack } = defineProps<{ lang: Lang; exercise?: Exercise; snack?: Snack }>();

const language = languages[lang];
const id = exercise?.id ?? snack?.id ?? `spielwiese/${lang}`;
/** The snack has been read, now it is time to write */
const writing = ref(false);
/** The code differs between the languages of the interface, so each has its own drafts */
const draftId = computed(() => t('', 'en/') + (writing.value ? `${id}/du` : id));
const start = computed(() => (writing.value ? snack!.challenge.start : (exercise?.start ?? snack?.code ?? language.playground)));
const code = ref(progress.drafts[draftId.value] ?? start.value);

/** On phones only one area is visible at a time */
const tab = ref<'task' | 'code' | 'result'>(exercise || snack ? 'task' : 'code');
const tabs = [
  { id: 'task', label: exercise ? t('Aufgabe', 'Task') : snack ? 'Snack' : 'Info' },
  { id: 'code', label: 'Code' },
  { id: 'result', label: t('Ergebnis', 'Result') },
] as const;

const result = shallowRef<Result>();
const failure = ref('');
const busy = ref(false);
const ready = ref(false);
/** Set while the debugger is running, with the call it shows */
const debugging = ref<{ call?: string }>();
const step = ref(0);
/** Stars for the last successful run */
const stars = ref(0);
let runId = 0;

const answered = ref(false);
watch(answered, () => snack && eatSnack(snack.id));

warmUp(lang).then(
  () => (ready.value = true),
  (e: Error) => (failure.value = e.message),
);

watch(code, (value) => {
  if (value === start.value) delete progress.drafts[draftId.value];
  else progress.drafts[draftId.value] = value;
  clear();
  // Typed next to the debugger: the editor must not disappear
  if (tab.value === 'result') tab.value = 'code';
});

/** Old steps and lines no longer match the new code */
function clear() {
  runId++;
  busy.value = false;
  result.value = undefined;
  debugging.value = undefined;
}

const lines = computed(() => (writing.value && result.value ? compareOutput(result.value.output, snack!.challenge.output) : undefined));

const solved = computed(() => {
  const r = result.value;
  return !debugging.value && !!r && !r.error && !r.types?.length && (lines.value ?? (exercise && r.checks))?.every(({ ok }) => ok) === true;
});

async function execute(call?: { trace: true; call?: string }) {
  const current = ++runId;
  busy.value = true;
  tab.value = 'result';
  failure.value = '';
  practisedToday();
  try {
    const answer = await run(lang, { code: code.value, tests: exercise?.tests ?? [], types: exercise?.types, ...call });
    if (current !== runId) return;
    step.value = 0;
    debugging.value = call && answer.steps.length ? { call: call.call } : undefined;
    result.value = answer;
    // While debugging, the first step gives nothing away yet
    if (snack && !debugging.value) answered.value = true;
    if (exercise && solved.value) stars.value = markSolved(exercise);
  } catch (e) {
    if (current === runId) failure.value = (e as Error).message;
  } finally {
    if (current === runId) busy.value = false;
  }
}

function debug(call?: string) {
  // Without a request, the first test that still fails
  const failing = result.value?.checks.find((check) => !check.ok)?.call;
  return execute({ trace: true, call: call ?? debugging.value?.call ?? failing ?? exercise?.tests[0].call });
}

/** New attempt: back to the start code, hints closed again */
function restart() {
  delete progress.help[id];
  code.value = start.value;
  tab.value = 'code';
}

function write() {
  writing.value = true;
  tab.value = 'task';
  code.value = progress.drafts[draftId.value] ?? start.value;
  clear();
}

function showSolution(solution: string) {
  code.value = solution;
  tab.value = 'code';
}

/** Line number clicked: next step in that line, wrapping around at the end */
function jump(line: number) {
  if (!debugging.value || !result.value) return;
  const { steps } = result.value;
  const after = steps.findIndex((s, i) => i > step.value && s.line === line);
  const target = after >= 0 ? after : steps.findIndex((s) => s.line === line);
  if (target >= 0) step.value = target;
}

const activeLine = computed(() => (debugging.value ? result.value?.steps[step.value]?.line : undefined));
const errorLines = computed(() => {
  if (debugging.value || !result.value) return [];
  return [result.value.error, ...(result.value.types ?? [])].flatMap((problem) => problem?.line ?? []);
});

const next = computed(() => exercise && nextExercise(exercise));
const nextLabel = computed(() => (next.value ? t('Nächste Aufgabe', 'Next exercise') : session.value ? t('Runde geschafft', 'Round complete') : t('Zurück zu den Türmen', 'Back to the towers')));

const hero = computed((): { mood: Mood; text: string } => {
  if (failure.value) return { mood: 'oh', text: t('Ich komme nicht hoch. Lad die Seite bitte neu.', 'I can’t get up. Please reload the page.') };
  if (busy.value) return { mood: 'think', text: ready.value ? t('Moment, ich rechne …', 'Hang on, I’m calculating …') : t(`Moment, ich wecke ${language.name} auf …`, `Hang on, I’m waking up ${language.name} …`) };
  if (debugging.value) return { mood: 'think', text: t('Spul vor und zurück. Gelb blinkt, was sich gerade geändert hat.', 'Step forwards and backwards. Whatever just changed flashes yellow.') };
  if (solved.value) return { mood: 'happy', text: t('Das war sauber. Der Käfer sucht schon seine Koffer.', 'That was neat. The beetle is already packing its bags.') };
  if (result.value?.error) return { mood: 'oh', text: t('Ups, da ist etwas gestolpert. Die Meldung zeigt dir, wo.', 'Oops, something tripped. The message shows you where.') };
  if (result.value?.types?.length && result.value.checks.every((check) => check.ok)) return { mood: 'think', text: t('Es läuft! Nur die Typen passen noch nicht.', 'It runs! Only the types don’t fit yet.') };
  if (result.value && (exercise || writing.value)) {
    if (code.value === start.value) return { mood: 'calm', text: t('Das war noch der Startcode. Schreib deine Lösung in den Editor und drück dann nochmal „Los!“.', 'That was still the start code. Write your solution in the editor, then press “Go!” again.') };
    if (lines.value) return { mood: 'think', text: t('Noch nicht ganz. Die roten Zeilen zeigen dir, was abweicht.', 'Not quite yet. The red lines show you what differs.') };
    const good = result.value.checks.filter((check) => check.ok).length;
    return { mood: 'think', text: good ? t(`${good} von ${result.value.checks.length} stimmen schon. Schau dir den Rest im Debugger an.`, `${good} of ${result.value.checks.length} are right already. Check the rest in the debugger.`) : t('Noch nicht ganz. Lass uns zusammen in den Debugger schauen.', 'Not quite yet. Let’s look at it together in the debugger.') };
  }
  if (writing.value) return { mood: 'calm', text: t('Jetzt du! Ändere den Code, bis die Ausgabe stimmt.', 'Your turn! Change the code until the output is right.') };
  if (snack) return answered.value ? { mood: 'happy', text: t('Und, richtig geraten?', 'So, did you guess right?') } : { mood: 'calm', text: t('Was kommt wohl heraus? Rate erst, dann drück „Los!“.', 'What will come out? Guess first, then press “Go!”.') };
  if (result.value) return { mood: 'happy', text: t('Läuft! Probier ruhig noch mehr aus.', 'It runs! Go ahead and try some more.') };
  if (!exercise) return { mood: 'happy', text: t('Hier gibt es keine Aufgabe und kein Falsch. Tob dich aus!', 'There is no task here and no wrong. Go wild!') };
  return { mood: 'calm', text: exercise.bug ? t('Hier drin sitzt ein Käfer. Findest du ihn? Verbessere den Code direkt im Editor.', 'There is a beetle in here. Can you find it? Fix the code right in the editor.') : t('Lies dir die Aufgabe durch und schreib deine Lösung in den Editor.', 'Read the task and write your solution in the editor.') };
});
const bugIsHappy = computed(() => !!result.value && !solved.value && !debugging.value && !!exercise);

const shortcuts = (event: KeyboardEvent) => {
  if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && !event.defaultPrevented) void execute();
};
addEventListener('keydown', shortcuts);
onBeforeUnmount(() => {
  removeEventListener('keydown', shortcuts);
  runId++;
});
</script>

<template>
  <div :data-lang="lang" class="flex flex-col gap-3 bg-lang p-3 max-lg:fixed max-lg:inset-x-0 max-lg:top-(--sicht-oben,0) max-lg:h-(--sicht,100dvh) max-lg:gap-2 max-lg:p-2 lg:h-dvh">
    <header class="flex items-center gap-x-3 lg:flex-wrap lg:gap-x-5 lg:gap-y-2">
      <a href="#/" class="btn btn-plain max-sm:px-2.5"><ArrowLeft class="size-5" aria-hidden="true" /> <span class="max-sm:sr-only">{{ t('Türme', 'Towers') }}</span></a>
      <h1 tabindex="-1" class="headline min-w-0 flex-1 text-xl outline-none max-lg:line-clamp-2 sm:text-3xl">{{ exercise?.title ?? snack?.title ?? `${t('Spielwiese', 'Playground')} ${language.name}` }}</h1>
      <p v-if="exercise" class="font-semibold max-lg:hidden">{{ language.name }}, Level {{ exercise.level }}: {{ levelName(exercise.level) }}</p>
      <div v-if="session" class="flex items-center gap-2">
        <p class="ink flex min-h-11 items-center gap-2 rounded-xl bg-surface px-3 font-bold tabular-nums">
          <Timer class="size-5" aria-hidden="true" />{{ session.over ? t('Geschafft!', 'Done!') : session.clock }}
        </p>
        <button type="button" class="btn btn-plain max-lg:hidden" @click="endSession">{{ t('Runde beenden', 'End round') }}</button>
      </div>
      <StreakBadge class="max-lg:hidden" />
    </header>

    <nav :aria-label="t('Bereiche', 'Areas')" class="ink grid grid-cols-3 overflow-hidden rounded-xl bg-surface lg:hidden">
      <button
        v-for="item in tabs"
        :key="item.id"
        type="button"
        :aria-current="tab === item.id"
        :class="['headline min-h-11 -outline-offset-4 not-first:border-l-[0.1875rem] not-first:border-primary', tab === item.id ? 'bg-primary text-primary-fg' : 'active:bg-lang-light']"
        @click="tab = item.id"
      >
        {{ item.label }}
      </button>
    </nav>

    <main class="flex min-h-0 flex-1 flex-col gap-3 max-lg:gap-2 lg:grid lg:grid-cols-[minmax(19rem,25rem)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)]">
      <!-- With a snack on a phone, the answer sits right below the result -->
      <div :class="['flex min-h-0 flex-col gap-3', tab === 'task' ? 'max-lg:flex-1' : snack && !writing && tab === 'result' && !debugging ? 'max-lg:order-last max-lg:max-h-3/5' : 'max-lg:hidden']">
        <TaskPanel v-if="exercise" :model-value="progress.help[id] ?? 0" :exercise="exercise" class="lg:flex-1" @update:model-value="progress.help[id] = $event" @solution="showSolution(exercise.solution)" />
        <SnackPanel v-if="snack" v-model="answered" :snack="snack" :writing="writing" :next-link="snackLink(nextSnack(lang, snack.id).id)" @write="write" @solution="showSolution(snack.challenge.solution)" />
        <div :class="['flex shrink-0 items-end gap-4 pr-1', !exercise && 'lg:mt-auto', tab !== 'task' && 'max-lg:hidden']">
          <HeroFigure :figure="language.hero" :mood="hero.mood" class="w-20 shrink-0 lg:w-28" />
          <p class="bubble mb-6 min-w-0 flex-1 font-semibold" aria-live="polite">{{ hero.text }}</p>
        </div>
        <HoldButton v-if="tab === 'task'" class="shrink-0 self-start lg:hidden" :label="t('Halten: neu anfangen', 'Hold to start over')" :again-label="t('Wirklich? Nochmal drücken', 'Really? Press again')" :done-label="t('Alles auf Anfang', 'Back to the start')" @confirm="restart" />
      </div>

      <div :class="['flex min-h-0 flex-col gap-3 max-lg:flex-1 max-lg:gap-2 lg:grid lg:grid-rows-[minmax(0,1.15fr)_minmax(0,1fr)]', tab === 'task' && 'max-lg:hidden']">
        <section aria-label="Code" :class="['panel flex min-h-0 min-w-0 flex-col overflow-hidden', tab === 'code' ? 'max-lg:flex-1' : tab === 'result' && debugging ? 'max-lg:h-2/5' : 'max-lg:hidden']">
          <div class="hidden flex-wrap items-center gap-2 border-b-[0.1875rem] border-primary bg-lang-light p-2.5 lg:flex">
            <button type="button" class="btn btn-accent px-5" :disabled="busy" :title="t('Strg + Enter oder ⌘ + Enter', 'Ctrl + Enter or ⌘ + Enter')" @click="execute()"><Play class="size-5 fill-primary" aria-hidden="true" /> {{ t('Los!', 'Go!') }}</button>
            <button type="button" class="btn btn-plain" :disabled="busy" @click="debug()"><BugPlay class="size-5" aria-hidden="true" /> {{ t('Debuggen', 'Debug') }}</button>
            <span class="code ml-2 font-semibold">{{ language.file }}</span>
            <HoldButton class="ml-auto" :label="t('Halten: neu anfangen', 'Hold to start over')" :again-label="t('Wirklich? Nochmal drücken', 'Really? Press again')" :done-label="t('Alles auf Anfang', 'Back to the start')" @confirm="restart" />
          </div>
          <CodeEditor v-model="code" :lang="lang" :label="`Code in ${language.name}`" :active-line="activeLine" :error-lines="errorLines" class="flex-1" @run="execute()" @line="jump" />
        </section>

        <div :class="['panel relative flex min-h-0 min-w-0 flex-col overflow-hidden max-lg:flex-1', tab !== 'result' && 'max-lg:hidden']">
          <p v-if="failure" role="alert" class="p-4 font-semibold text-error">{{ failure }}</p>
          <DebugPanel v-else-if="result && debugging" v-model="step" :result="result" :call="debugging.call" class="flex-1" @close="execute()" />
          <p v-if="result && !debugging && !solved && (exercise || writing)" class="px-4 pt-3 font-semibold lg:hidden" role="status">{{ hero.text }}</p>
          <ResultPanel
            v-if="result && !debugging && !failure"
            :result="result"
            :solved="solved"
            :lines="lines"
            :stars="stars"
            :exercise="exercise"
            :next-link="snack ? snackLink(nextSnack(lang, snack.id).id) : next ? exerciseLink(next.id) : '#/'"
            :next-label="snack ? t('Noch ein Snack', 'Another snack') : nextLabel"
            :class="['flex-1', bugIsHappy && 'lg:pb-24']"
            @debug="debug"
          />
          <ol v-else-if="exercise && !busy && !failure && !result" class="m-auto max-w-md list-decimal space-y-2 p-6 pl-12 text-lg marker:font-bold">
            <li>{{ exercise.bug ? t('Finde den Fehler und verbessere den Code im Editor.', 'Find the bug and fix the code in the editor.') : t('Schreib deine Lösung in den Editor.', 'Write your solution in the editor.') }}</li>
            <li>{{ t(`Drück „Los!“. Dann prüfen ${exercise.tests.length} Tests deinen Code.`, `Press “Go!”. Then ${exercise.tests.length} tests check your code.`) }}</li>
            <li>{{ t('Sind alle grün, bekommst du deine Sterne. Bei Rot hilft „Debuggen“.', 'If they are all green, you get your stars. If something is red, “Debug” helps.') }}</li>
          </ol>
          <p v-else-if="!failure && !result" class="m-auto max-w-md p-6 text-center text-lg">
            <template v-if="busy">{{ t('Läuft …', 'Running …') }}</template>
            <template v-else>{{ t('Drück „Los!“, dann steht hier, was dein Code macht. Mit „Debuggen“ schaust du ihm Zeile für Zeile dabei zu.', 'Press “Go!” to see what your code does. With “Debug” you watch it line by line.') }}</template>
          </p>
          <HeroFigure v-if="bugIsHappy" :figure="BugFigure" mood="happy" class="pointer-events-none absolute right-5 -bottom-6 w-24 max-lg:hidden" />
        </div>
      </div>
    </main>

    <div class="flex gap-2 lg:hidden">
      <button type="button" class="btn btn-plain" :disabled="busy" @click="debug()"><BugPlay class="size-5" aria-hidden="true" /> {{ t('Debuggen', 'Debug') }}</button>
      <button type="button" class="btn btn-accent flex-1 text-lg" :disabled="busy" @click="execute()"><Play class="size-5 fill-primary" aria-hidden="true" /> {{ t('Los!', 'Go!') }}</button>
    </div>
  </div>
</template>
