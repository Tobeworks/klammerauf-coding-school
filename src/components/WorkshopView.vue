<script setup lang="ts">
import { ArrowLeft, BugPlay, Play, Timer } from '@lucide/vue';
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
/** Der Snack ist gelesen, jetzt wird selbst geschrieben */
const writing = ref(false);
const draftId = computed(() => (writing.value ? `${id}/du` : id));
const start = computed(() => (writing.value ? snack!.challenge.start : (exercise?.start ?? snack?.code ?? language.playground)));
const code = ref(progress.drafts[id] ?? start.value);

/** Auf dem Handy ist immer nur ein Bereich zu sehen */
const tab = ref<'task' | 'code' | 'result'>(exercise || snack ? 'task' : 'code');
const tabs = [
  { id: 'task', label: exercise ? 'Aufgabe' : snack ? 'Snack' : 'Info' },
  { id: 'code', label: 'Code' },
  { id: 'result', label: 'Ergebnis' },
] as const;

const result = shallowRef<Result>();
const failure = ref('');
const busy = ref(false);
const ready = ref(false);
/** Läuft gerade der Debugger, dann mit diesem Aufruf */
const debugging = ref<{ call?: string }>();
const step = ref(0);
/** Sterne für den letzten gelungenen Lauf */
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
  // Neben dem Debugger getippt: Der Editor darf dabei nicht verschwinden
  if (tab.value === 'result') tab.value = 'code';
});

/** Alte Schritte und Zeilen passen nicht mehr zum neuen Code */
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
    // Beim Debuggen verrät der erste Schritt noch nichts
    if (snack && !debugging.value) answered.value = true;
    if (exercise && solved.value) stars.value = markSolved(exercise);
  } catch (e) {
    if (current === runId) failure.value = (e as Error).message;
  } finally {
    if (current === runId) busy.value = false;
  }
}

function debug(call?: string) {
  // Ohne Wunsch den ersten Test, der noch scheitert
  const failing = result.value?.checks.find((check) => !check.ok)?.call;
  return execute({ trace: true, call: call ?? debugging.value?.call ?? failing ?? exercise?.tests[0].call });
}

/** Neuer Versuch: Startcode zurück und die Tipps wieder zu */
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

/** Zeilennummer angeklickt: nächster Schritt in dieser Zeile, am Ende wieder von vorn */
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
const nextLabel = computed(() => (next.value ? 'Nächste Aufgabe' : session.value ? 'Runde geschafft' : 'Zurück zu den Türmen'));

const hero = computed((): { mood: Mood; text: string } => {
  if (failure.value) return { mood: 'oh', text: 'Ich komme nicht hoch. Lad die Seite bitte neu.' };
  if (busy.value) return { mood: 'think', text: ready.value ? 'Moment, ich rechne …' : `Moment, ich wecke ${language.name} auf …` };
  if (debugging.value) return { mood: 'think', text: 'Spul vor und zurück. Gelb blinkt, was sich gerade geändert hat.' };
  if (solved.value) return { mood: 'happy', text: 'Das war sauber. Der Käfer sucht schon seine Koffer.' };
  if (result.value?.error) return { mood: 'oh', text: 'Ups, da ist etwas gestolpert. Die Meldung zeigt dir, wo.' };
  if (result.value?.types?.length && result.value.checks.every((check) => check.ok)) return { mood: 'think', text: 'Es läuft! Nur die Typen passen noch nicht.' };
  if (result.value && (exercise || writing.value)) {
    if (code.value === start.value) return { mood: 'calm', text: 'Das war noch der Startcode. Schreib deine Lösung in den Editor und drück dann nochmal „Los!“.' };
    if (lines.value) return { mood: 'think', text: 'Noch nicht ganz. Die roten Zeilen zeigen dir, was abweicht.' };
    const good = result.value.checks.filter((check) => check.ok).length;
    return { mood: 'think', text: good ? `${good} von ${result.value.checks.length} stimmen schon. Schau dir den Rest im Debugger an.` : 'Noch nicht ganz. Lass uns zusammen in den Debugger schauen.' };
  }
  if (writing.value) return { mood: 'calm', text: 'Jetzt du! Ändere den Code, bis die Ausgabe stimmt.' };
  if (snack) return answered.value ? { mood: 'happy', text: 'Und, richtig geraten?' } : { mood: 'calm', text: 'Was kommt wohl heraus? Rate erst, dann drück „Los!“.' };
  if (result.value) return { mood: 'happy', text: 'Läuft! Probier ruhig noch mehr aus.' };
  if (!exercise) return { mood: 'happy', text: 'Hier gibt es keine Aufgabe und kein Falsch. Tob dich aus!' };
  return { mood: 'calm', text: exercise.bug ? 'Hier drin sitzt ein Käfer. Findest du ihn? Verbessere den Code direkt im Editor.' : 'Lies dir die Aufgabe durch und schreib deine Lösung in den Editor.' };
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
      <a href="#/" class="btn btn-plain max-sm:px-2.5"><ArrowLeft class="size-5" aria-hidden="true" /> <span class="max-sm:sr-only">Türme</span></a>
      <h1 tabindex="-1" class="headline min-w-0 flex-1 text-xl outline-none max-lg:line-clamp-2 sm:text-3xl">{{ exercise?.title ?? snack?.title ?? `Spielwiese ${language.name}` }}</h1>
      <p v-if="exercise" class="font-semibold max-lg:hidden">{{ language.name }}, Level {{ exercise.level }}: {{ levelName(exercise.level) }}</p>
      <div v-if="session" class="flex items-center gap-2">
        <p class="ink flex min-h-11 items-center gap-2 rounded-xl bg-surface px-3 font-bold tabular-nums">
          <Timer class="size-5" aria-hidden="true" />{{ session.over ? 'Geschafft!' : session.clock }}
        </p>
        <button type="button" class="btn btn-plain max-lg:hidden" @click="endSession">Runde beenden</button>
      </div>
      <StreakBadge class="max-lg:hidden" />
    </header>

    <nav aria-label="Bereiche" class="ink grid grid-cols-3 overflow-hidden rounded-xl bg-surface lg:hidden">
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
      <!-- Beim Snack steht die Auflösung auf dem Handy gleich unter dem Ergebnis -->
      <div :class="['flex min-h-0 flex-col gap-3', tab === 'task' ? 'max-lg:flex-1' : snack && !writing && tab === 'result' && !debugging ? 'max-lg:order-last max-lg:max-h-3/5' : 'max-lg:hidden']">
        <TaskPanel v-if="exercise" :model-value="progress.help[id] ?? 0" :exercise="exercise" class="lg:flex-1" @update:model-value="progress.help[id] = $event" @solution="showSolution(exercise.solution)" />
        <SnackPanel v-if="snack" v-model="answered" :snack="snack" :writing="writing" :next-link="snackLink(nextSnack(lang, snack.id).id)" @write="write" @solution="showSolution(snack.challenge.solution)" />
        <div :class="['flex shrink-0 items-end gap-4 pr-1', !exercise && 'lg:mt-auto', tab !== 'task' && 'max-lg:hidden']">
          <HeroFigure :figure="language.hero" :mood="hero.mood" class="w-20 shrink-0 lg:w-28" />
          <p class="bubble mb-6 min-w-0 flex-1 font-semibold" aria-live="polite">{{ hero.text }}</p>
        </div>
        <HoldButton v-if="tab === 'task'" class="shrink-0 self-start lg:hidden" label="Halten: neu anfangen" again-label="Wirklich? Nochmal drücken" done-label="Alles auf Anfang" @confirm="restart" />
      </div>

      <div :class="['flex min-h-0 flex-col gap-3 max-lg:flex-1 max-lg:gap-2 lg:grid lg:grid-rows-[minmax(0,1.15fr)_minmax(0,1fr)]', tab === 'task' && 'max-lg:hidden']">
        <section aria-label="Code" :class="['panel flex min-h-0 min-w-0 flex-col overflow-hidden', tab === 'code' ? 'max-lg:flex-1' : tab === 'result' && debugging ? 'max-lg:h-2/5' : 'max-lg:hidden']">
          <div class="hidden flex-wrap items-center gap-2 border-b-[0.1875rem] border-primary bg-lang-light p-2.5 lg:flex">
            <button type="button" class="btn btn-accent px-5" :disabled="busy" title="Strg + Enter oder ⌘ + Enter" @click="execute()"><Play class="size-5 fill-primary" aria-hidden="true" /> Los!</button>
            <button type="button" class="btn btn-plain" :disabled="busy" @click="debug()"><BugPlay class="size-5" aria-hidden="true" /> Debuggen</button>
            <span class="code ml-2 font-semibold">{{ language.file }}</span>
            <HoldButton class="ml-auto" label="Halten: neu anfangen" again-label="Wirklich? Nochmal drücken" done-label="Alles auf Anfang" @confirm="restart" />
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
            :next-label="snack ? 'Noch ein Snack' : nextLabel"
            :class="['flex-1', bugIsHappy && 'lg:pb-24']"
            @debug="debug"
          />
          <ol v-else-if="exercise && !busy && !failure && !result" class="m-auto max-w-md list-decimal space-y-2 p-6 pl-12 text-lg marker:font-bold">
            <li>{{ exercise.bug ? 'Finde den Fehler und verbessere den Code im Editor.' : 'Schreib deine Lösung in den Editor.' }}</li>
            <li>Drück „Los!“. Dann prüfen {{ exercise.tests.length }} Tests deinen Code.</li>
            <li>Sind alle grün, bekommst du deine Sterne. Bei Rot hilft „Debuggen“.</li>
          </ol>
          <p v-else-if="!failure && !result" class="m-auto max-w-md p-6 text-center text-lg">
            <template v-if="busy">Läuft …</template>
            <template v-else>Drück „Los!“, dann steht hier, was dein Code macht. Mit „Debuggen“ schaust du ihm Zeile für Zeile dabei zu.</template>
          </p>
          <HeroFigure v-if="bugIsHappy" :figure="BugFigure" mood="happy" class="pointer-events-none absolute right-5 -bottom-6 w-24 max-lg:hidden" />
        </div>
      </div>
    </main>

    <div class="flex gap-2 lg:hidden">
      <button type="button" class="btn btn-plain" :disabled="busy" @click="debug()"><BugPlay class="size-5" aria-hidden="true" /> Debuggen</button>
      <button type="button" class="btn btn-accent flex-1 text-lg" :disabled="busy" @click="execute()"><Play class="size-5 fill-primary" aria-hidden="true" /> Los!</button>
    </div>
  </div>
</template>
