<script setup lang="ts">
import { t } from '../lib/i18n';

defineProps<{ output: string }>();
</script>

<template>
  <div v-if="output" class="overflow-hidden rounded-lg bg-primary text-primary-fg">
    <h3 class="px-3 pt-2 text-sm font-semibold">{{ t('Ausgabe', 'Output') }}</h3>
    <pre class="code max-h-60 overflow-auto px-3 pt-1 pb-3 whitespace-pre-wrap">{{ output }}</pre>
  </div>
</template>
