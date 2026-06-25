<script lang="ts" setup>
import TaskCard from '@/components/TaskCard.vue'
import { getInspectionTasks } from '@/service/inspection'
import type { InspectionStatus } from '@/types/inspection'
import { filterInspectionTasks } from '@/utils/inspection'

definePage({
  style: {
    navigationBarTitleText: '巡检任务',
  },
})

const statusOptions: Array<{ label: string, value: InspectionStatus | 'all' }> = [
  { label: '全部', value: 'all' },
  { label: '待巡检', value: 'pending' },
  { label: '进行中', value: 'processing' },
  { label: '异常', value: 'abnormal' },
  { label: '已完成', value: 'done' },
]

const keyword = ref('')
const currentStatus = ref<InspectionStatus | 'all'>('all')
const tasks = getInspectionTasks()

const filteredTasks = computed(() => filterInspectionTasks(tasks, {
  keyword: keyword.value,
  status: currentStatus.value,
}))

function openDetail(id: string) {
  uni.navigateTo({ url: `/pages/task-detail/task-detail?id=${id}` })
}
</script>

<template>
  <view class="min-h-screen bg-slate-50 px-4 pb-24 pt-4">
    <view class="rounded-2 bg-white p-3 shadow-sm">
      <input
        v-model="keyword"
        class="h-10 rounded-2 bg-slate-100 px-3 text-3.5"
        placeholder="搜索设备、位置、负责人"
        placeholder-class="text-slate-400"
      >
    </view>

    <scroll-view class="mt-4 whitespace-nowrap" scroll-x>
      <view class="inline-flex gap-2">
        <button
          v-for="item in statusOptions"
          :key="item.value"
          class="rounded-full px-4 py-2 text-3.2"
          :class="currentStatus === item.value ? 'bg-slate-900 text-white' : 'bg-white text-slate-600'"
          @click="currentStatus = item.value"
        >
          {{ item.label }}
        </button>
      </view>
    </scroll-view>

    <view class="mt-4 space-y-3">
      <TaskCard
        v-for="task in filteredTasks"
        :key="task.id"
        :task="task"
        @click="openDetail(task.id)"
      />
    </view>

    <view v-if="filteredTasks.length === 0" class="mt-16 text-center text-3.5 text-slate-400">
      暂无匹配任务
    </view>
  </view>
</template>
