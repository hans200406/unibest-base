<script lang="ts" setup>
import { getInspectionTasks } from '@/service/inspection'
import type { InspectionRecord, InspectionStatus } from '@/types/inspection'
import { getStatusText, validateInspectionRecord } from '@/utils/inspection'

definePage({ style: { navigationBarTitleText: '巡检上报' } })
const tasks = getInspectionTasks()
const statusOptions: Array<{ label: string, value: InspectionStatus }> = [
  { label: '已完成', value: 'done' },
  { label: '异常', value: 'abnormal' },
  { label: '进行中', value: 'processing' },
]
const form = reactive<InspectionRecord>({ taskId: tasks[0]?.id || '', deviceStatus: 'done', temperature: '', voltage: '', description: '', remark: '' })
const selectedTask = computed(() => tasks.find(task => task.id === form.taskId))
function resetForm() {
  form.taskId = tasks[0]?.id || ''
  form.deviceStatus = 'done'
  form.temperature = ''
  form.voltage = ''
  form.description = ''
  form.remark = ''
}
function submitReport() {
  const result = validateInspectionRecord(form)
  if (!result.valid) {
    uni.showToast({ title: result.message, icon: 'none' })
    return
  }
  uni.showToast({ title: '记录已保存', icon: 'success' })
  resetForm()
}
</script>

<template>
  <view class="min-h-screen bg-slate-50 px-4 pb-24 pt-4">
    <view class="rounded-2 bg-white p-4 shadow-sm">
      <view class="text-5 font-semibold text-slate-900">新增巡检记录</view>
      <view class="mt-1 text-3.2 text-slate-500">模拟现场巡检、异常上报和移动端表单校验</view>
    </view>
    <view class="mt-4 rounded-2 bg-white p-4 shadow-sm">
      <view class="space-y-4">
        <view>
          <view class="mb-2 text-3.3 text-slate-500">巡检任务</view>
          <picker :range="tasks" range-key="title" @change="form.taskId = tasks[Number($event.detail.value)]?.id || form.taskId">
            <view class="rounded-2 bg-slate-100 px-3 py-3 text-3.5 text-slate-700">{{ selectedTask?.title }}</view>
          </picker>
          <view v-if="selectedTask" class="mt-2 text-3 text-slate-400">{{ selectedTask.deviceName }} · {{ selectedTask.location }}</view>
        </view>
        <view>
          <view class="mb-2 text-3.3 text-slate-500">设备状态</view>
          <view class="grid grid-cols-3 gap-2">
            <button v-for="item in statusOptions" :key="item.value" class="rounded-2 py-2 text-3.2" :class="form.deviceStatus === item.value ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'" @click="form.deviceStatus = item.value">{{ item.label }}</button>
          </view>
        </view>
        <view class="grid grid-cols-2 gap-3">
          <view>
            <view class="mb-2 text-3.3 text-slate-500">温度</view>
            <input v-model="form.temperature" class="h-11 rounded-2 bg-slate-100 px-3 text-3.5" placeholder="例如 36.5" />
          </view>
          <view>
            <view class="mb-2 text-3.3 text-slate-500">电压</view>
            <input v-model="form.voltage" class="h-11 rounded-2 bg-slate-100 px-3 text-3.5" placeholder="例如 220" />
          </view>
        </view>
        <view>
          <view class="mb-2 text-3.3 text-slate-500">异常描述 <text v-if="form.deviceStatus === 'abnormal'" class="text-rose-500">*</text></view>
          <textarea v-model="form.description" class="h-24 w-full rounded-2 bg-slate-100 p-3 text-3.5" placeholder="异常时请填写现象和处理建议" />
        </view>
        <view>
          <view class="mb-2 text-3.3 text-slate-500">现场照片</view>
          <view class="flex h-22 items-center justify-center rounded-2 border border-dashed border-slate-300 bg-slate-50 text-3.2 text-slate-400">图片上传占位：后续可接入 uni.chooseImage</view>
        </view>
        <view>
          <view class="mb-2 text-3.3 text-slate-500">备注</view>
          <textarea v-model="form.remark" class="h-20 w-full rounded-2 bg-slate-100 p-3 text-3.5" placeholder="补充现场情况" />
        </view>
      </view>
    </view>
    <view class="mt-4 rounded-2 bg-emerald-50 p-3 text-3.2 text-emerald-700">当前状态：{{ getStatusText(form.deviceStatus) }}</view>
    <button class="mt-5 rounded-2 bg-emerald-600 py-3 text-3.6 text-white" @click="submitReport">提交记录</button>
  </view>
</template>
