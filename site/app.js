"use strict";
const $ = selector => document.querySelector(selector);
const topics = {
  all: "All topics|全部方向", models: "Models|模型架构", long: "Long video|长视频",
  stream: "Streaming|流式理解", agents: "Video agents|视频智能体", time: "Temporal reasoning|时序推理",
  training: "Training & data|训练与数据", bench: "Benchmarks|评测基准"
};
const figures = [
  ["fig1-timeline", "Timeline|发展时间线"], ["fig2-taxonomy", "Taxonomy|技术分类"],
  ["fig3-architecture", "Model architecture|模型架构"], ["fig4-alignment", "Alignment tuning|对齐训练"]
];
const highlights = {
  2019: ["Video and language pre-training|视频与语言预训练", "1904.01766", "1906.03327"],
  2020: ["Hierarchical video representations|分层视频表示", "2005.00200"],
  2021: ["Shared visual and text features|视觉与文本的共享特征", "2103.00020", "2104.00650"],
  2022: ["Video foundation models|视频基础模型", "2212.03191", "2204.14198"],
  2023: ["Video dialogue and memory|视频对话与记忆", "2306.02858", "2307.16449", "2311.17043"],
  2024: ["Search, compression and evaluation|检索、压缩与评测", "2403.10517", "2410.17434", "2405.21075"],
  2025: ["Reasoning and live video|推理与实时视频", "2503.21776", "2510.09608", "2501.05510"],
  2026: ["Finding evidence at the right time|时序证据定位", "2612.04859", "2609.30670", "2611.38004"]
};
const years = [...new Set(papers.map(p => p.date.slice(0,4)))].sort();
const pageSize = 10;
let zh = new URLSearchParams(location.search).get("lang") === "zh";
let topic = "all";
let page = 1;
let milestone = years.at(-1);
const t = str => str.split("|")[Number(zh)] || str.split("|")[0];
const node = (tag, text, cls) => {
  const el = document.createElement(tag);
  if (text) el.textContent = text;
  if (cls) el.className = cls;
  return el;
};
function button(text, action) {
  const el = node("button", text);
  el.type = "button";
  el.onclick = action;
  return el;
}
function link(text, url) {
  const a = node("a", text);
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener";
  return a;
}

function renderPaper(p) {
  const article = node("article");
  const date = node("time", p.date);
  date.dateTime = p.date.replace("/", "-");
  const body = node("div");
  const title = node("h3");
  title.append(link(p.title, p.url));
  const tags = node("div", null, "tags");
  for (const id of p.tags) {
    const tag = node("span", t(topics[id]));
    tag.dataset.id = id;
    tags.append(tag);
  }
  body.append(title, node("p", p.focus), tags);
  const links = node("div", null, "paperLinks");
  if (p.code) links.append(link(t("Code ↗|代码 ↗"), p.code));
  if (p.project) links.append(link(t("Project ↗|项目 ↗"), p.project));
  links.append(link("arXiv ↗", p.url));
  article.append(date, body, links);
  return article;
}

function filter() {
  const terms = $("#query").value.toLowerCase().trim().split(/\s+/);
  const year = $("#year").value;
  const code = $("#code").checked;
  const matches = papers.filter(p => {
    if (!p.date.startsWith(year) || (code && !p.code)) return false;
    if (topic !== "all" && !p.tags.includes(topic)) return false;
    const text = [p.title, p.focus, p.url, p.code, ...p.tags.map(id => topics[id])].join(" ").toLowerCase();
    return terms.every(term => text.includes(term));
  });
  if ($("#sort").value === "old") matches.reverse();
  const total = Math.ceil(matches.length / pageSize);
  page = Math.min(page, total || 1);
  const start = (page - 1) * pageSize;
  $("#results").replaceChildren(...matches.slice(start, start + pageSize).map(renderPaper));
  if (!matches.length) $("#results").append(node("p", t("No matches. Try fewer keywords or clear the filters.|没有匹配结果，请尝试更少的关键词或清除筛选。")));
  $("#count").textContent = zh ? "共 " + matches.length + " 篇论文" : matches.length + (matches.length === 1 ? " paper" : " papers");
  $("#reset").hidden = !year && !code && topic === "all" && !terms[0] && $("#sort").value === "new";
  for (const chip of $("#tags").children) chip.setAttribute("aria-pressed", String(chip.dataset.id === topic));
  $("#pager").replaceChildren();
  if (total < 2) return;
  let prev = 0;
  for (let i = 1; i <= total; i++) {
    if (i !== 1 && i !== total && Math.abs(i - page) > 2) continue;
    if (i > prev + 1) $("#pager").append(node("span", "…"));
    const b = button(i, () => {
      page = i;
      filter();
      $("#papers").scrollIntoView();
      $("#results a").focus({preventScroll:true});
    });
    if (page === i) b.setAttribute("aria-current", "page");
    $("#pager").append(b);
    prev = i;
  }
}
function refresh() { page = 1; filter(); }
function reset(year = "") {
  $("#year").value = year;
  $("#query").value = "";
  $("#code").checked = false;
  $("#sort").value = "new";
  topic = "all";
  refresh();
}
function showYear(year) {
  milestone = year;
  for (const bar of $("#years").children) bar.setAttribute("aria-pressed", String(bar.dataset.year === year));
  const all = papers.filter(p => p.date.startsWith(year));
  const [label, ...ids] = highlights[year] || ["Selected papers|论文选读"];
  const picks = ids.map(id => all.find(p => p.url.endsWith("/" + id))).filter(Boolean);
  const more = node("a", zh ? "查看 " + year + " 年全部 " + all.length + " 篇论文 →" : "Browse all papers from " + year + " →");
  more.href = "#papers";
  more.onclick = () => reset(year);
  $("#milestone").replaceChildren(node("h3", year + " · " + t(label)), ...(picks.length ? picks : all.slice(0,3)).map(renderPaper), more);
}
function renderTimeline() {
  const counts = years.map(y => papers.filter(p => p.date.startsWith(y)).length);
  $("#years").replaceChildren(...years.map((year, i) => {
    const b = button("", () => showYear(year));
    b.dataset.year = year;
    b.setAttribute("aria-label", year + " · " + counts[i] + t(" papers| 篇论文"));
    const bar = node("i");
    bar.style.height = 4 + 88 * counts[i] / Math.max(...counts) + "px";
    b.append(node("b", counts[i]), bar, node("span", year));
    return b;
  }));
  showYear(milestone);
}
function gallery() {
  $("#gallery").replaceChildren(...figures.map(([name, label], i) => {
    const path = "assets/" + name;
    const fig = node("figure");
    const zoom = link("", path + ".png");
    const img = node("img");
    img.alt = t(label);
    img.src = path + ".png";
    img.loading = "lazy";
    zoom.append(img);
    const caption = node("figcaption");
    caption.append(node("b", "0" + (i + 1) + " · " + t(label)),link("PNG",path + ".png"),link("PDF",path + ".pdf"));
    fig.append(zoom, caption);
    return fig;
  }));
}
function route() {
  const active = [...document.querySelectorAll("section")].find(s => "#" + s.id === location.hash) || $("#papers");
  document.body.dataset.view = active.id;
  document.querySelectorAll("section").forEach(s => s.hidden = s !== active);
  document.querySelectorAll("nav a").forEach(a => {
    if (a.hash === "#" + active.id) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (active.id === "figures" && !$("#gallery").children.length) gallery();
  window.scrollTo(0,0);
}
function translate() {
  document.documentElement.lang = zh ? "zh-CN" : "en";
  document.querySelectorAll("[data-t]").forEach(el => el.textContent = t(el.dataset.t));
  $("#language").textContent = zh ? "English" : "中文";
  $("#stats").textContent = papers.length + t(" papers  /  | 篇论文  /  ") + years[0] + "–" + years.at(-1);
  $("#query").placeholder = t("Search papers or models|搜索论文或模型");
  $("#guide").href = "https://github.com/kimberlyii/Awesome-Video-Understanding/blob/main/" + t("README.md|README_zh-CN.md");
  const year = $("#year").value;
  $("#year").replaceChildren(new Option(t("All years|全部年份"),""), ...[...years].reverse().map(y => new Option(y,y)));
  $("#year").value = year;
  $("#tags").replaceChildren(...Object.entries(topics).map(([id, label]) => {
    const chip = button(t(label), () => { topic = id; refresh(); });
    chip.dataset.id = id;
    return chip;
  }));
  filter();
  renderTimeline();
  if ($("#gallery").children.length) gallery();
}
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("#citation").textContent);
    $("#copy").textContent = t("Copied|已复制");
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("#citation"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("#copy").textContent = t("Press Ctrl+C or ⌘C|按 Ctrl+C 或 ⌘C 复制");
  }
};
$("#language").onclick = () => {
  zh = !zh;
  if (location.protocol.startsWith("http")) {
    const url = new URL(location.href);
    if (zh) url.searchParams.set("lang", "zh");
    else url.searchParams.delete("lang");
    history.replaceState(null, "", url);
  }
  translate();
};
$("#reset").onclick = () => reset();
$("#query").oninput = refresh;
for (const id of ["#code","#year","#sort"]) $(id).onchange = refresh;
$("#top").onclick = event => { event.preventDefault(); window.scrollTo(0,0); };
document.addEventListener("keydown", e => {
  if (e.key === "/" && !e.ctrlKey && !e.metaKey && !$("#papers").hidden && e.target !== $("#query")) {
    e.preventDefault();
    $("#query").focus();
  }
});
window.addEventListener("hashchange", route);
translate();
route();
