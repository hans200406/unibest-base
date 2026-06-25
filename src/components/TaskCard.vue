<script lang="ts" setup>
import StatusTag from '@/components/StatusTag.vue'
import type { InspectionTask } from '@/types/inspection'
import { getPriorityClass, getPriorityText } from '@/utils/inspection'

defineProps<{
  task: InspectionTask
}>()
</script>

<template>
  <view class="rounded-2 bg-white p-4 shadow-sm">
    <view class="flex items-start justify-between gap-3">
      <view class="min-w-0 flex-1">
        <view class="truncate text-4.2 font-semibold text-slate-900">
          {{ task.title }}
        </view>
        <view class="mt-1 text-3.2 text-slate-500">
          {{ task.deviceName }} · {{ task.location }}
        </view>
      </view>
      <StatusTag :status="task.status" />
    </view>

    <view class="mt-4 grid grid-cols-3 gap-2 text-3">
      <view>
        <view class="text-slate-400">
          计划时间
        </view>
        <view class="mt-1 text-slate-700">
          {{ task.planTime }}
        </view>
      </view>
      <view>
        <view class="text-slate-400">
          优先级
        </view>
        <view class="mt-1" :class="getPriorityClass(task.priority)">
          {{ getPriorityText(task.priority) }}
        </view>
      </view>
      <view>
        <view class="text-slate-400">
          负责人
        </view>
        <view class="mt-1 text-slate-700">
          {{ task.owner }}
        </view>
      </view>
    </view>
  </view>
</template>
