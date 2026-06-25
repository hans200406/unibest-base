<script lang="ts" setup>
import MetricCard from '@/components/MetricCard.vue'
import { getInspectionTasks } from '@/service/inspection'
import { getInspectionSummary } from '@/utils/inspection'

definePage({ style: { navigationBarTitleText: '我的' } })
const summary = getInspectionSummary(getInspectionTasks())
const skills = ['Vue3', 'TypeScript', 'uni-app', 'UnoCSS', '移动端适配', '表单交互']
</script>

<template>
  <view class="min-h-screen bg-slate-50 px-4 pb-24 pt-4">
    <view class="rounded-2 bg-slate-900 p-5 text-white">
      <view class="flex items-center gap-3">
        <image src="/static/images/default-avatar.png" class="h-14 w-14 rounded-full bg-white" />
        <view>
          <view class="text-5 font-semibold">前端实习生</view>
          <view class="mt-1 text-3.2 text-slate-300">移动端巡检系统开发与测试</view>
        </view>
      </view>
    </view>
    <view class="mt-4 grid grid-cols-2 gap-3">
      <MetricCard label="完成任务" :value="summary.done" hint="今日已处理" tone="green" />
      <MetricCard label="异常记录" :value="summary.abnormal" hint="需继续跟进" tone="red" />
    </view>
    <view class="mt-4 rounded-2 bg-white p-4 shadow-sm">
      <view class="text-4.2 font-semibold text-slate-900">项目能力覆盖</view>
      <view class="mt-3 flex flex-wrap gap-2">
        <text v-for="skill in skills" :key="skill" class="rounded-full bg-slate-100 px-3 py-1.5 text-3 text-slate-600">{{ skill }}</text>
      </view>
    </view>
    <view class="mt-4 rounded-2 bg-white p-4 shadow-sm">
      <view class="text-4.2 font-semibold text-slate-900">简历描述建议</view>
      <view class="mt-3 text-3.4 leading-6 text-slate-600">
        基于 uni-app + Vue3 + TypeScript 搭建移动端设备巡检系统，实现任务列表、详情查看、巡检表单提交和移动端响应式布局。
      </view>
    </view>
  </view>
</template>
