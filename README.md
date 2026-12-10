<div align="center">
  <img src="./assets/banner.svg" width="100%" alt="沐子炫 · Zixuan Mu" />
  <img src="./assets/typing.svg?v=2" width="100%" alt="Software Engineering @ ECNU · RDMA Datacenter Networks · Industrial Software · AI-Assisted Delivery" />
</div>

## 关于我

华东师范大学软件工程学院 **软件工程本硕**（硕士阶段为专业硕士）。做的东西横跨软件工程、工业系统和教学三块，
共同点是：**把真实场景里的问题拆清楚，定义边界，然后交付出去**。

工程上，我参与过企业内部工具、安全培训平台前端、C#/WPF 的工业精密测量控制软件，
也主导过一个把桌面端选型报价系统搬到微信小程序的完整交付——那一次我负责业务方向、需求边界和验收，代码实现由 Codex 辅助完成。

科研上，我参与 RDMA 数据中心网络的 **FASC** 研究（APNOMS 2026）；
教学上，我持有高中教师资格证，长期带初高中数学、物理、化学，也在 B 站做大学课程讲解和数理科普。

## 现在在做什么

- **研究**：RDMA 数据中心交换机的共享语义协调——让拥塞标记和调度共享同一份流状态，而不是各维护一套
- **交付**：用 AI 编码工具推进业务系统落地，重点在需求拆解、约束定义和验收，而不是"生成完就算完成"
- **教学**：初高中数理化一对一与小班，课程内容创作

## 技术栈

<img src="./assets/stack.svg" width="100%" alt="技术栈：C#/.NET、ASP.NET Core、WPF、Vue 3、uni-app、TypeScript、Pinia、Entity Framework、OpenCV、NS-3.39、SQLite、Python、Java/Kotlin、Git/Nginx、Codex/Agent" />

## 代表性项目

| 项目 | 我的角色 | 技术 |
|---|---|---|
| **工业精密测量控制软件** v2.0 | 开发（多传感器测量与运动控制） | C# · WPF · .NET · EF · OpenCV · 多线程<br>SpiiPlus 运动控制器 / 激光传感器 / 光栅测微仪 |
| **液压软管选型报价小程序** | 需求与交付主导，Codex 辅助实现 | uni-app · Vue 3 · TypeScript · Pinia<br>ASP.NET Core 8 · SQLite · Nginx · 微信登录 + 邀请码 |
| **企业安全意识培训平台**（前端） | 前端开发 | Vue |
| **航空制造企业内部效率工具** | 参与开发 | 文档转换 · 企业地图 |

几个项目里我最在意的不是"功能跑通"，而是**业务口径不变**：比如报价迁移时，原有的报价公式、税率、折扣计算顺序和舍入行为必须原样保留。

## 科研

**FASC — Reusable Semantic Coordination for RDMA Datacenter Switches** · APNOMS 2026 · Best Poster

数据中心网络里，拥塞标记和包调度通常各跑一套控制路径，却都要观察入队、出队、队列占用和流生命周期。
FASC 的做法是在交换机本地维护一个**可复用的语义层**，统一记账流进度 `S_f = s_f + q_f`、流可归因的排队压力 `q_f` 和端口竞争 `N_p`，
再把这份状态分别喂给两个策略：流感知的 ECN 标记（FAECN）和流感知的优先级调度（FAPS）。

在 NS-3.39 上（WebSearch 与 FB Hadoop 两类流量，20–80% offered load，五个随机种子）：

- FAECN+FAPS 相对 RED+FIFO，短流平均 FCT 降低 **10.23%–58.23%**（在所测配置中）
- 匹配的 80% load trace 下，共享状态与独立状态的决策一致；状态更新次数减半，峰值估计内存降低 **37.0%**

需要说清楚的边界：这是**仿真评估**，不是真实交换机硬件实现；内存是逻辑层面的估计，不是 ASIC SRAM 实测。
后续工作指向可编程交换机或 ASIC 原型映射。

此外还有 AI Agent 创新创业项目（校内二等奖），以及航空电子系统威胁建模（DO-326A/DO-356A 映射）方向的研究方案工作。

## 教学与科普

- 初高中数学、物理、化学，一对一与机构小班；熟悉上海本地教材与考试节奏
- 方法：先判断基础再设计路径，重视知识结构与题型方法，把复杂过程拆开讲，按阶段反馈调整
- B 站大学课程讲解与数理科普，累计播放 **30 万+**

> 教过一个艺考生，一个半学期数学从 60 到高考 92；也带过两名高三学生从 50 多到 100 和 109。
> 这类工作的本质和写文档、做系统一样：先搞清楚对方现在缺什么。

## 数据

<img src="./assets/stats.svg" width="100%" alt="GitHub 数据：仓库数、语言分布与年度贡献" />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/snake-dark.svg">
  <img alt="贡献蛇" src="./assets/snake.svg" width="100%">
</picture>

## 联系

- GitHub：[@ZixuanMu](https://github.com/ZixuanMu)
- 合作方向：工业软件与设备集成、业务系统移动化、AI 辅助交付流程、网络系统研究、数理化教学

<!--
  维护备注（不渲染）：
  1. 邮箱 / B 站 / 个人主页想放出来的话，加在「联系」里；不建议公开手机号。
  2. 企业经营范围敏感的话，把「航空制造企业内部效率工具」改成更中性的描述。
  3. 头图、打字动画、技术栈由 tools/gen-assets.mjs 生成；数据卡片和贡献蛇由
     .github/workflows/refresh-assets.yml 每天自动刷新。
-->
