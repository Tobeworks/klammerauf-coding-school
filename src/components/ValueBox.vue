<script setup lang="ts">
import type { Val } from '../engine/types';
import { t } from '../lib/i18n';
import { show } from '../engine/values';

const { value } = defineProps<{ value: Val }>();

const COLORS = { text: 'text-code-text', zahl: 'text-code-number', wahr: 'text-code-keyword', leer: 'text-secondary italic', code: 'text-code-function' };
</script>

<template>
  <span v-if="'v' in value" :class="['code font-semibold break-words whitespace-pre-wrap', COLORS[value.t]]">{{ show(value) }}</span>

  <span v-else-if="value.t === 'tabelle'" class="inline-flex max-w-full flex-col items-start gap-1">
    <table v-if="value.cols.length" class="border-2 border-primary bg-surface">
      <thead>
        <tr><th v-for="col in value.cols" :key="col" scope="col" class="code border-b-2 border-primary bg-lang-light px-2 py-0.5 text-left font-bold not-first:border-l-2">{{ col }}</th></tr>
      </thead>
      <tbody>
        <tr v-for="(row, i) in value.rows" :key="i" class="not-first:border-t-2 not-first:border-border">
          <td v-for="(cell, j) in row" :key="j" class="border-primary px-2 py-0.5 not-first:border-l-2"><ValueBox :value="cell" /></td>
        </tr>
      </tbody>
    </table>
    <span v-if="!value.rows.length" class="text-sm text-secondary">{{ t('keine Zeilen', 'no rows') }}</span>
    <span v-if="value.mehr" class="text-sm text-secondary">{{ t(`und ${value.mehr} weitere`, `and ${value.mehr} more`) }}</span>
  </span>

  <span v-else class="inline-flex max-w-full flex-col items-start gap-1">
    <span v-if="value.n" class="text-sm font-semibold text-secondary">{{ value.n }}</span>
    <span v-if="!value.items.length" class="code text-secondary">{{ (value.t === 'liste' ? '[] ' : '{} ') + t('leer', 'empty') }}</span>

    <!-- Lists as compartments side by side, with the index below -->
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
    <span v-if="value.mehr" class="text-sm text-secondary">{{ t(`und ${value.mehr} weitere`, `and ${value.mehr} more`) }}</span>
  </span>
</template>
