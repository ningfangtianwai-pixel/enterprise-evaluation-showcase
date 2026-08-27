<div align="center">

**MANNY · PRODUCT CASE 02 / 03**

# Enterprise Evaluation

### 企业数字资产智能评估系统

把分散的企业经营与数字资产数据，转化为可解释、可复查、带风险边界的结构化评估结果。

[![Showcase](https://img.shields.io/badge/repository-product_showcase-b6ff3b?style=flat-square)](#仓库说明)
[![Data Contract](https://img.shields.io/badge/data_contract-176_fields-0f766e?style=flat-square)](#可核验结构)
[![Validation](https://img.shields.io/github/actions/workflow/status/ningfangtianwai-pixel/enterprise-evaluation-showcase/validate.yml?branch=main&style=flat-square&label=showcase)](https://github.com/ningfangtianwai-pixel/enterprise-evaluation-showcase/actions/workflows/validate.yml)

[产品案例](https://ningfangtianwai-pixel.github.io/#/project/enterprise-evaluation) · [交互 Demo](https://ningfangtianwai-pixel.github.io/#/demo/enterprise-evaluation) · [证据口径](./docs/EVIDENCE.md)

</div>

![企业数字资产评估结果总览](./assets/overview.png)

## 产品结果

| 176 | 75 / 78 / 23 | 5 | 8 |
| ---: | ---: | ---: | ---: |
| 数据契约字段 | 原始 / 派生 / 评估字段 | 加权评分模块 | 独立全局风险闸门 |

## 解决什么问题

企业工商、财税、知识产权、品牌、平台资产和经营信息来自不同渠道，字段口径与缺失程度不一致。仅依赖一个综合分数，容易让持续经营、审计意见、重大债务、流动性或法律风险被平均值掩盖。

这个系统将数据采集、标准化、派生计算、规则评分和风险判断拆成独立层，使评估结果能够回答三个问题：使用了什么数据、如何得到结论、哪些风险不能被总分抵消。

## 可核验结构

当前公开证据对应：

- **字段字典 v0.2**：176 个字段，由 75 个 RAW、78 个 DERIVED、23 个 ASSESSMENT 字段组成。
- **评分规则 v0.2.1**：5 个加权模块、23 项评估规则。
- **风险边界**：8 个独立全局风险闸门，不依赖综合分数触发。
- **结果链路**：数据输入 → 字段标准化 → 派生计算 → 模块评分 → 风险识别 → 改进建议。

![评分规则与风险闸门](./assets/rules.png)

## 我的角色

**AI 产品设计与全栈 MVP 实现**

- 从企业数字化经营问题出发，设计指标体系、字段字典与结果结构。
- 拆分 RAW、DERIVED、ASSESSMENT 三层数据契约，定义字段来源、计算关系与缺失处理。
- 设计 5 个评分模块、23 项评估规则和 8 个全局风险闸门。
- 规划工商、知识产权、财税和企业经营等外部数据接口，用于信息补全与交叉验证。
- 负责产品原型、系统架构、结果报告和前后端 MVP，并使用 AI 编程工具辅助迭代。

## 系统架构

![企业评估系统架构](./docs/architecture.svg)

[查看数据分层、评分通道与风险边界 →](./docs/ARCHITECTURE.md)

## 关键产品决策

1. **总分不是唯一结论**：重大风险必须通过独立闸门呈现，不能被其他模块高分抵消。
2. **区分事实、派生和判断**：原始字段、计算字段和评估结果分别定义，降低数据来源与业务结论混淆。
3. **缺失不是零分**：关键字段缺失需要单独标记，避免把“未知”误判为“表现差”。
4. **规则先于生成**：确定性评分与风险判断使用版本化规则；LLM 更适合材料抽取、结果解释和建议表达。
5. **输出可追溯**：每项结果应能回到字段、公式、规则版本和证据来源。

## 仓库说明

这是一个经过脱敏的 **Product Showcase Repository**，用于公开产品设计、结构化规则、匿名截图和验证口径，不是客户数据仓库或生产源码镜像。

在线 Demo 使用匿名示例企业和示例分数，不请求真实企业接口，也不代表对任何真实企业的评级、征信或投资建议。

本仓库不包含：

- 企业授权数据、客户材料、API Key 或本地数据库。
- 付费数据接口返回内容或未经授权的数据样本。
- 对真实企业的评分、风险结论或改进报告。

## 继续了解

- [证据口径、版本和公开边界](./docs/EVIDENCE.md)
- [在线交互 Demo](https://ningfangtianwai-pixel.github.io/#/demo/enterprise-evaluation)
- [完整产品案例](https://ningfangtianwai-pixel.github.io/#/project/enterprise-evaluation)

---

<div align="center">
  <a href="https://github.com/ningfangtianwai-pixel/talentflow-showcase">01 TalentFlow</a> ·
  <a href="https://github.com/ningfangtianwai-pixel/enterprise-evaluation-showcase"><strong>02 Enterprise Evaluation</strong></a> ·
  <a href="https://github.com/ningfangtianwai-pixel/project-d-desktop">03 Project D</a>
  <br/><br/>
  <strong>Built by Manny — AI products for real work.</strong>
</div>
