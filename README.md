<div align="center">
  <img src="assets/github.png" width="100%" alt="Awesome Video Understanding">
  <br><br>
  <p>
    <a href="https://awesome.re"><img src="https://awesome.re/badge-flat2.svg" alt="Awesome"></a>
    <a href="PAPERS.md"><img src="https://img.shields.io/badge/papers-119-5555cc?style=flat-square" alt="119 papers"></a>
    <a href="PAPERS.md#2026"><img src="https://img.shields.io/badge/updated-2026--12-087ea4?style=flat-square" alt="Updated December 2026"></a>
  </p>
  <p><a href="https://kimberlyii.github.io/Awesome-Video-Understanding/"><strong>Search library ↗</strong></a> · <a href="PAPERS.md"><strong>Papers</strong></a> · <a href="#-survey"><strong>Figures</strong></a> · <a href="#-video-llms"><strong>Models</strong></a> · <a href="#-training-resources"><strong>Training</strong></a> · <a href="#-evaluation"><strong>Benchmarks</strong></a> · <a href="CONTRIBUTING.md"><strong>Contribute</strong></a> · <a href="README_zh-CN.md"><strong>简体中文</strong></a></p>
</div>

Explore the models, training data and benchmarks behind our survey **[Video Understanding in the Era of Multimodal Large Language Models](#-survey)** in *Machine Intelligence Research*.

## 🔥 Latest papers

- **[TEMPURA](https://arxiv.org/abs/2612.11552)** passes intermediate visual features to the language model to preserve motion cues.
- **[TGVMME](https://arxiv.org/abs/2612.04859)** checks whether a correct answer comes with the right video timestamps.
- **[EOV-Bench](https://arxiv.org/abs/2611.38004)** tests how long a streaming model remembers an event by delaying the question.

**[All](PAPERS.md)** · [2026](PAPERS.md#2026) · [2025](PAPERS.md#2025) · [2024](PAPERS.md#2024) · [2023](PAPERS.md#2023) · [2019–2022](PAPERS.md#foundations-20192022)

## 🧭 Start here

| Research question | Read first |
|---|---|
| How did [video models](#-milestones) learn to [encode frames](#basic-encoding)? | [Video-LLaMA](https://arxiv.org/abs/2306.02858) · [LLaVA-Video](https://arxiv.org/abs/2410.02713) |
| How do models [fit longer videos into memory](#long-context-encoding)? | [LLaMA-VID](https://arxiv.org/abs/2311.17043) · [LongVU](https://arxiv.org/abs/2410.17434) |
| How can an agent [find a brief event](#retrieval-and-video-agents)? | [VideoAgent](https://arxiv.org/abs/2403.10517) · [VideoTree](https://arxiv.org/abs/2405.19209) |
| What should a [live model](#streaming-encoding) remember, and [when should it respond](#choosing-a-benchmark)? | [StreamingVLM](https://arxiv.org/abs/2510.09608) · [TRACE](https://arxiv.org/abs/2609.30670) |
| How do [instruction data](#instruction-and-preference-data) and [alignment](#alignment-tuning) shape answers? | [ShareGPT4Video](https://arxiv.org/abs/2406.04325) · [TPO](https://arxiv.org/abs/2501.13919) |
| Which [benchmarks](#general-and-long-video-understanding) check [evidence and timing](#choosing-a-benchmark)? | [Video-MME](https://arxiv.org/abs/2405.21075) · [TGVMME](https://arxiv.org/abs/2612.04859) |

📄 Paper　 💻 Code　 🤗 Model or data　 🌐 Project　 ·　 [Open challenges](#-challenges-and-frontiers)

## 📝 Survey

**Video Understanding in the Era of Multimodal Large Language Models**<br>
Yiming Zhong · Chang Nie · Yan Yang · Xiaoyu Liu · Caifeng Shan<br>
*Machine Intelligence Research* · DOI `10.1007/s11633-026-1689-y`

The survey compares how models encode frames, align visual features with text and choose a language backbone. Select a figure to open the original at 600 DPI, or use its PDF for a closer look.

<table>
  <tr>
    <td align="center" width="50%" valign="middle">
      <a href="assets/fig1-timeline.png"><img src="assets/fig1-timeline.png" width="70%" alt="Fig. 1 · Timeline"></a><br>
      <strong>Fig. 1 · Timeline</strong><br>
      <a href="assets/fig1-timeline.png">PNG</a> · <a href="assets/fig1-timeline.pdf">PDF</a>
    </td>
    <td align="center" width="50%" valign="middle">
      <a href="assets/fig2-taxonomy.png"><img src="assets/fig2-taxonomy.png" width="50%" alt="Fig. 2 · Taxonomy"></a><br>
      <strong>Fig. 2 · Taxonomy</strong><br>
      <a href="assets/fig2-taxonomy.png">PNG</a> · <a href="assets/fig2-taxonomy.pdf">PDF</a>
    </td>
  </tr>
  <tr>
    <td align="center" width="50%" valign="middle">
      <a href="assets/fig3-architecture.png"><img src="assets/fig3-architecture.png" width="94%" alt="Fig. 3 · Model architecture"></a><br>
      <strong>Fig. 3 · Model architecture</strong><br>
      <a href="assets/fig3-architecture.png">PNG</a> · <a href="assets/fig3-architecture.pdf">PDF</a>
    </td>
    <td align="center" width="50%" valign="middle">
      <a href="assets/fig4-alignment.png"><img src="assets/fig4-alignment.png" width="94%" alt="Fig. 4 · Alignment tuning"></a><br>
      <strong>Fig. 4 · Alignment tuning</strong><br>
      <a href="assets/fig4-alignment.png">PNG</a> · <a href="assets/fig4-alignment.pdf">PDF</a>
    </td>
  </tr>
</table>

## 🕰 Milestones

[Figure 1](assets/fig1-timeline.pdf) tracks model releases from 2024 through Q1 2026. These six papers trace how video pre-training evolved into instruction tuning and audio-visual dialogue.

| Work | Contribution |
|---|---|
| [Video-SALMONN 2](https://arxiv.org/abs/2506.15220)<br>2025 | Strengthens fine-grained audio-visual understanding using caption-enhanced training. |
| [LLaVA-Video](https://arxiv.org/abs/2410.02713) [💻](https://github.com/LLaVA-VL/LLaVA-NeXT)<br>2024 | Scales video instruction tuning with synthetic video data. |
| [LLaMA-VID](https://arxiv.org/abs/2311.17043) [💻](https://github.com/dvlab-research/LLaMA-VID)<br>2023 | Compresses each frame into two tokens for efficient long-video processing. |
| [Video-LLaMA](https://arxiv.org/abs/2306.02858) [💻](https://github.com/DAMO-NLP-SG/Video-LLaMA)<br>2023 | Aligns visual and audio streams with an instruction-tuned language model. |
| [VideoChat](https://arxiv.org/abs/2305.06355) [💻](https://github.com/OpenGVLab/Ask-Anything)<br>2023 | Introduces a chat-centric framework for video understanding. |
| [InternVideo](https://arxiv.org/abs/2212.03191) [💻](https://github.com/OpenGVLab/InternVideo)<br>2022 | Establishes a general video foundation model through generative and discriminative learning. |

## 🎬 Video-LLMs

[Figure 3](assets/fig3-architecture.pdf) follows the path from frames and audio through an encoder and adapter to the language model. The sections below compare what different designs keep, compress or retrieve.

### Basic encoding

> Encode sampled frames independently with an image encoder, or model motion directly with a video-native encoder.

- **CLIP** — The standard image-text aligned visual backbone behind many early Video-LLMs. [📄](https://arxiv.org/abs/2103.00020) [💻](https://github.com/openai/CLIP)
- **SigLIP** — Replaces softmax contrastive learning with a sigmoid loss and scales efficiently. [📄](https://arxiv.org/abs/2303.15343) [💻](https://github.com/google-research/big_vision)
- **InternVideo** — A video-native encoder that explicitly models temporal dynamics. [📄](https://arxiv.org/abs/2212.03191) [💻](https://github.com/OpenGVLab/InternVideo)
- **InternVideo2** — Scales video foundation learning through masked token reconstruction and cross-modal contrastive objectives. [📄](https://arxiv.org/abs/2403.15377) [💻](https://github.com/OpenGVLab/InternVideo2)

### Long-context encoding

| Method | How it works |
|---|---|
| [PLLaVA](https://arxiv.org/abs/2404.16994) [💻](https://github.com/magic-research/PLLaVA) | **Token pooling** · Adaptive spatial pooling preserves temporal order while reducing visual tokens. |
| [LLaMA-VID](https://arxiv.org/abs/2311.17043) [💻](https://github.com/dvlab-research/LLaMA-VID) | **Token abstraction** · Represents one frame with a context token and a content token. |
| [MovieChat](https://arxiv.org/abs/2307.16449) [💻](https://github.com/rese1f/MovieChat) | **Memory** · Uses short- and long-term memory to process videos beyond the context window. |
| [LongVU](https://arxiv.org/abs/2410.17434) [💻](https://github.com/Vision-CAIR/LongVU) | **Adaptive compression** · Removes redundant frames and preserves query-relevant detail at higher fidelity. |
| [LongVA](https://arxiv.org/abs/2406.16852) [💻](https://github.com/EvolvingLMMs-Lab/LongVA) | **Context transfer** · Transfers text-only long-context ability to video without long-video training. |
| [LongVILA](https://arxiv.org/abs/2408.10188) [💻](https://github.com/NVlabs/VILA) | **Sequence parallelism** · Extends VILA to thousands of frames through staged training and distributed systems. |

### Retrieval and video agents

<details>
<summary>Example · How can a model miss a bounce between two frames?</summary>

![A basketball touches the court at 0.40 s. Sparse sampling misses it, a second pass recovers it, and a live model cannot use later frames.](assets/evidence.svg)

In this example, the ball is in the air at both 0.30 s and 0.60 s. A second pass reveals contact at 0.40 s. A live assistant has a different constraint at 0.40 s — the rebound has yet to happen.

</details>

| Strategy | How does the system find evidence? | Read |
|---|---|---|
| Retrieve text | Search speech, on-screen text and object descriptions for clues. | [Video-RAG](https://arxiv.org/abs/2411.13093) |
| Request more frames | Let an LLM inspect initial observations and decide what to retrieve next. | [VideoAgent](https://arxiv.org/abs/2403.10517) |
| Explore a hierarchy | Expand promising branches of a video tree or refine stored details for each query. | [VideoTree](https://arxiv.org/abs/2405.19209) · [VideoTapestry](https://arxiv.org/abs/2610.06672) |
| Adjust viewing speed | Decide how quickly to scan and what to keep as the video unfolds. | [VideoScout](https://arxiv.org/abs/2609.15606) |

For a controlled comparison, count frames used to build the index as well as those retrieved at query time. If several moments support one answer, [TimeLens2](https://arxiv.org/abs/2607.17423) shows how to predict multiple intervals. Report localization accuracy alongside answer accuracy.

### Streaming encoding

- **Flash-VStream** — Maintains a compact spatiotemporal memory for real-time video dialogue. [📄](https://arxiv.org/abs/2406.08085) [💻](https://github.com/IVGSZ/Flash-VStream)
- **StreamChat** — Updates visual context as the video continues during a conversation. [📄](https://arxiv.org/abs/2412.08646)
- **StreamingVLM** — Limits attention to a compact cache for continuous video inference. [📄](https://arxiv.org/abs/2510.09608) [💻](https://github.com/mit-han-lab/streaming-vlm)
- **VideoChat-Online** — Uses hierarchical memory to retain information from earlier frames. [📄](https://arxiv.org/abs/2501.00584)
- **StreamFlow** — Retrieves past visual details on demand under a bounded memory budget. [📄](https://arxiv.org/abs/2608.10949)

### Multimodal alignment

| Method | Trade-off |
|---|---|
| **Projection-based**<br>LLaVA-NeXT-Video, Qwen2-VL, InternVL | A lightweight projector keeps training simple, but longer clips need more tokens. |
| **Query-based**<br>BLIP-2, Video-LLaMA, VideoChat, TimeChat | Learned queries limit token count but can lose fine spatial detail. |
| **Audio-visual**<br>video-SALMONN, Video-LLaMA 2 | Speech and sound supply extra cues. Matching them to the right frames remains difficult. |

- **BLIP-2** — Introduces Q-Former, the canonical learnable-query alignment module. [📄](https://arxiv.org/abs/2301.12597) [💻](https://github.com/salesforce/LAVIS)
- **TimeChat** — Uses a sliding video Q-Former for timestamp-aware long-video understanding. [📄](https://arxiv.org/abs/2312.02051) [💻](https://github.com/RenShuhuai-Andy/TimeChat)
- **Qwen2-VL** — Provides dynamic-resolution visual tokenization and multimodal rotary position encoding. [📄](https://arxiv.org/abs/2409.12191) [💻](https://github.com/QwenLM/Qwen2-VL)

## 🧪 Training resources

### Pre-training datasets

| Dataset | Training signal |
|---|---|
| [WebVid-2M](https://arxiv.org/abs/2104.00650) [🤗](https://huggingface.co/datasets/TempoFunk/webvid-10M) | Video–text · Web captions. The linked data mirror covers WebVid-10M. |
| [HowTo100M](https://arxiv.org/abs/1906.03327) [🌐](https://www.di.ens.fr/willow/research/howto100m/) | Video–speech · Instructional videos with narrated text |
| [InternVid](https://arxiv.org/abs/2307.06942) [💻](https://github.com/OpenGVLab/InternVideo) | Video–text · Large, diverse video-text pre-training corpus |
| [Panda-70M](https://arxiv.org/abs/2402.19479) [🌐](https://snap-research.github.io/Panda-70M/) | Video–text · High-quality captions generated at web scale |

### Instruction and preference data

- **VideoInstruct-100K** — Video instruction data introduced with VideoChatGPT. [📄](https://arxiv.org/abs/2306.05424) [💻](https://github.com/mbzuai-oryx/Video-ChatGPT)
- **ShareGPT4Video** — Detailed video captions and instruction data generated with an efficient captioner. [📄](https://arxiv.org/abs/2406.04325) [💻](https://github.com/ShareGPT4Omni/ShareGPT4Video)
- **LLaVA-Video-178K** — Synthetic instruction data covering open-ended video understanding tasks. [📄](https://arxiv.org/abs/2410.02713) [🤗](https://huggingface.co/datasets/lmms-lab/LLaVA-Video-178K)
- **Temporal Preference Optimization (TPO)** — Uses preference pairs to teach models which time intervals support a response. [📄](https://arxiv.org/abs/2501.13919) [💻](https://github.com/ruili33/TPO)

### Training paradigms

- **Pre-training** — Learn general visual and temporal representations from large-scale paired data.
- **Instruction tuning** — Convert perception into conversational, question-answering, captioning, and grounding capabilities.
- **Preference alignment** — Use DPO, RLAIF, PPO, or GRPO to improve helpfulness, reasoning, and faithfulness.
- **Training-free systems** — Compose frozen encoders, captioners, retrievers, memories, and LLM agents at inference time.

#### Alignment tuning

In [Figure 4](assets/fig4-alignment.pdf), PPO uses a value model to estimate advantages, DPO learns from preferred and rejected responses, and GRPO compares rewards within a group. The reference policy supplies a Kullback–Leibler (KL) penalty to limit drift. The timeline shows selected DPO and GRPO systems from the first half of 2025.

## 📊 Evaluation

### Choosing a benchmark

| Benchmark | What to test |
|---|---|
| [TGVMME](https://arxiv.org/abs/2612.04859) | **Can a model locate evidence for its answer?** Compare answer accuracy with joint answer and localization accuracy at the same frame rate. |
| [TRACE](https://arxiv.org/abs/2609.30670) | **Does the assistant speak at the right time?** Record when the evidence first becomes available and what triggers a response. |
| [EOV-Bench](https://arxiv.org/abs/2611.38004) | **Can the model connect an earlier event to the present?** Separate distant recall from questions that require several observations. |
| [StreamArena](https://arxiv.org/abs/2608.05703) | **Can it sustain an hour of interaction?** Compare against a recent-frames-only baseline and track memory use over time. |

### General and long-video understanding

| Benchmark | Task and format |
|---|---|
| [MVBench](https://arxiv.org/abs/2311.17005) [💻](https://github.com/OpenGVLab/Ask-Anything) | 20 temporal and multimodal video tasks · multiple choice |
| [Video-MME](https://arxiv.org/abs/2405.21075) [💻](https://github.com/BradyFU/Video-MME) | Duration-, domain-, and modality-balanced evaluation · multiple choice |
| [MLVU](https://arxiv.org/abs/2406.04264) [💻](https://github.com/JUNJIE99/MLVU) | Multi-task long-video understanding · mixed |
| [LongVideoBench](https://arxiv.org/abs/2407.15754) [💻](https://github.com/longvideobench/LongVideoBench) | Interleaved video-language reasoning over long contexts · multiple choice |
| [LVBench](https://arxiv.org/abs/2406.08035) [💻](https://github.com/zai-org/LVBench) | Hour-long real-world video understanding · multiple choice |

### Temporal, streaming, and fine-grained evaluation

- **TempCompass** — Diagnoses temporal perception through counterfactual and caption-based tasks. [📄](https://arxiv.org/abs/2403.00476) [💻](https://github.com/llyx97/TempCompass)
- **StreamingBench** — Measures perception, memory, and reasoning over streaming video. [📄](https://arxiv.org/abs/2411.03628) [💻](https://github.com/THUNLP-MT/StreamingBench)
- **OVO-Bench** — Tests recall, current perception and the ability to respond as events unfold. [📄](https://arxiv.org/abs/2501.05510) [💻](https://github.com/JoeLeelyf/OVO-Bench)
- **MotionBench** — Tests fine-grained motion perception. [📄](https://arxiv.org/abs/2501.02955)
- **IVG-Bench** — Evaluates visual assistants through closed-loop, multi-turn interaction with simulated human users in cooking, household, and mobile-UI environments. [📄](https://arxiv.org/abs/2611.08286) [💻](https://github.com/SalesforceAIResearch/Interactive-Visual-Gym)

## 🔭 Challenges and frontiers

- **Faithful generation** — Ground every claim in visible or audible evidence and evaluate counterfactual robustness.
- **Adaptive computation** — Spend dense computation only on query-relevant moments without discarding brief events.
- **True audio-visual reasoning** — Align sounds to the frames and sources that produce them.
- **Interactive streaming** — Decide not only *what* to answer, but *when* to respond during an ongoing stream.
- **Better data** — Combine scalable model-generated annotations with targeted human verification.

## 🤝 Contributing

We welcome Video-LLM papers, datasets and benchmarks with public resources or a clear contribution to the field. [Suggest a paper](https://github.com/kimberlyii/Awesome-Video-Understanding/issues/new?template=add-resource.yml) or follow the [contribution guide](CONTRIBUTING.md) to add one directly.

## 🙏 Acknowledgements

The presentation follows the curation principles of the [Awesome manifesto](https://github.com/sindresorhus/awesome/blob/main/awesome.md) and draws organizational inspiration from established multimodal research lists such as [Awesome Multimodal Large Language Models](https://github.com/MiG-NJU/Awesome-Multimodal-Large-Language-Models).

## 📜 License

To the extent possible under law, the maintainers have waived copyright and related rights to this curated list under [CC0 1.0](LICENSE). Individual papers, figures, codebases, models, and datasets retain their original licenses.

<p align="right"><a href="#">Back to top ↑</a></p>
