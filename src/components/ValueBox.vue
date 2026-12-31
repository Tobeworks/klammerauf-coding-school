<script setup lang="ts">
import type { Val } from '../engine/types';
import { show } from '../engine/values';

const { value } = defineProps<{ value: Val }>();

const COLORS = { text: 'text-code-text', zahl: 'text-code-number', wahr: 'text-code-keyword', leer: 'text-secondary italic', code: 'text-code-function' };
</script>

<template>
  <span v-if="'v' in value" :class="['code font-semibold break-words whitespace-pre-wrap', COLORS[value.t]]">{{ show(value) }}</span>

  <span v-else class="inline-flex max-w-full flex-col items-start gap-1">
    <span v-if="value.n" class="text-sm font-semibold text-secondary">{{ value.n }}</span>
    <span v-if="!value.items.length" class="code text-secondary">{{ value.t === 'liste' ? '[] leer' : '{} leer' }}</span>

    <!-- Listen als Fächer nebeneinander, darunter der Index -->
    <span v-else-if="value.t === 'liste'" class="flex flex-wrap gap-y-1.5">
      <span v-for="[key, item] in value.items" :key="key" class="-ml-0.5 flex flex-col items-center first:ml-0">
        <span class="flex min-h-9 min-w-9 items-center justify-center border-2 border-primary bg-surface px-2 py-1"><ValueBox :value="item" /></span>
        <span class="text-xs text-secondary">{{ key }}</span>
      </span>
    </span>

    <span v-else class="grid grid-cols-[auto_1fr] border-2 border-primary bg-surface">
      <template v-for="([key, item], index) in value.items" :key="key">
        <span :class="['code border-r-2 border-primary bg-lang-light px-2 py-1', index && 'border-t-2']">{{ key }}</span>
        <span :class="['px-2 py-1', index && 'border-t-2 border-primary']"><ValueBox :value="item" /></span>
      </template>
    </span>
    <span v-if="value.mehr" class="text-sm text-secondary">und {{ value.mehr }} weitere</span>
  </span>
</template>
