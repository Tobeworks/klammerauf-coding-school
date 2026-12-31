<script setup lang="ts">
import { Cookie, Pencil } from '@lucide/vue';
import { markdown } from '../lib/markdown';
import type { Snack } from '../lib/snacks';

defineProps<{ snack: Snack; nextLink: string; /** Schreibt gerade selbst */ writing: boolean }>();
defineEmits<{ write: []; solution: [] }>();
/** Auflösung sichtbar? Nach dem ersten Lauf klappt sie von selbst auf */
const open = defineModel<boolean>({ required: true });
</script>

<template>
  <section class="panel min-h-0 overflow-auto p-5">
    <template v-if="writing">
      <h2 class="headline flex items-center gap-2 text-xl"><Pencil class="size-6 fill-lang" aria-hidden="true" /> Jetzt du</h2>
      <div class="prose-comic mt-3" v-html="markdown(snack.challenge.task)" />
      <h3 class="mt-4 font-bold">Das soll herauskommen:</h3>
      <pre class="code mt-1 overflow-x-auto rounded-lg bg-lang-light p-3">{{ snack.challenge.output }}</pre>
      <button type="button" class="btn btn-plain mt-5" @click="$emit('solution')">Lösung in den Editor</button>
    </template>
    <template v-else>
      <h2 class="headline flex items-center gap-2 text-xl"><Cookie class="size-6 fill-lang" aria-hidden="true" /> Wissenssnack</h2>
      <div class="prose-comic mt-3" v-html="markdown(snack.question)" />
      <pre v-if="!open" class="code mt-3 overflow-x-auto rounded-lg bg-lang-light p-3 lg:hidden">{{ snack.code }}</pre>
      <div aria-live="polite">
        <div v-if="open" class="prose-comic mt-4 rounded-lg bg-lang-light p-4" v-html="markdown(snack.answer)" />
      </div>
      <div class="mt-5 flex flex-wrap gap-2">
        <template v-if="open">
          <button type="button" class="btn btn-accent" @click="$emit('write')"><Pencil class="size-5" aria-hidden="true" /> Jetzt du</button>
          <a :href="nextLink" class="btn btn-plain">Noch ein Snack</a>
        </template>
        <button v-else type="button" class="btn btn-plain" @click="open = true">Auflösung zeigen</button>
      </div>
    </template>
  </section>
</template>
