<script lang="ts" setup>
import MetricCard from '@/components/MetricCard.vue'
import TaskCard from '@/components/TaskCard.vue'
import { getInspectionTasks } from '@/service/inspection'
import { getInspectionSummary } from '@/utils/inspection'

defineOptions({
  name: 'Home',
})

definePage({
  type: 'home',
  style: {
    navigationStyle: 'custom',
    navigationBarTitleText: '首页',
  },
})

const tasks = getInspectionTasks()
const summary = getInspectionSummary(tasks)
const urgentTasks = tasks.filter(task => task.status === 'pending' || task.status === 'abnormal').slice(0, 2)

function goTasks() {
  uni.switchTab({ url: '/pages/tasks/tasks' })
}

function goReport() {
  uni.switchTab({ url: '/pages/report/report' })
}

function openDetail(id: string) {
  uni.navigateTo({ url: `/pages/task-detail/task-detail?id=${id}` })
}
</script>

<template>
  <view class="min-h-screen bg-slate-50 px-4 pb-24 pt-safe">
    <view class="pt-8">
      <view class="text-3.2 text-slate-500">
        设备巡检助手
      </view>
      <view class="mt-2 text-7 font-semibold text-slate-900">
        今日巡检概览
      </view>
      <view class="mt-2 text-3.4 text-slate-500">
        聚焦任务处理、异常上报和移动端现场记录
      </view>
    </view>

    <view class="mt-5 grid grid-cols-2 gap-3">
      <MetricCard label="今日任务" :value="summary.total" hint="全部待办与已办" tone="blue" />
      <MetricCard label="完成率" :value="`${summary.completionRate}%`" hint="已完成任务占比" tone="green" />
      <MetricCard label="待巡检" :value="summary.pending" hint="需要尽快处理" tone="orange" />
      <MetricCard label="异常" :value="summary.abnormal" hint="需记录并复核" tone="red" />
    </view>

    <view class="mt-5 grid grid-cols-2 gap-3">
      <button class="rounded-2 bg-emerald-600 py-3 text-3.5 text-white" @click="goReport">
        新增巡检记录
      </button>
      <button class="rounded-2 bg-slate-900 py-3 text-3.5 text-white" @click="goTasks">
        查看任务列表
      </button>
    </view>

    <view class="mt-7 flex items-center justify-between">
      <view class="text-4.5 font-semibold text-slate-900">
        重点任务
      </view>
      <text class="text-3.2 text-emerald-600" @click="goTasks">
        全部任务
      </text>
    </view>

    <view class="mt-3 space-y-3">
      <TaskCard v-for="task in urgentTasks" :key="task.id" :task="task" @click="openDetail(task.id)" />
    </view>
  </view>
</template>
