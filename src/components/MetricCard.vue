<script lang="ts" setup>
defineProps<{
  label: string
  value: string | number
  hint: string
  tone?: 'green' | 'blue' | 'orange' | 'red'
}>()
</script>

<template>
  <view class="rounded-2 bg-white p-3 shadow-sm">
    <view class="text-3 text-slate-500">
      {{ label }}
    </view>
    <view
      class="mt-2 text-6 font-semibold"
      :class="{
        'text-emerald-600': tone === 'green' || !tone,
        'text-blue-600': tone === 'blue',
        'text-orange-500': tone === 'orange',
        'text-rose-500': tone === 'red',
      }"
    >
      {{ value }}
    </view>
    <view class="mt-1 text-2.8 text-slate-400">
      {{ hint }}
    </view>
  </view>
</template>
