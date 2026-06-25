<script lang="ts" setup>
import StatusTag from '@/components/StatusTag.vue'
import { getInspectionTaskById } from '@/service/inspection'

definePage({ style: { navigationBarTitleText: '任务详情' } })
const taskId = ref('')
onLoad((query) => { taskId.value = String(query?.id || '') })
const task = computed(() => getInspectionTaskById(taskId.value))
function goReport() { uni.switchTab({ url: '/pages/report/report' }) }
</script>

<template>
  <view class="min-h-screen bg-slate-50 px-4 pb-10 pt-4">
    <view v-if="task" class="space-y-4">
      <view class="rounded-2 bg-white p-4 shadow-sm">
        <view class="flex items-start justify-between gap-3">
          <view>
            <view class="text-5 font-semibold text-slate-900">{{ task.title }}</view>
            <view class="mt-2 text-3.3 text-slate-500">{{ task.deviceCode }} · {{ task.location }}</view>
          </view>
          <StatusTag :status="task.status" />
        </view>
      </view>
      <view class="rounded-2 bg-white p-4 shadow-sm">
        <view class="text-4 font-semibold text-slate-900">设备信息</view>
        <view class="mt-3 space-y-2 text-3.4 text-slate-600">
          <view>设备名称：{{ task.deviceName }}</view>
          <view>计划时间：{{ task.planTime }}</view>
          <view>负责人：{{ task.owner }}</view>
        </view>
      </view>
      <view class="rounded-2 bg-white p-4 shadow-sm">
        <view class="text-4 font-semibold text-slate-900">巡检项</view>
        <view class="mt-3 space-y-2">
          <view v-for="item in task.checklist" :key="item" class="flex items-center gap-2 text-3.4 text-slate-700">
            <text class="h-2 w-2 rounded-full bg-emerald-500" />
            <text>{{ item }}</text>
          </view>
        </view>
      </view>
      <view class="rounded-2 bg-white p-4 shadow-sm">
        <view class="text-4 font-semibold text-slate-900">处理记录</view>
        <view class="mt-3 space-y-3 text-3.3 text-slate-600">
          <view class="rounded-2 bg-slate-50 p-3">09:10 系统生成今日巡检任务</view>
          <view class="rounded-2 bg-slate-50 p-3">现场人员需按巡检项记录设备状态和关键数值</view>
          <view v-if="task.status === 'abnormal'" class="rounded-2 bg-rose-50 p-3 text-rose-600">
            当前任务存在异常，提交记录时必须填写异常描述
          </view>
        </view>
      </view>
      <button class="mt-4 rounded-2 bg-emerald-600 py-3 text-3.6 text-white" @click="goReport">填写巡检记录</button>
    </view>
    <view v-else class="mt-16 text-center text-3.5 text-slate-400">未找到任务</view>
  </view>
</template>
