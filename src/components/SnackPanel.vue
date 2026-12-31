<script setup lang="ts">
import { Cookie } from '@lucide/vue';
import { markdown } from '../lib/markdown';
import type { Snack } from '../lib/snacks';

defineProps<{ snack: Snack; nextLink: string }>();
/** Auflösung sichtbar? Nach dem ersten Lauf klappt sie von selbst auf */
const open = defineModel<boolean>({ required: true });
</script>

<template>
  <section class="panel min-h-0 overflow-auto p-5">
    <h2 class="headline flex items-center gap-2 text-xl"><Cookie class="size-6 fill-lang" aria-hidden="true" /> Wissenssnack</h2>
    <div class="prose-comic mt-3" v-html="markdown(snack.question)" />
    <div aria-live="polite">
      <div v-if="open" class="prose-comic mt-4 rounded-lg bg-lang-light p-4" v-html="markdown(snack.answer)" />
    </div>
    <a v-if="open" :href="nextLink" class="btn btn-accent mt-5">Noch ein Snack</a>
    <button v-else type="button" class="btn btn-plain mt-5" @click="open = true">Auflösung zeigen</button>
  </section>
</template>
