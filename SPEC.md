# OpenClaw 3D Agent 可视化管理系统 - SPEC.md

## 1. 项目概述

**项目名称**: OpenClaw 3D Agent Dashboard
**核心功能**: 以 3D 办公室的形式实时展示所有 Agent 的状态，Agent 之间协作沟通时可视化显示行走动画

## 2. Agent 状态定义

| 状态 | 颜色 | emoji |
|------|------|-------|
| 工作 (working) | 🟢 绿色 | 💻 |
| 偷懒 (idle) | 🟡 黄色 | 😴 |
| 做梦 (dreaming) | 🔵 蓝色 | 💭 |
| 调查资料 (researching) | 🟠 橙色 | 🔍 |
| 学习 (learning) | 🟣 紫色 | 📚 |
| 聊天 (chatting) | 🩷 粉色 | 💬 |
| 离线 (offline) | ⚫ 灰色 | ❌ |

## 3. Agent 列表（共 11 人）

### 开发团队（6人）
- dev-lead / 开发总监
- dev-pm / 产品经理
- dev-frontend / 前端开发
- dev-backend / 后端开发
- dev-test / 测试工程师
- dev-ops / 运维工程师

### 运营团队（5人）
- ops-lead / 运营总监
- ops-planner / 内容策划
- ops-editor / 内容编辑
- ops-social / 社交媒体运营
- ops-analytics / 数据分析

## 4. 办公室布局

### 工位坐标
- dev-pm: [-4, 0, -6]
- dev-frontend: [-1, 0, -6]
- dev-backend: [-4, 0, -9]
- dev-test: [-1, 0, -9]
- dev-ops: [3, 0, -7.5]
- ops-planner: [5, 0, -6]
- ops-editor: [8, 0, -6]
- ops-social: [5, 0, -9]
- ops-analytics: [8, 0, -9]
- dev-lead: [-10, 0, -2] (办公室内)
- ops-lead: [8, 0, 8] (办公室内)
- 柚子（秘书）: [-5, 0, 8] (办公室内)

## 5. 技术栈

- React 18 + TypeScript
- @react-three/fiber (Three.js React 绑定)
- @react-three/drei (Three.js 辅助工具)
- Zustand (状态管理)
- Vite (构建工具)

## 6. 核心功能

1. 3D 办公室场景渲染
2. Agent 3D 模型 + 头顶状态标签
3. 7 种状态颜色区分
4. Agent 间沟通时行走动画
5. 点击 Agent 显示详情面板
6. 视角旋转/缩放控制
7. 状态图例
8. 事件日志
