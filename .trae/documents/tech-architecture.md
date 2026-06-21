## 1. 架构设计

```mermaid
graph TD
    subgraph "前端层"
        A["React 18 + TypeScript"]
        B["Tailwind CSS 3"]
        C["Zustand 状态管理"]
        D["React Router DOM"]
    end
    subgraph "展示层"
        E["登录组件 LoginForm"]
        F["积分组件 PointsCard"]
        G["行程组件 TripReminder"]
        H["快捷服务 QuickServices"]
        I["公告组件 AnnouncementBar"]
    end
    subgraph "数据层"
        J["Mock 数据"]
        K["国际化 i18n"]
    end
    A --> E
    A --> F
    A --> G
    A --> H
    A --> I
    E --> J
    F --> J
    G --> J
    K --> E
    K --> F
    K --> G
    K --> H
    K --> I
```

## 2. 技术描述

- 前端：React 18 + TypeScript + Vite
- 样式：Tailwind CSS 3
- 状态管理：Zustand
- 路由：React Router DOM
- 图标：Lucide React
- 国际化：自定义 i18n context（轻量实现）
- 后端：无（纯前端展示，使用 Mock 数据）

## 3. 路由定义

| 路由 | 用途 |
|-------|---------|
| /login | 登录门户主页 |

## 4. 组件结构

```
src/
├── components/
│   ├── login/
│   │   ├── LoginForm.tsx      # 登录表单主组件
│   │   ├── LoginTabs.tsx      # 登录方式切换Tab
│   │   ├── MemberIdInput.tsx  # 会员号登录
│   │   ├── PhoneInput.tsx     # 手机号登录
│   │   └── IdCardInput.tsx    # 证件号登录
│   ├── PointsCard.tsx         # 积分展示卡片
│   ├── TripReminder.tsx       # 行程提醒
│   ├── QuickServices.tsx      # 快捷服务入口
│   ├── AnnouncementBar.tsx    # 延误公告横幅
│   └── LanguageToggle.tsx     # 语言切换
├── hooks/
│   └── useLanguage.ts         # 国际化hook
├── context/
│   └── LanguageContext.tsx    # 语言上下文
├── data/
│   └── mockData.ts            # Mock数据
├── i18n/
│   └── translations.ts        # 翻译文本
├── pages/
│   └── LoginPage.tsx          # 登录页面
├── App.tsx
└── main.tsx
```

## 5. 数据模型

### 5.1 会员信息

```typescript
interface MemberInfo {
  memberId: string;
  name: string;
  level: 'silver' | 'gold' | 'platinum' | 'diamond';
  points: number;
  nextLevelPoints: number;
}
```

### 5.2 行程信息

```typescript
interface TripInfo {
  flightNo: string;
  departure: string;
  arrival: string;
  departureTime: string;
  arrivalTime: string;
  date: string;
  status: 'on-time' | 'delayed' | 'boarding';
  gate?: string;
}
```

### 5.3 公告信息

```typescript
interface Announcement {
  id: string;
  type: 'delay' | 'warning' | 'info';
  title: string;
  content: string;
  date: string;
}
```
