---
name: render-remotion-review
description: Turn evidence-backed daily reviews, weekly summaries, project retrospectives, or structured status data into a rendered Remotion video with a still preview, MP4 output, and validation evidence. Use when the user asks to make a 复盘视频, 日报视频, 周报动画, project recap video, data-driven vertical video, or Codex plus Remotion animation. Do not use for ordinary manual video editing, unverified marketing claims, or automatic publishing.
---

# Render Remotion Review

Build a data-driven review video, render it locally, and verify the actual output. Keep facts, inferences, and recommendations distinct in the source data.

## Workflow

1. Gather evidence-backed review data. Do not invent accomplishments, causes, metrics, or priorities.
2. Read `references/data-contract.md`, then create `review-data.json` that satisfies the contract.
3. For a new project, run:

   ```bash
   node scripts/scaffold.mjs <target-directory>
   ```

   For an existing Remotion project, reuse its structure and only add the required composition and data contract.
4. Replace the starter `review-data.json`, then validate it:

   ```bash
   node scripts/validate-review-data.mjs <target-directory>/review-data.json
   ```

5. Install the pinned dependencies and run the project checks. Upgrade Remotion deliberately as one aligned version set; run the dependency audit after any install.
6. Render a representative still before the full video. Inspect typography, overflow, hierarchy, contrast, and Chinese font fallback.
7. Render the MP4. Verify duration, dimensions, frame rate, codec, file size, and several frames across the full timeline.
8. Report the source facts, exact output paths, tests, audit result, and any unsupported features. Do not imply that narration, music, cloud rendering, or publishing exists unless verified.

## Output rules

- Default to 1080 × 1920, 30 fps, and 20–45 seconds for mobile review videos unless the brief says otherwise.
- Use one narrative spine: opening → completed work → problem and lesson → next priorities.
- Keep each scene readable as a still; motion must clarify sequence or state change.
- Prefer structured props/data over hard-coded claims inside components.
- Render locally by default. Publishing, uploading, or sending requires explicit confirmation.
- Preserve an auditable still and contact sheet beside the MP4.

## Validation gate

Do not report completion until all are true:

- data validation passed;
- package checks and production bundling passed;
- dependency audit has no unresolved critical issue;
- still preview was visually inspected;
- MP4 was rendered and probed;
- beginning, middle, and end frames were inspected;
- output contains no credentials or sensitive raw text.

Use the bundled starter as a base, not as a visual identity that must be copied unchanged.
