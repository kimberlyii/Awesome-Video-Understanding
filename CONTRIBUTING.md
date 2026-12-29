# Contributing

Thank you for helping improve Awesome Video Understanding.

## Before submitting

1. Search the [paper index](PAPERS.md) and the [research guide](README.md) for the title and arXiv ID.
2. Confirm that the paper is directly related to video understanding, Video-LLMs, their training, or evaluation.
3. Prefer the official paper, code, model, dataset, and project links.
4. Add the work to the most specific existing category; propose a new category only when necessary.
5. Explain in one concise sentence why the work is useful or distinctive.

## Paper index

Add a row to [PAPERS.md](PAPERS.md) under the year of first submission, newest month first. Link the title to the abstract. Use the existing badge format for official repositories when available.

```markdown
| YYYY/MM | **[Paper title](https://arxiv.org/abs/YYMM.NNNNN)**<br>One short phrase describing the contribution |
```

Add the arXiv ID (or the paper URL for other publishers) to [site/topics.yml](site/topics.yml). Choose one or more of `models`, `long`, `agents`, `stream`, `time`, `training` and `bench`.

Update the count and date badges in both READMEs. Run `ruby scripts/check_papers.rb --build` to regenerate `site/papers.js` and include it in your commit. Run `ruby scripts/check_papers.rb` to verify that the data matches the index. Open `index.html` locally to preview the website.

## Research guide

Use this format for list entries:

```markdown
- **Project Name** — One sentence explaining its distinctive contribution. [📄](paper-url) [💻](code-url) [🤗](model-or-data-url)
```

Use this format for table entries:

```markdown
| [Project Name](paper-url) [💻](code-url) | One sentence describing the method. |
```

Omit unavailable links instead of adding placeholders. Descriptions must end with a period. Do not use tracking URLs or URL shorteners.

## Pull requests

- Keep each pull request focused on one topic or a small related group of entries.
- Briefly state which category changed and why each addition belongs there.
- Do not reorder unrelated entries.
- Ensure the Markdown renders correctly and all new links resolve.

By contributing, you agree that your contribution is released under CC0 1.0.
