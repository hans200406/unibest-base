# 设备巡检助手

基于 unibest 改造的移动端设备巡检任务管理系统，用于前端实习简历展示。

## 技术栈

- uni-app
- Vue3
- TypeScript
- UnoCSS
- Vitest

## 功能

- 首页概览：今日任务、完成率、待巡检、异常数量
- 任务列表：关键词搜索、状态筛选
- 任务详情：设备信息、巡检项、处理记录、异常提示
- 巡检上报：任务选择、设备状态、温度、电压、异常描述、图片占位、备注和表单校验
- 我的页面：项目能力覆盖和简历描述建议

## 运行

```bash
corepack pnpm install
corepack pnpm run dev:h5
```

访问 `http://localhost:9000/`。

## 验证

```bash
corepack pnpm run test:run src/utils/inspection.test.ts
corepack pnpm run type-check
corepack pnpm run build:h5
```

## 简历描述

基于 uni-app + Vue3 + TypeScript 搭建移动端设备巡检任务管理系统，实现首页数据概览、任务列表筛选、任务详情查看和巡检记录上报等功能。

- 使用 TypeScript 定义巡检任务、设备状态、巡检记录等业务模型
- 封装任务卡片、状态标签、统计卡片等通用组件
- 使用 UnoCSS 完成移动端响应式布局
- 实现搜索筛选、异常上报校验、提交反馈等基础交互
- 使用 Vitest 覆盖统计、筛选和表单校验逻辑
