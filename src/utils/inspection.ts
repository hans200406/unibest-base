import type {
  InspectionFilter,
  InspectionPriority,
  InspectionRecord,
  InspectionStatus,
  InspectionSummary,
  InspectionTask,
  InspectionValidationResult,
} from '@/types/inspection'

export function getInspectionSummary(tasks: InspectionTask[]): InspectionSummary {
  const summary = tasks.reduce(
    (result, task) => {
      result[task.status] += 1
      return result
    },
    {
      total: tasks.length,
      pending: 0,
      processing: 0,
      done: 0,
      abnormal: 0,
      completionRate: 0,
    },
  )

  summary.completionRate = summary.total === 0 ? 0 : Math.round((summary.done / summary.total) * 100)
  return summary
}

export function filterInspectionTasks(
  tasks: InspectionTask[],
  filter: InspectionFilter = {},
): InspectionTask[] {
  const keyword = filter.keyword?.trim().toLowerCase()

  return tasks.filter((task) => {
    const matchStatus = !filter.status || filter.status === 'all' || task.status === filter.status
    const matchKeyword = !keyword
      || [task.title, task.deviceName, task.deviceCode, task.location, task.owner]
        .some(item => item.toLowerCase().includes(keyword))

    return matchStatus && matchKeyword
  })
}

export function getStatusText(status: InspectionStatus): string {
  const statusMap: Record<InspectionStatus, string> = {
    pending: '待巡检',
    processing: '进行中',
    done: '已完成',
    abnormal: '异常',
  }

  return statusMap[status]
}

export function getStatusClass(status: InspectionStatus): string {
  const classMap: Record<InspectionStatus, string> = {
    pending: 'bg-amber-50 text-amber-600 border-amber-100',
    processing: 'bg-blue-50 text-blue-600 border-blue-100',
    done: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    abnormal: 'bg-rose-50 text-rose-600 border-rose-100',
  }

  return classMap[status]
}

export function getPriorityText(priority: InspectionPriority): string {
  const priorityMap: Record<InspectionPriority, string> = {
    low: '低',
    medium: '中',
    high: '高',
  }

  return priorityMap[priority]
}

export function getPriorityClass(priority: InspectionPriority): string {
  const classMap: Record<InspectionPriority, string> = {
    low: 'text-slate-500',
    medium: 'text-orange-500',
    high: 'text-rose-500',
  }

  return classMap[priority]
}

export function validateInspectionRecord(record: InspectionRecord): InspectionValidationResult {
  if (!record.taskId.trim())
    return { valid: false, message: '请选择巡检任务' }

  if (!record.temperature.trim())
    return { valid: false, message: '请填写温度' }

  if (!record.voltage.trim())
    return { valid: false, message: '请填写电压' }

  if (record.deviceStatus === 'abnormal' && !record.description.trim())
    return { valid: false, message: '请填写异常描述' }

  return { valid: true, message: '校验通过' }
}
