<script setup lang="ts">
import { Flame } from '@lucide/vue';
import { t } from '../lib/i18n';
import { streak } from '../lib/progress';
</script>

<template>
  <p v-if="streak" class="flex items-center gap-1.5 font-bold whitespace-nowrap">
    <Flame class="size-6 fill-cherry" aria-hidden="true" />
    {{ streak === 1 ? t('1 Tag', '1 day') : t(`${streak} Tage`, `${streak} days`) }}<span class="sr-only"> {{ t('am Stück geübt', 'of practice in a row') }}</span>
  </p>
</template>
