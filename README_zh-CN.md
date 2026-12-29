<div align="center">
  <img src="assets/motion.svg" width="100%" alt="Awesome Video Understanding">
  <h3>面向多模态大语言模型的视频理解资源导航</h3>
  <p><a href="README.md">English</a> · <a href="#快速导航">快速导航</a> · <a href="CONTRIBUTING.md">参与贡献</a></p>
</div>

本仓库配套综述论文 **Video Understanding in the Era of Multimodal Large Language Models**，按照论文的技术体系整理代表性 Video-LLM、训练数据、评测基准与未来方向。完整条目及论文、代码链接请查看[英文主页](README.md)。

| 论文原图 | PNG（600 DPI） | PDF |
|---|---|---|
| 图 1 · 发展时间线 | [PNG](assets/fig1-timeline.png) | [PDF](assets/fig1-timeline.pdf) |
| 图 2 · 技术分类 | [PNG](assets/fig2-taxonomy.png) | [PDF](assets/fig2-taxonomy.pdf) |
| 图 3 · 模型架构 | [PNG](assets/fig3-architecture.png) | [PDF](assets/fig3-architecture.pdf) |
| 图 4 · 对齐训练 | [PNG](assets/fig4-alignment.png) | [PDF](assets/fig4-alignment.pdf) |

**2026 年 12 月更新** · 新增 [10 篇下半年论文](README.md#2026)，涵盖时序定位、流式视频理解和长视频智能体。按年份查看 [2026](README.md#2026) · [2025](README.md#2025) · [2024](README.md#2024) · [2023](README.md#2023) · [2019–2022](README.md#foundations-20192022)。

## 快速导航

| 研究目标 | 建议阅读路线 | 代表工作 |
|---|---|---|
| 入门 Video-LLM | [发展里程碑](README.md#-milestones) → [帧编码](README.md#basic-encoding) → [多模态对齐](README.md#multimodal-alignment) | Video-LLaMA、VideoChat、LLaVA-Video |
| 长视频理解 | [压缩视觉 Token、扩展上下文](README.md#long-context-encoding) | LLaMA-VID、LongVU、LongVILA |
| 在长视频里寻找短暂事件 | [检索和视频智能体](README.md#retrieval-and-video-agents) | VideoAgent、VideoTree、VideoScout |
| 流式视频理解 | [增量编码与动态记忆](README.md#streaming-encoding) | Flash-VStream、StreamingVLM、StreamFlow |
| 模型训练 | [训练数据](README.md#-training-resources) → [训练策略](README.md#training-paradigms) | InternVideo、ShareGPT4Video、TPO |
| 系统评测 | [综合评测](README.md#-evaluation) → [按研究问题选基准](README.md#choosing-a-benchmark) | Video-MME、TGVMME、TRACE |

## 篮球什么时候触地？

![篮球在 0.40 秒触地。图中每三帧取一帧，恰好漏掉触地帧。离线回看可以找回它，直播时则只能使用已经到达的帧。](assets/evidence.svg)

- **均匀采样**只看到第 0.30 秒和第 0.60 秒的球都在空中，无法直接看到触地瞬间。
- **离线检索**可以回看这段间隔，找到第 0.40 秒的触地帧。可从 [VideoAgent](https://arxiv.org/abs/2403.10517) 和 [VideoTree](https://arxiv.org/abs/2405.19209) 入手，比较两种搜索策略。
- **实时理解**需要在第 0.40 秒做判断时排除未来帧。可用 [TRACE](https://arxiv.org/abs/2609.30670) 检查证据出现时间和模型响应时机。

## 技术框架

图 1 至图 4 均直接提取自论文 PDF。图 1 的时间线截至 2026 年第一季度，后续工作见[按年份更新的论文索引](README.md#2026)。

![图 2 从帧编码、多模态对齐、语言模型选择、训练数据和评测五个方面梳理 Video-LLM。](assets/fig2-taxonomy.png)

<details>
<summary>展开中文提纲，含仓库补充的检索与视频智能体</summary>

```text
Video-LLM
├── 帧编码
│   ├── 基础编码：图像编码器 / 视频原生编码器
│   ├── 长上下文：Token 压缩 / 关键帧 / 上下文扩展
│   └── 流式编码：增量处理 / 动态记忆
├── 多模态对齐
│   ├── Projection-based
│   └── Query-based
├── 检索与视频智能体
│   ├── 文本检索 / 关键帧搜索
│   └── 分层记忆 / 自适应浏览
├── 训练策略
│   ├── 预训练 / 指令微调 / 偏好对齐
│   └── Training-free
└── 评测
    ├── 综合与长视频
    └── 时序、流式与细粒度理解
```

</details>

## 论文信息

**题目：** Video Understanding in the Era of Multimodal Large Language Models<br>
**作者：** Yiming Zhong、Chang Nie、Yan Yang、Xiaoyu Liu、Caifeng Shan

*Machine Intelligence Research* · DOI `10.1007/s11633-026-1689-y`

## 参与贡献

欢迎通过 Issue 或 Pull Request 推荐高质量工作。新增条目需提供论文链接、官方代码或项目链接（如有），并用一句话说明该工作的代表性。具体要求见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可协议

本资源列表采用 [CC0 1.0](LICENSE)。收录的论文、插图、代码、模型和数据集仍遵循各自的原始许可协议。
