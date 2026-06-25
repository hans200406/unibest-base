import type { InspectionTask } from '@/types/inspection'

export const inspectionTasks: InspectionTask[] = [
  {
    id: 'T-20260624-01',
    title: '空压机温度巡检',
    deviceName: '空压机 A-01',
    deviceCode: 'AC-01',
    location: '一号车间',
    status: 'pending',
    priority: 'high',
    planTime: '09:30',
    owner: '张工',
    checklist: ['检查机身温度', '记录运行压力', '确认散热风扇状态'],
  },
  {
    id: 'T-20260624-02',
    title: '配电柜电压复核',
    deviceName: '配电柜 B-12',
    deviceCode: 'PD-12',
    location: '配电室',
    status: 'processing',
    priority: 'medium',
    planTime: '10:30',
    owner: '李工',
    checklist: ['检查三相电压', '确认指示灯', '拍照留档'],
  },
  {
    id: 'T-20260624-03',
    title: '传感器异常处理',
    deviceName: '温湿度传感器 C-03',
    deviceCode: 'TS-03',
    location: '仓储区',
    status: 'abnormal',
    priority: 'high',
    planTime: '14:00',
    owner: '王工',
    checklist: ['复核实时读数', '检查线路连接', '提交异常说明'],
  },
  {
    id: 'T-20260624-04',
    title: '水泵运行状态记录',
    deviceName: '循环水泵 D-08',
    deviceCode: 'WP-08',
    location: '泵房',
    status: 'done',
    priority: 'medium',
    planTime: '15:30',
    owner: '赵工',
    checklist: ['记录流量', '检查噪音', '确认阀门状态'],
  },
  {
    id: 'T-20260624-05',
    title: '产线控制屏点检',
    deviceName: '控制屏 E-21',
    deviceCode: 'CP-21',
    location: '二号产线',
    status: 'pending',
    priority: 'low',
    planTime: '16:40',
    owner: '陈工',
    checklist: ['检查触控响应', '确认页面显示', '记录版本号'],
  },
]

export function getInspectionTasks(): InspectionTask[] {
  return inspectionTasks
}

export function getInspectionTaskById(id: string): InspectionTask | undefined {
  return inspectionTasks.find(task => task.id === id)
}
