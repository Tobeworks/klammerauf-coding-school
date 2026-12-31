<script setup lang="ts">
import { cursorCharLeft, cursorCharRight, indentMore, indentWithTab, undo } from '@codemirror/commands';
import { javascript } from '@codemirror/lang-javascript';
import { php } from '@codemirror/lang-php';
import { python } from '@codemirror/lang-python';
import { sql, SQLite } from '@codemirror/lang-sql';
import { HighlightStyle, indentUnit, StreamLanguage, syntaxHighlighting } from '@codemirror/language';
import { lua } from '@codemirror/legacy-modes/mode/lua';
import { Prec, StateEffect, StateField, type Extension } from '@codemirror/state';
import { Decoration, keymap, lineNumbers, type DecorationSet } from '@codemirror/view';
import { tags } from '@lezer/highlight';
import { basicSetup, EditorView } from 'codemirror';
import { ArrowLeft, ArrowRight, IndentIncrease, Undo2 } from '@lucide/vue';
import { onBeforeUnmount, onMounted, ref, useTemplateRef, watch } from 'vue';
import type { Lang } from '../engine/types';

const { lang, label, activeLine, errorLines } = defineProps<{
  lang: Lang;
  label: string;
  /** Hier steht der Debugger gerade */
  activeLine?: number;
  errorLines: number[];
}>();
const code = defineModel<string>({ required: true });
const emit = defineEmits<{ run: []; line: [number] }>();

const box = useTemplateRef('box');
let view: EditorView | undefined;

const LANGUAGES: Record<Lang, () => Extension> = {
  javascript: () => javascript(),
  typescript: () => javascript({ typescript: true }),
  python: () => [python(), indentUnit.of('    ')],
  php: () => [php(), indentUnit.of('    ')],
  sql: () => sql({ dialect: SQLite, upperCaseKeywords: true }),
  lua: () => StreamLanguage.define(lua),
};

/** Was auf der Handytastatur tief vergraben ist, das Häufigste zuerst */
const SYMBOLS: Record<Lang, string> = {
  javascript: '(){}[]=>;\'"`.,!&|<+-*/%:?$_',
  typescript: '(){}[]:;=>\'"`.,!&|<+-*/%?$_',
  python: '()[]:=\'"{}.,_<>!+-*/%#',
  php: '$;()=>[]{}\'"-.,!&|<+*/%:?_',
  sql: "(),*'=<>;._-+/|",
  lua: '()={}[]\'",.:#~<>+-*/%_',
};
const TOOLS = [
  { label: 'Einrücken', icon: IndentIncrease, run: indentMore },
  { label: 'Rückgängig', icon: Undo2, run: undo },
  { label: 'Cursor nach links', icon: ArrowLeft, run: cursorCharLeft },
  { label: 'Cursor nach rechts', icon: ArrowRight, run: cursorCharRight },
];
const focused = ref(false);

/** Wie getippt: Klammern und Anführungszeichen schließen sich auch hier von selbst */
function type(text: string) {
  if (!view) return;
  const editor = view;
  const { from, to } = editor.state.selection.main;
  const insert = () => editor.state.update(editor.state.replaceSelection(text), { userEvent: 'input.type', scrollIntoView: true });
  if (!editor.state.facet(EditorView.inputHandler).some((handler) => handler(editor, from, to, text, insert))) editor.dispatch(insert());
}

const theme = EditorView.theme({
  '&': { height: '100%', backgroundColor: 'var(--color-surface)', color: 'var(--color-primary)', fontSize: '1rem' },
  '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'var(--font-code)', fontVariationSettings: "'MONO' 1, 'CASL' 1", lineHeight: '1.65' },
  '.cm-content': { paddingBlock: '0.75rem', caretColor: 'var(--color-cherry)' },
  '.cm-cursor': { borderLeft: '0.1875rem solid var(--color-cherry)' },
  '.cm-gutters': { backgroundColor: 'var(--lang-light)', color: 'var(--color-secondary)', border: 'none', borderRight: '0.125rem solid var(--color-primary)' },
  '.cm-lineNumbers .cm-gutterElement': { minWidth: '2.75rem', paddingInline: '0.5rem', cursor: 'pointer' },
  '.cm-activeLine': { backgroundColor: 'transparent' },
  '.cm-activeLineGutter': { backgroundColor: 'transparent', color: 'var(--color-primary)', fontWeight: '800' },
  '.cm-line.cm-step': { backgroundColor: 'var(--color-accent)' },
  '.cm-line.cm-problem': { backgroundColor: 'var(--color-error-light)' },
  '&.cm-focused .cm-matchingBracket': { backgroundColor: 'var(--lang-light)', outline: '0.125rem solid var(--color-primary)' },
  '.cm-tooltip': { border: '0.125rem solid var(--color-primary)', borderRadius: '0.5rem', backgroundColor: 'var(--color-surface)', overflow: 'hidden' },
  '.cm-tooltip-autocomplete ul li[aria-selected]': { backgroundColor: 'var(--color-accent)', color: 'var(--color-primary)' },
});

const colors = HighlightStyle.define([
  { tag: [tags.keyword, tags.modifier, tags.operatorKeyword], color: 'var(--color-code-keyword)', fontWeight: '700' },
  { tag: [tags.string, tags.special(tags.string)], color: 'var(--color-code-text)' },
  { tag: [tags.number, tags.bool, tags.null, tags.atom], color: 'var(--color-code-number)' },
  { tag: [tags.function(tags.variableName), tags.function(tags.propertyName), tags.function(tags.definition(tags.variableName))], color: 'var(--color-code-function)', fontWeight: '600' },
  { tag: [tags.typeName, tags.className], color: 'var(--color-code-type)' },
  { tag: tags.comment, color: 'var(--color-code-comment)', fontStyle: 'italic' },
]);

const setMarks = StateEffect.define<{ active?: number; errors: number[] }>();
const marks = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(value, transaction) {
    let result = value.map(transaction.changes);
    for (const effect of transaction.effects) {
      if (!effect.is(setMarks)) continue;
      const { doc } = transaction.state;
      const mark = (line: number, name: string) => (line > 0 && line <= doc.lines ? [Decoration.line({ class: name }).range(doc.line(line).from)] : []);
      result = Decoration.set([...effect.value.errors.flatMap((line) => mark(line, 'cm-problem')), ...mark(effect.value.active ?? 0, 'cm-step')], true);
    }
    return result;
  },
  provide: (field) => EditorView.decorations.from(field),
});

function showMarks() {
  if (!view) return;
  const effects: StateEffect<unknown>[] = [setMarks.of({ active: activeLine, errors: errorLines })];
  if (activeLine && activeLine <= view.state.doc.lines) effects.push(EditorView.scrollIntoView(view.state.doc.line(activeLine).from, { y: 'nearest', yMargin: 60 }));
  view.dispatch({ effects });
}

onMounted(() => {
  view = new EditorView({
    parent: box.value!,
    doc: code.value,
    extensions: [
      Prec.highest(keymap.of([{ key: 'Mod-Enter', run: () => (emit('run'), true) }])),
      lineNumbers({
        domEventHandlers: {
          click(editor, block) {
            emit('line', editor.state.doc.lineAt(block.from).number);
            return true;
          },
        },
      }),
      basicSetup,
      keymap.of([indentWithTab]),
      // Seitlich scrollen ist auf dem Handy mühsam, dort brechen lange Zeilen um
      matchMedia('(width < 64rem)').matches ? EditorView.lineWrapping : [],
      LANGUAGES[lang](),
      theme,
      syntaxHighlighting(colors),
      marks,
      EditorView.contentAttributes.of({ 'aria-label': label }),
      EditorView.updateListener.of((update) => {
        if (update.focusChanged) focused.value = update.view.hasFocus;
        if (update.docChanged) code.value = update.state.doc.toString();
      }),
    ],
  });
  showMarks();
});
onBeforeUnmount(() => view?.destroy());

watch(code, (value) => {
  if (view && value !== view.state.doc.toString()) view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: value } });
});
watch(() => [activeLine, errorLines], showMarks);
</script>

<template>
  <div class="flex min-h-0 flex-col">
    <div ref="box" class="min-h-0 flex-1" />
    <!-- mousedown.prevent: Der Editor behält den Fokus, die Tastatur bleibt offen -->
    <div v-if="focused" role="group" aria-label="Sonderzeichen" class="hidden shrink-0 gap-1 overflow-x-auto border-t-[0.1875rem] border-primary bg-lang-light p-1 pointer-coarse:flex" @mousedown.prevent>
      <button v-for="tool in TOOLS" :key="tool.label" type="button" tabindex="-1" :aria-label="tool.label" class="grid h-10 min-w-10 place-items-center rounded-lg bg-surface active:bg-accent" @click="view && tool.run(view)">
        <component :is="tool.icon" class="size-5" />
      </button>
      <button v-for="symbol in SYMBOLS[lang]" :key="symbol" type="button" tabindex="-1" class="code h-10 min-w-10 rounded-lg bg-surface text-lg font-bold active:bg-accent" @click="type(symbol)">{{ symbol }}</button>
    </div>
  </div>
</template>
