import { describe, expect, it } from 'vitest'
import {
  filterInspectionTasks,
  getInspectionSummary,
  getStatusText,
  validateInspectionRecord,
} from './inspection'
import type { InspectionRecord, InspectionTask } from '@/types/inspection'

const tasks: InspectionTask[] = [
  { id: 'T-001', title: '空压机温度巡检', deviceName: '空压机 A-01', deviceCode: 'AC-01', location: '一号车间', status: 'pending', priority: 'high', planTime: '09:30', owner: '张工', checklist: ['检查温度', '记录压力'] },
  { id: 'T-002', title: '配电柜电压复核', deviceName: '配电柜 B-12', deviceCode: 'PD-12', location: '配电室', status: 'done', priority: 'medium', planTime: '10:30', owner: '李工', checklist: ['检查电压', '确认指示灯'] },
  { id: 'T-003', title: '传感器异常处理', deviceName: '温湿度传感器 C-03', deviceCode: 'TS-03', location: '仓储区', status: 'abnormal', priority: 'high', planTime: '14:00', owner: '王工', checklist: ['检查读数', '提交异常'] },
]

const validRecord: InspectionRecord = {
  taskId: 'T-001',
  deviceStatus: 'done',
  temperature: '36.5',
  voltage: '220',
  description: '',
  remark: '现场运行正常',
}

describe('inspection utils', () => {
  it('summarizes inspection task progress', () => {
    expect(getInspectionSummary(tasks)).toEqual({ total: 3, pending: 1, processing: 0, done: 1, abnormal: 1, completionRate: 33 })
  })

  it('filters tasks by status and keyword', () => {
    const result = filterInspectionTasks(tasks, { status: 'done', keyword: '电压' })
    expect(result).toHaveLength(1)
    expect(result[0].id).toBe('T-002')
  })

  it('maps status to readable text', () => {
    expect(getStatusText('pending')).toBe('待巡检')
    expect(getStatusText('processing')).toBe('进行中')
    expect(getStatusText('done')).toBe('已完成')
    expect(getStatusText('abnormal')).toBe('异常')
  })

  it('validates required report fields', () => {
    expect(validateInspectionRecord({ ...validRecord, temperature: '' })).toEqual({ valid: false, message: '请填写温度' })
    expect(validateInspectionRecord({ ...validRecord, voltage: '' })).toEqual({ valid: false, message: '请填写电压' })
  })

  it('requires abnormal records to include a description', () => {
    expect(validateInspectionRecord({ ...validRecord, deviceStatus: 'abnormal', description: '' })).toEqual({ valid: false, message: '请填写异常描述' })
  })

  it('accepts a complete report record', () => {
    expect(validateInspectionRecord(validRecord)).toEqual({ valid: true, message: '校验通过' })
  })
})
