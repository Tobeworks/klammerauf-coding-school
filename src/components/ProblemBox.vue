<script setup lang="ts">
import { computed } from 'vue';
import type { Problem } from '../engine/types';
import { explain } from '../lib/explain';

const { problem } = defineProps<{ problem: Problem }>();
const hint = computed(() => explain(problem.message));
</script>

<template>
  <div class="rounded-lg border-2 border-error bg-error-light px-3 py-2">
    <p v-if="hint" class="font-semibold">{{ hint }}</p>
    <p class="code break-words whitespace-pre-wrap text-error"><template v-if="problem.line">Zeile {{ problem.line }}: </template>{{ problem.message }}</p>
  </div>
</template>
