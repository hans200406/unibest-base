<script lang="ts" setup>
import type { InspectionStatus } from '@/types/inspection'
import { getStatusClass, getStatusText } from '@/utils/inspection'

const props = defineProps<{
  status: InspectionStatus
}>()
</script>

<template>
  <text class="inline-flex border rounded-full px-2 py-0.5 text-3" :class="getStatusClass(props.status)">
    {{ getStatusText(props.status) }}
  </text>
</template>
