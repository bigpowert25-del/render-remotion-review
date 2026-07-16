# Review data contract

Use UTF-8 JSON with this shape:

```json
{
  "date": "2026.07.16",
  "eyebrow": "PROJECT / DAILY REVIEW",
  "title": "昨日复盘\n今日升级",
  "completed": ["Completed fact with evidence"],
  "issue": "Observed problem",
  "lesson": "Evidence-backed lesson or bounded inference",
  "priorities": [
    {"label": "01", "text": "Next priority"}
  ],
  "footer": "Optional closing sentence"
}
```

Requirements:

- `date`, `eyebrow`, `title`, `issue`, and `lesson` are non-empty strings.
- `completed` contains 1–5 concise factual items.
- `priorities` contains 1–5 objects with unique `label` values and concise `text`.
- `footer` is optional.
- Keep line breaks intentional. Avoid credentials, private raw transcripts, and unverifiable claims.
- If an item is an inference, label it in the upstream review before video rendering.
