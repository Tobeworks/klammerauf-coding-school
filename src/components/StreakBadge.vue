<script setup lang="ts">
import { Flame } from '@lucide/vue';
import { streak } from '../lib/progress';
</script>

<template>
  <p v-if="streak" class="flex items-center gap-1.5 font-bold whitespace-nowrap">
    <Flame class="size-6 fill-cherry" aria-hidden="true" />
    {{ streak === 1 ? '1 Tag' : `${streak} Tage` }}<span class="sr-only"> am Stück geübt</span>
  </p>
</template>
