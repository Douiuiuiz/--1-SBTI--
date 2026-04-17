# architecture.md

## 文档信息

* **文档标题**：SBTI 复刻项目架构文档
* **版本号**：v1.2
* **更新时间**：2026-04-17

## 一、项目整体目标架构说明

本文件记录的是 **目标架构与当前已初始化骨架状态**。截至 Step 02，项目已完成目录结构初始化以及 `index.html` 三页面 section 骨架，但尚未进入页面内容、状态对象、数据内容、业务逻辑与样式细节实现阶段。本文档继续用于约束后续实现必须遵循的目录结构、模块分层、页面组织方式和文件职责边界，不扩展任何超出当前项目基线的技术栈、页面能力或运行方式。  

本项目目标架构采用以下固定原则：

1. 纯前端 HTML + CSS + JavaScript。
2. 无后端。
3. 无数据库。
4. GitHub Pages 部署。
5. 单一 `index.html` 作为站点入口。
6. 通过多 section 组织首页、测试页、结果页。
7. 通过原生 ES Modules 拆分状态、数据、逻辑、渲染、样式与工具函数。
8. 不引入 React、Vue、Node 后端、构建型框架或其他超出项目基线的依赖。 

## 二、目录结构说明

目标目录结构如下：

```text
/
├─ index.html
├─ AGENTS.md
├─ README.md
├─ memory-bank/
│  ├─ product-requirements.md
│  ├─ tech-stack.md
│  ├─ implementation-plan.md
│  ├─ architecture.md
│  └─ progress.md
├─ assets/
│  ├─ css/
│  │  ├─ base.css
│  │  ├─ layout.css
│  │  ├─ components.css
│  │  └─ pages.css
│  ├─ js/
│  │  ├─ app.js
│  │  ├─ config/
│  │  │  └─ links.js
│  │  ├─ data/
│  │  │  ├─ questions.js
│  │  │  ├─ special-questions.js
│  │  │  ├─ dimensions.js
│  │  │  ├─ result-patterns.js
│  │  │  ├─ special-results.js
│  │  │  └─ static-content.js
│  │  ├─ state/
│  │  │  └─ store.js
│  │  ├─ renderers/
│  │  │  ├─ home-renderer.js
│  │  │  ├─ quiz-renderer.js
│  │  │  └─ result-renderer.js
│  │  ├─ logic/
│  │  │  ├─ question-flow.js
│  │  │  ├─ scoring.js
│  │  │  ├─ matcher.js
│  │  │  └─ result-resolver.js
│  │  ├─ ui/
│  │  │  ├─ navigation.js
│  │  │  ├─ progress.js
│  │  │  ├─ actions.js
│  │  │  └─ collapsible.js
│  │  └─ utils/
│  │     ├─ dom.js
│  │     ├─ array.js
│  │     ├─ scroll.js
│  │     └─ format.js
│  └─ images/
│     ├─ posters/
│     ├─ icons/
│     └─ common/
└─ favicon.ico
```

该目录结构的目标是保证：

1. 适配纯前端项目。
2. 不依赖构建工具。
3. 页面、数据、逻辑、状态、样式、资源分层明确。
4. 支持后续按 `implementation-plan.md` 的 Step 逐步落地。
5. 防止开发初期将所有逻辑塞入单文件。 

### 2.1 当前初始化状态

Step 01 完成后，当前架构状态明确如下：

1. 根目录中的 `AGENTS.md` 与 `memory-bank/` 正式文档已保留原样。
2. `index.html`、`README.md`、`favicon.ico` 已建立占位文件。
3. `assets/css/`、`assets/js/`、`assets/images/` 及其批准子目录已建立。
4. 批准结构中的 CSS 文件、JS 模块文件已建立空占位。
5. 当前仅完成骨架初始化与 `index.html` 页面 section 骨架，不代表页面内容、状态对象、数据结构、渲染逻辑、评分逻辑或样式细节已经实现。

### 2.2 当前页面骨架状态

Step 02 完成后，`index.html` 当前已落地以下结构：

1. 已引入 `assets/css/base.css`、`assets/css/layout.css`、`assets/css/components.css`、`assets/css/pages.css`。
2. 已通过 `<script type="module">` 引入 `assets/js/app.js`。
3. 已创建三个稳定页面根节点：
   * `home`
   * `quiz`
   * `result`
4. 已创建核心挂载点：
   * `home-content`
   * `quiz-progress`
   * `quiz-questions`
   * `quiz-actions`
   * `result-hero`
   * `result-details`
   * `author-message`
5. 当前默认仅 `home` 可见，`quiz` 与 `result` 默认隐藏。

## 三、页面模块划分

### 3.1 页面组织方式

本项目采用 **单 HTML 多 section** 的页面组织方式。`index.html` 中固定存在三个页面根节点：

1. 首页 section
2. 测试页 section
3. 结果页 section

页面切换通过 JavaScript 控制显示与隐藏完成，不使用多 HTML 页面跳转，不使用前端路由框架，不使用服务端路由。

### 3.2 首页模块

首页模块承担进入测试的唯一主路径，目标上包含以下内容：

* 主标题区
* 开始测试按钮
* 原作者信息区
* 外链模块
* B 站优化版链接
* 关于本镜像说明区

首页相关结构由 `index.html` 提供挂载点，由 `home-renderer.js` 负责渲染。 

### 3.3 测试页模块

测试页模块承担整页列表式答题流程，目标上包含以下区域：

* 顶部进度区
* 题目列表区
* 底部提示文案区
* 操作按钮区

测试页模块必须保持整页列表式答题，不得改造成逐题翻页。测试页相关结构由 `index.html` 提供挂载点，由 `quiz-renderer.js` 负责渲染。 

### 3.4 结果页模块

结果页模块承担完整人格结果展示，目标上包含以下区域：

* 结果海报图区
* 人格主类型展示区
* 简单解读区
* 十五维度评分区
* 友情提示区
* 作者的话折叠区
* 重新测试按钮
* 回到首页按钮

结果页顶部必须保持双区块结构。结果页相关结构由 `index.html` 提供挂载点，由 `result-renderer.js` 负责渲染。 

## 四、数据模块划分

### 4.1 常规题数据模块

文件：`assets/js/data/questions.js`

职责：

* 存放常规题数据
* 每题至少包含 `id`、`dimension`、`text`、`options`
* 仅保存静态数据，不写渲染逻辑

该模块服务于题目序列生成、测试页题目渲染和评分逻辑。  

### 4.2 特殊题数据模块

文件：`assets/js/data/special-questions.js`

职责：

* 存放固定补充题
* 存放隐藏饮酒题
* 每题至少包含 `id`、`special`、`kind`、`text`、`options`

该模块服务于固定补充题插入与隐藏题触发逻辑。  

### 4.3 维度元数据模块

文件：`assets/js/data/dimensions.js`

职责：

* 存放 15 个维度元数据
* 维护维度编码、名称、所属模型组

该模块服务于评分逻辑、维度说明与结果解析。  

### 4.4 常规结果数据模块

文件：`assets/js/data/result-patterns.js`

职责：

* 存放常规人格模式库
* 存放常规人格展示数据
* 提供匹配时使用的 `pattern`

该模块只保存静态源数据，不允许在运行时直接污染。`matchRate`、`dimensionSummary` 等运行时字段必须在结果解析阶段生成最终对象。  

### 4.5 特殊结果数据模块

文件：`assets/js/data/special-results.js`

职责：

* 存放 DRUNK
* 存放 HHHH
* 维持与常规结果兼容的主体结构
* 增加 `isSpecial`、`specialType`、`triggerRule` 等特殊字段

该模块服务于最终结果覆盖逻辑。  

### 4.6 静态内容模块

文件：`assets/js/data/static-content.js`

职责：

* 存放关于本镜像说明
* 存放作者的话
* 存放首页与结果页的非题库静态内容

该模块独立于人格结果数据，尤其作者的话不属于结果对象字段。  

### 4.7 外链配置模块

文件：`assets/js/config/links.js`

职责：

* 存放首页外链目标
* 存放 B 站优化版链接
* 存放 GitHub 查看入口等配置

该模块必须独立存在，不得将外链散写在多个渲染文件中。  

## 五、状态模块划分

### 5.1 状态总模块

文件：`assets/js/state/store.js`

职责：

* 维护唯一运行时状态对象
* 提供读取状态、更新状态、重置状态的方法
* 管理页面切换、答案写入、隐藏题插入、最终结果写入
* 不承担渲染职责

### 5.2 目标状态结构

目标状态对象如下： 

```js
const appState = {
  currentPage: 'home',
  currentQuestionSequence: [],
  currentVisibleQuestionTotal: 0,
  currentCompletedCount: 0,
  answersByQuestionId: {},
  hiddenQuestionInserted: false,
  dimensionScores: {},
  finalResult: null,
  shouldResetScroll: true
};
```

### 5.3 状态边界

状态模块只负责：

* 保存状态
* 更新状态
* 重置状态

状态模块不负责：

* 直接操作 DOM
* 拼接页面 HTML
* 直接写入样式
* 在数据文件中回写运行时字段

## 六、逻辑模块划分

### 6.1 题目流转逻辑模块

文件：`assets/js/logic/question-flow.js`

职责：

* 生成本轮题目序列
* 打乱常规题
* 插入固定补充题
* 按条件插入隐藏饮酒题
* 输出当前可见题目列表

该模块必须保证隐藏题插入后，提交状态、进度和可见题总数同步刷新。   

### 6.2 评分逻辑模块

文件：`assets/js/logic/scoring.js`

职责：

* 读取答案数值
* 汇总维度总分
* 计算 15 维 L / M / H

隐藏饮酒题不参与 15 维常规人格计算。  

### 6.3 常规匹配逻辑模块

文件：`assets/js/logic/matcher.js`

职责：

* 接收维度等级结果
* 遍历常规人格模式库
* 输出最佳常规结果候选与匹配度

该模块只输出候选结果，不直接决定最终页面结果。  

### 6.4 结果解析逻辑模块

文件：`assets/js/logic/result-resolver.js`

职责：

* 统一处理常规结果与特殊结果
* 按优先级判断 DRUNK / HHHH 是否覆盖常规结果
* 生成最终页面使用对象
* 在该阶段生成 `matchRate`、`dimensionSummary` 等运行时字段

该模块是运行时结果对象的唯一生成出口。  

## 七、渲染模块划分

### 7.1 首页渲染模块

文件：`assets/js/renderers/home-renderer.js`

职责：

* 渲染首页文案
* 渲染外链模块
* 渲染关于本镜像说明区
* 绑定开始测试入口

### 7.2 测试页渲染模块

文件：`assets/js/renderers/quiz-renderer.js`

职责：

* 渲染题目列表
* 渲染进度区
* 渲染底部提示文案
* 渲染提交按钮状态
* 处理隐藏题插入后的重新渲染

### 7.3 结果页渲染模块

文件：`assets/js/renderers/result-renderer.js`

职责：

* 渲染结果页顶部双区块
* 渲染海报图、人格代码、中文称呼、匹配度
* 渲染长段解读、15 维评分说明、友情提示
* 渲染作者的话折叠区
* 绑定重新测试与回到首页按钮

### 7.4 渲染边界

渲染模块只负责：

* 读取状态或静态数据
* 输出 DOM 结构
* 更新页面可视内容

渲染模块不负责：

* 定义静态数据
* 维护状态源
* 决定最终评分规则
* 修改目录与模块边界

## 八、样式模块划分

### 8.1 基础样式模块

文件：`assets/css/base.css`

职责：

* Reset
* 基础排版
* 颜色变量
* 间距变量
* 链接与基础元素默认样式

### 8.2 布局样式模块

文件：`assets/css/layout.css`

职责：

* 页面整体布局
* 主容器宽度
* 居中结构
* 区块间距
* 基础响应式布局

### 8.3 组件样式模块

文件：`assets/css/components.css`

职责：

* 按钮
* 卡片
* 进度条
* 题目项
* 选项块
* 折叠区
* 结果双区块
* 提示条等复用组件样式

### 8.4 页面样式模块

文件：`assets/css/pages.css`

职责：

* 首页页面级样式
* 测试页页面级样式
* 结果页页面级样式

### 8.5 样式边界

样式模块必须分层，不允许将所有样式堆入单一 CSS 文件。

## 九、资源模块划分

### 9.1 海报图资源模块

目录：`assets/images/posters/`

职责：

* 存放常规人格结果海报图
* 存放 DRUNK 海报图
* 存放 HHHH 海报图

结果海报图命名规则固定为 `result-人格代码.webp`，全部小写，与结果对象 `code` 建立稳定映射。 

### 9.2 图标资源模块

目录：`assets/images/icons/`

职责：

* 存放图标类资源

### 9.3 通用图片资源模块

目录：`assets/images/common/`

职责：

* 存放非结果海报的通用图片资源

## 十、当前尚未实现说明

当前代码尚未进入功能实现阶段，因此本文件描述的仍然主要是 **目标架构**。截至 Step 01，以下内容仍处于未实现状态：

1. CSS 四文件虽已创建，但样式拆分内容尚未落地。
2. `store.js` 状态对象尚未实现。
3. 首页、测试页、结果页渲染模块尚未实现。
4. 常规题、特殊题、维度、结果、静态内容数据内容尚未实现。
5. 题目流转、评分、匹配、结果解析逻辑尚未实现。
6. 返回首页、重新测试、滚动重置逻辑尚未实现。
7. GitHub Pages 部署准备尚未开始。

当前阶段的用途不是描述“已实现什么”，而是固定“后续必须按什么架构去实现”。后续如果目录、模块边界、页面骨架或文件职责发生变化，必须在代码执行后同步更新本文件。

## 十一、当前结论

当前项目的目标架构已经明确：

1. 单一 `index.html` 作为入口。
2. 首页、测试页、结果页通过多 section 组织。
3. 数据、状态、逻辑、渲染、样式、资源分层明确。
4. 所有实现均必须在纯前端技术边界内完成。
5. 后续开发必须严格按 `implementation-plan.md` 单步推进，不得跨步、不得堆文件、不得突破边界。 
