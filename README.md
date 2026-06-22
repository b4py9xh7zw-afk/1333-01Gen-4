# 星辰航空会员登录门户 ✈️

航空会员登录门户是面向航空公司常旅客的统一登录入口页面，提供多种便捷登录方式，同时在登录前展示会员核心权益信息和重要旅行提醒。

---

## 🎯 功能特性

### 1. 三种登录方式
| 登录方式 | 验证字段 | 适用场景 |
|---------|---------|---------|
| 🪪 **会员号登录** | 会员号 + 密码 | 常旅客日常登录 |
| 📱 **手机号登录** | 手机号 + 短信验证码 | 快速登录/忘记密码 |
| 🆔 **证件号登录** | 证件类型 + 证件号 + 密码 | 身份证/护照用户 |

### 2. 核心功能模块
- **🏆 积分展示**：当前积分、会员等级、升级进度条
- **🧳 行程提醒**：即将出发的航班信息、航班状态、登机口
- **🛠️ 快捷服务**：
  - ✅ 机票改签（多步骤交互弹窗）
  - ✅ 行程详情 + 在线值机（选座功能）
  - ⏳ 退票、选座、行李、餐食、贵宾室、升舱（即将上线提示）

### 3. 其他功能
- **📢 航班延误公告**：顶部橙色横幅，可展开/收起/关闭，不遮挡登录按钮
- **🌐 中英文国际化**：自动检测浏览器语言，支持手动切换，境外用户英文欢迎提示
- **✅ 表单校验**：必填校验 + 格式校验，实时错误提示

---

## 🚀 快速开始

### 环境要求
- Node.js >= 18
- npm 或 pnpm

### 安装依赖
```bash
npm install
```

### 开发模式（热更新）
```bash
npm run dev
```
访问 [http://localhost:5173/login](http://localhost:5173/login)

### 生产构建
```bash
npm run build
```
构建产物在 `dist/` 目录

### 预览生产构建
```bash
npm run preview
```
访问 [http://localhost:4173/login](http://localhost:4173/login)

### 类型检查
```bash
npm run check
```

### 代码检查
```bash
npm run lint
```

---

## 🏗️ 项目结构

```
src/
├── components/                 # 组件目录
│   ├── login/                  # 登录相关组件
│   │   ├── LoginForm.tsx       # 登录表单主组件
│   │   ├── LoginTabs.tsx       # 登录方式Tab切换
│   │   ├── MemberIdInput.tsx   # 会员号登录（含校验）
│   │   ├── PhoneInput.tsx      # 手机号登录（含校验+倒计时）
│   │   └── IdCardInput.tsx     # 证件号登录（含校验）
│   ├── AnnouncementBar.tsx     # 顶部延误公告栏
│   ├── LanguageToggle.tsx      # 中英文切换按钮
│   ├── PointsCard.tsx          # 积分展示卡片
│   ├── TripReminder.tsx        # 行程提醒卡片
│   ├── QuickServices.tsx       # 快捷服务入口
│   ├── Modal.tsx               # 通用弹窗组件
│   ├── ChangeFlightModal.tsx   # 机票改签弹窗（多步骤）
│   ├── TripDetailModal.tsx     # 行程详情+值机弹窗（多步骤）
│   └── ComingSoonModal.tsx     # 功能即将上线弹窗
├── context/
│   └── LanguageContext.tsx     # 国际化上下文
├── data/
│   └── mockData.ts             # Mock数据
├── hooks/
│   └── useLanguage.ts          # 国际化Hook
├── i18n/
│   └── translations.ts         # 中英文翻译文本
├── lib/
│   └── utils.ts                # 工具函数（含表单验证器）
├── pages/
│   └── LoginPage.tsx           # 登录主页面
├── App.tsx                     # 应用入口（路由配置）
├── main.tsx                    # 渲染入口
└── index.css                   # 全局样式+Tailwind
```

---

## 🎨 设计规范

### 配色方案
| 用途 | 颜色 | 色值 |
|-----|------|-----|
| 主背景 | 深邃藏蓝 | `#0A1628` |
| 强调色 | 香槟金 | `#D4AF37` |
| 交互色 | 天空蓝 | `#4A90D9` |
| 成功 | 绿色 | `#22c55e` |
| 错误/公告 | 橙色 | `#f97316` |

### 字体
- 标题：Playfair Display（优雅衬线体）
- 正文：Inter（现代无衬线体）

### 组件样式
- 卡片：玻璃拟态（Glassmorphism）效果，16px 圆角
- 按钮：8px 圆角，主按钮香槟金渐变
- 输入框：聚焦金色边框光晕

---

## 📝 表单验证规则

| 字段 | 规则 |
|-----|------|
| 会员号 | 必填，至少4位，仅字母数字 |
| 手机号（中文） | 必填，11位，1开头第二位3-9 |
| 手机号（英文） | 必填，至少6位 |
| 验证码 | 必填，4-6位数字 |
| 身份证 | 必填，至少6位 |
| 护照 | 必填，至少5位，仅字母数字 |
| 密码 | 必填，至少6位 |

---

## 🛠️ 技术栈

| 类别 | 技术 | 版本 |
|-----|------|-----|
| 框架 | React | 18 |
| 语言 | TypeScript | 5 |
| 构建 | Vite | 6 |
| 样式 | Tailwind CSS | 3 |
| 路由 | React Router DOM | 7 |
| 状态 | Zustand | 5 |
| 图标 | Lucide React | 0.511 |

---

## 📄 文档说明

项目设计文档位于 `.trae/documents/` 目录：
- `prd.md` - 产品需求文档
- `tech-architecture.md` - 技术架构文档

---

## 📧 联系方式

如有问题，请联系星辰航空客服中心。

---

© 2026 星辰航空 版权所有
