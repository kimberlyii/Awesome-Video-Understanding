<div align="center">
  <img src="assets/github.png" width="100%" alt="Awesome Video Understanding">
  <br><br>
  <p>
    <a href="https://awesome.re"><img src="https://awesome.re/badge-flat2.svg" alt="Awesome"></a>
    <a href="PAPERS.md"><img src="https://img.shields.io/badge/papers-119-5555cc?style=flat-square" alt="119 papers"></a>
    <a href="PAPERS.md#2026"><img src="https://img.shields.io/badge/updated-2026--12-087ea4?style=flat-square" alt="Updated December 2026"></a>
  </p>
  <p><a href="https://kimberlyii.github.io/Awesome-Video-Understanding/?lang=zh"><strong>在线检索 ↗</strong></a> · <a href="#快速导航"><strong>导读</strong></a> · <a href="PAPERS.md"><strong>论文</strong></a> · <a href="#综述原图"><strong>原图</strong></a> · <a href="#如何选择评测基准"><strong>评测</strong></a> · <a href="README.md"><strong>English</strong></a></p>
</div>

本仓库是综述 **[Video Understanding in the Era of Multimodal Large Language Models](#论文信息)** 的配套资源，按研究问题整理视频大语言模型、训练数据与评测基准。

## 近期论文

- **[TEMPURA](https://arxiv.org/abs/2612.11552)** 将视觉编码器中间层的特征传给语言模型，研究如何保留动作先后顺序等时序信息。
- **[TGVMME](https://arxiv.org/abs/2612.04859)** 要求模型同时答对问题并定位视频片段，用来判断模型是否找到了画面依据。
- **[EOV-Bench](https://arxiv.org/abs/2611.38004)** 在直播过程中改变提问的延迟时间，观察模型能否用早先的事件解释当前画面。

**[全部](PAPERS.md)** · [2026](PAPERS.md#2026) · [2025](PAPERS.md#2025) · [2024](PAPERS.md#2024) · [2023](PAPERS.md#2023) · [2019–2022](PAPERS.md#foundations-20192022)

## 快速导航

| 研究问题 | 代表论文 |
|---|---|
| 从[早期模型](README.md#-milestones)看，视频如何[编码成视觉特征](README.md#basic-encoding)？ | [Video-LLaMA](https://arxiv.org/abs/2306.02858) · [LLaVA-Video](https://arxiv.org/abs/2410.02713) |
| 长视频如何[压缩视觉 Token 并保留关键信息](README.md#long-context-encoding)？ | [LLaMA-VID](https://arxiv.org/abs/2311.17043) · [LongVU](https://arxiv.org/abs/2410.17434) |
| 智能体如何[从长视频中找到短暂事件](README.md#retrieval-and-video-agents)？ | [VideoAgent](https://arxiv.org/abs/2403.10517) · [VideoTree](https://arxiv.org/abs/2405.19209) |
| [直播助手](README.md#streaming-encoding)需要记住什么？[何时回应](README.md#choosing-a-benchmark)？ | [StreamingVLM](https://arxiv.org/abs/2510.09608) · [TRACE](https://arxiv.org/abs/2609.30670) |
| [指令数据](README.md#instruction-and-preference-data)和[对齐训练](README.md#alignment-tuning)如何影响回答？ | [ShareGPT4Video](https://arxiv.org/abs/2406.04325) · [TPO](https://arxiv.org/abs/2501.13919) |
| 哪些[评测基准](README.md#general-and-long-video-understanding)能检验[证据和时机](README.md#choosing-a-benchmark)？ | [Video-MME](https://arxiv.org/abs/2405.21075) · [TGVMME](https://arxiv.org/abs/2612.04859) |

## 如何选择评测基准

| 想验证的问题 | 推荐基准 | 比较方法 |
|---|---|---|
| 答对问题时，模型能指出对应片段吗？ | [TGVMME](https://arxiv.org/abs/2612.04859) | 固定采样帧率，分别统计答对问题、答对且定位正确的比例。 |
| 直播助手是否在合适的时刻回答？ | [TRACE](https://arxiv.org/abs/2609.30670) | 记录证据首次出现的时刻和模型回应的时刻。 |
| 模型能记住多久以前发生的事？ | [EOV-Bench](https://arxiv.org/abs/2611.38004) | 改变事件与提问的时间间隔，比较不同延迟下的表现。 |
| 持续交互一小时后，模型还能跟上吗？ | [StreamArena](https://arxiv.org/abs/2608.05703) | 与只保留最近几帧的模型对比，同时跟踪内存占用。 |

<details>
<summary>示例 · 每三帧取一帧，为什么会错过篮球触地的瞬间？</summary>

![篮球在 0.40 秒触地。图中每三帧取一帧，恰好漏掉触地帧。离线回看可以找回它，直播时则只能使用已经到达的帧。](assets/evidence.svg)

- **均匀采样**只看到第 0.30 秒和第 0.60 秒的球都在空中，无法直接看到触地瞬间。
- **离线检索**可以回看这段间隔，找到第 0.40 秒的触地帧。可从 [VideoAgent](https://arxiv.org/abs/2403.10517) 和 [VideoTree](https://arxiv.org/abs/2405.19209) 入手，比较两种搜索策略。
- **实时理解**需要在第 0.40 秒做判断时排除未来帧。可用 [TRACE](https://arxiv.org/abs/2609.30670) 检查证据出现时间和模型响应时机。

</details>

## 综述原图

点击缩略图查看论文原图（600 DPI），也可以单独下载 PDF。图 1 的时间线截至 2026 年第一季度，后续研究见[论文索引](PAPERS.md#2026)。

<table>
  <tr>
    <td align="center" width="50%" valign="middle">
      <a href="assets/fig1-timeline.png"><img src="assets/fig1-timeline.png" width="70%" alt="图 1 · 发展时间线"></a><br>
      <strong>图 1 · 发展时间线</strong><br>
      <a href="assets/fig1-timeline.png">PNG</a> · <a href="assets/fig1-timeline.pdf">PDF</a>
    </td>
    <td align="center" width="50%" valign="middle">
      <a href="assets/fig2-taxonomy.png"><img src="assets/fig2-taxonomy.png" width="50%" alt="图 2 · 技术分类"></a><br>
      <strong>图 2 · 技术分类</strong><br>
      <a href="assets/fig2-taxonomy.png">PNG</a> · <a href="assets/fig2-taxonomy.pdf">PDF</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%" valign="middle">
      <a href="assets/fig3-architecture.png"><img src="assets/fig3-architecture.png" width="94%" alt="图 3 · 模型架构"></a><br>
      <strong>图 3 · 模型架构</strong><br>
      <a href="assets/fig3-architecture.png">PNG</a> · <a href="assets/fig3-architecture.pdf">PDF</a>
    </td>
    <td align="center" width="50%" valign="middle">
      <a href="assets/fig4-alignment.png"><img src="assets/fig4-alignment.png" width="94%" alt="图 4 · 对齐训练"></a><br>
      <strong>图 4 · 对齐训练</strong><br>
      <a href="assets/fig4-alignment.png">PNG</a> · <a href="assets/fig4-alignment.pdf">PDF</a>
    </td>
  </tr>
</table>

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

**Video Understanding in the Era of Multimodal Large Language Models**<br>
Yiming Zhong、Chang Nie、Yan Yang、Xiaoyu Liu、Caifeng Shan<br>
*Machine Intelligence Research* · DOI `10.1007/s11633-026-1689-y`

## 参与贡献

欢迎[推荐论文、模型或数据集](https://github.com/kimberlyii/Awesome-Video-Understanding/issues/new?template=add-resource.yml)，也可以直接提交 Pull Request。新增条目需提供论文链接、官方代码或项目链接（如有），并用一句话说明该工作的代表性。具体要求见 [CONTRIBUTING.md](CONTRIBUTING.md)。

## 许可协议

本资源列表采用 [CC0 1.0](LICENSE)。收录的论文、插图、代码、模型和数据集仍遵循各自的原始许可协议。
