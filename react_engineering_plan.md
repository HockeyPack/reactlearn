# React 前端工程化进阶学习计划

## 阶段零：React 核心认知 （理论基础）

- [x] **React 基础**
  - **组件化思维**：理解 JSX 语法，将大块 UI 拆解为可复用的树状组件（Component Tree），掌握父子组件如何通过 `props` 传递数据。
  - **核心状态驱动**：深入理解 `useState`，体会“UI 是状态的映射 (UI = f(state))”，以及 React 中状态不可变性（Immutable）的概念。

## 阶段一：项目底座搭建与基础生态实战（新手村脱单）

在进入复杂的工程架构之前，我们要先用现代工具把项目跑起来，并在其中实操剩余的核心 Hooks 与组件库。工程化的第一步不仅是理论，更是能够熟练使用脚手架搭建一个规范的环境。

- [ ] **构建工具选型与初始化**
  - **目标**：使用现代构建工具初始化项目，为后续所有实战提供环境。
  - **实践**：在当前目录下创建一个名为 `phase1-basic-env` 的文件夹，使用 `Vite` 初始化 React + TypeScript 环境。
- [ ] **UI 组件库与核心 Hooks 连环实战**
  - **目标**：在刚才搭建的新项目中，引入企业级 UI 库，突破只能写简单组件的瓶颈。
  - **实践**：
    - 引入 `Ant Design` (antd)，体验快速搭建界面的能力。
    - 结合 antd 的 `Table` 和 `Modal` 编写一个微型的用户列表。
    - 在这个实战中，深入掌握 `useEffect` (模拟请求拉取数据)、`useRef` (获取 DOM 焦点)、`useMemo/useCallback` (避免列表无意义重绘)。
- [ ] **TypeScript 基础护航**

  - **目标**：在刚写的组件里加入类型约束，掌握在 React 中使用 TS 的最佳实践。
  - **实践**：为组件的 `props` 定义 Interface，理解泛型在 `useState` 等 Hooks 中的应用。
- [ ] **代码风格与 Git 提交流程闭环 (Linting & Git hooks)**
  - **目标**：在项目变复杂之前，确立团队协作的开发规矩与检查机制。
  - **实践**：
    - 集成 `ESLint` 和 `Prettier` (配合 VSCode 保存自动格式化)。
    - 集成 `Husky` + `lint-staged` + `Commitlint` (实现在每次 `git commit` 时自动检查刚才写的代码和提交信息)。

## 阶段二：目录架构设计与路由管理

合理的目录结构是大型项目可维护性的基石。

- [ ] **规划目录架构**
  - **目标**：设计高内聚、低耦合的项目结构。
  - **实践**：在 `phase2-router-arch` 文件夹中新建项目，创建标准的目录（如 `src/components`, `src/pages`, `src/hooks`, `src/utils`, `src/services`, `src/store`, `src/assets`），理解按功能域 (Feature-based) 划分目录的理念。
- [ ] **路由配置与鉴权 (React Router v6+)**
  - **目标**：掌握现代单页应用的路由解决方案。
  - **实践**：
    - 使用约定式或配置式路由。
    - 实现页面懒加载 (`React.lazy` + `Suspense`)。
    - 结合 Router v6 的全新 Data API (`loader`, `action`) 处理路由级数据。
    - 构建路由守卫（Private Route/鉴权路由）。

## 阶段三：状态管理与网络请求 (新建文件夹 `phase3-state-network`)

大型项目中，数据如何获取、缓存和流转是核心挑战。

- [ ] **客户端状态管理 (Client State)**
  - **目标**：管理全局 UI 状态和复杂表单状态。
  - **实践**：学习并引入轻量级状态管理库方案，首推 **`Zustand`** (极简且灵活)，了解其与传统 `Redux Toolkit` 的区别。
- [ ] **应用层网络请求封装**
  - **目标**：统一管理 API 请求、响应拦截、统一错误处理。
  - **实践**：使用 `Axios`，封装请求统一拦截器、请求重试、Token 无感刷新机制。
- [ ] **服务端状态管理 (Server State & Caching)**
  - **目标**：解决异步数据获取、缓存、竞态条件、自动重试等问题。
  - **实践**：引入 **`React Query`** (或 `SWR`)。它是现代 React 工程的标配，将大幅简化手动写的 `useEffect` 取数据的逻辑。
- [ ] **数据 Mock 环境建设**
  - **目标**：前后端并行开发分离。
  - **实践**：集成 `MSW (Mock Service Worker)`，在 Service Worker 层面拦截网络请求返回模拟数据。

## 阶段四：组件化开发与样式工程 (新建文件夹 `phase4-components-style`)

- [ ] **公共组件库搭建**
  - **目标**：设计高复用性、受控与非受控结合的傻瓜组件 (Dumb Components)。
  - **实践**：自己封装几个基础组件 (Button, Modal, Table)，理解内部状态与外部 `props` 的协同。
- [ ] **样式解决方案选型**
  - **目标**：解决 CSS 全局污染和复用问题。
  - **实践**：
    - 掌握基础的 `CSS Modules`。
    - 学习原子化 CSS 框架首选：**`Tailwind CSS`**。
    - 了解无头组件库 (Headless UI) 或现代 UI 库集成方案（如 `shadcn/ui`, `Ant Design`）。
- [ ] **自定义 Hooks 沉淀**
  - **目标**：解耦组件间的复用逻辑。
  - **实践**：基于业务场景提取通用 Hook（如 `useDebounce`, `useLocalStorage`, `useIntersectionObserver`）。

## 阶段五：质量保障（测试工程化）(新建文件夹 `phase5-testing`)

编写自动化测试是成熟前端工程的重要一环。

- [ ] **单元测试 (Unit Testing)**
  - **目标**：保证核心纯函数和通用 Hooks 的稳定性。
  - **实践**：集成 `Vitest` (与 Vite 配合极佳)，编写基础单元测试。
- [ ] **组件测试 (Component Testing)**
  - **目标**：无需将其挂载到真实浏览器即可测试其行为。
  - **实践**：结合 `React Testing Library` 测试组件交互（点击、输入等）。
- [ ] **E2E 端到端测试 (可选进阶)**
  - **目标**：模拟真实用户操作链路。
  - **实践**：使用 `Playwright` 或 `Cypress` 跑全场景测试用例。

## 阶段六：性能优化与线上部署 (新建文件夹 `phase6-optimize-deploy`)

- [ ] **运行时性能优化**
  - **目标**：极致的交互体验。
  - **实践**：
    - 掌握 `React.memo`, `useMemo`, `useCallback` 的正确使用时机（避免滥用）。
    - 虚拟列表 (Virtual List) 处理大量数据渲染。
- [ ] **打包构建优化**
  - **目标**：减小首屏包体积。
  - **实践**：分包策略 (Chunk Split)、Tree Shaking、去除不必要的三方库依赖。
- [ ] **CI/CD 与自动化部署**
  - **目标**：将手动打包发布转为自动化流程。
  - **实践**：
    - 编写 `GitHub Actions` 或 `GitLab CI` 脚本，实现代码 Push 后自动 Lint -> Test -> Build。
    - 学习基础的 Docker，将应用容器化。
    - 使用 `Nginx` 配置前端服务器和接口代理转发。

---

**建议下一步：**
我们可以直接从 **阶段一** 开始：
1. 我们建立第一阶段的文件夹 `phase1-basic-env` 并用 `Vite` 敲下初始化项目的命令。
2. 进去后立刻装上 `antd`，我会指导你利用 `useEffect` 和组件库写一个实际带交互的页面，带你彻底弄熟 Hooks 和生态库。

准备好敲命令了吗？随时告诉我！
