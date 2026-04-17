# progress.md

## 文档信息

* **文档标题**：SBTI 复刻项目进度文档
* **版本号**：v1.2
* **更新时间**：2026-04-17

## 当前项目阶段

当前项目处于 **Step 01 已完成，等待人工验收阶段**。
Step 01「项目骨架与目录初始化」已完成，项目目标目录结构已经按批准文档落地，当前等待人工确认后再进入下一步。

## 已完成事项

1. 已完成《product-requirements.md v1.1》，并明确项目目标、复刻边界、页面需求、功能需求、数据需求、交互需求、验收标准与开发基线。

2. 已完成《tech-stack.md v1.0》，并明确纯前端技术基线、目录结构、文件职责、状态管理、数据组织、渲染交互、样式拆分、资源管理与部署方案。

3. 已完成《implementation-plan.md v1.0》，并将后续开发拆解为可单步执行、单步测试、单步验收的 18 个 Step。

4. 已完成《AGENTS.md》，并明确 Codex 开工前必读文件、文档真源、执行纪律、项目边界、数据与运行时约束、文档维护纪律与输出风格。

5. 已完成《architecture.md》初始化更新，记录 Step 01 后的项目骨架已落地状态。

6. 已完成 Step 01：项目骨架与目录初始化，包括：

   * 创建根目录占位文件：`index.html`、`README.md`、`favicon.ico`
   * 保留现有正式文件：`AGENTS.md`、`memory-bank/product-requirements.md`、`memory-bank/tech-stack.md`、`memory-bank/implementation-plan.md`、`memory-bank/progress.md`、`memory-bank/architecture.md`
   * 创建 `assets/css/`、`assets/js/`、`assets/images/` 及其批准子目录
   * 创建批准结构中的 CSS、JS 模块空文件占位

7. 已明确项目执行约束：

   * 一次只执行一个 Step
   * 未经人工验收不得进入下一步
   * 每步完成后必须更新 `progress.md`
   * 若结构变化必须更新 `architecture.md`
   * 不允许跨步提前实现未来功能
   * 不允许把逻辑堆入单文件

8. 已明确当前项目技术边界：

   * 纯前端 HTML + CSS + JavaScript
   * 无后端
   * 无数据库
   * GitHub Pages 部署
   * 不引入 React、Vue、Node 后端、构建型框架

## 当前待执行事项

1. 对 Step 01 进行人工验收。
2. 在人工验收通过后进入 Step 02：`index.html` 三页面 section 骨架。
3. 继续保持单步执行，不跨步提前实现页面内容、状态对象或业务逻辑。

## 下一步动作

1. 等待人工确认 Step 01 已通过。
2. 通过后执行 Step 02：只搭建 `index.html` 三页面 section 骨架与挂载点。
3. Step 02 完成后继续回写本文件。

## 当前风险与注意事项

1. 现阶段仅完成骨架初始化，`index.html`、CSS、JS 模块仍为空占位，不能误判为页面骨架、状态管理或数据逻辑已实现。
2. `product-requirements.md`、`tech-stack.md`、`implementation-plan.md` 三者已经形成稳定约束，后续执行不得擅自修改页面结构、题量逻辑、隐藏题逻辑、结果结构与复刻边界。
3. 下一步最主要风险是跨入 Step 02 之外的内容，例如顺手写页面内容、状态对象、数据结构或样式细节。必须严格禁止。
4. `result-patterns.js` 源数据对象不得在运行时被直接污染；`matchRate`、`dimensionSummary` 等运行时字段必须在结果解析阶段生成最终对象。该约束需要从后续实现开始持续提醒。
5. 字段命名必须从后续实现开始即保持统一，尤其不得出现 `friendshipTip` / `friendlyTip` 混用。
6. 隐藏题插入后，提交状态、进度、可见题总数必须同步刷新；测试中途返回首页后，再次开始测试必须按新一轮启动。这两项规则属于后续逻辑实现中的重点高风险点。

## 当前结论

Step 01 已完成，项目骨架与目录初始化已落地，且未超出批准结构范围。
当前下一步不是直接继续开发，而是先等待人工验收 Step 01；验收通过后再进入 Step 02。
