# Remotion 复盘视频 Skill

把有证据的日报、周报或项目复盘整理成结构化 JSON，并渲染为 1080 × 1920、30 FPS 的竖屏视频。仓库包含可安装 Codex Skill、非覆盖式脚手架、数据校验器和经过真实渲染的 Remotion Starter。

> **English summary:** A Codex Skill and validated Remotion starter for turning evidence-backed reviews into rendered vertical videos.

![复盘视频静帧](./docs/review-cover.png)

## 能做什么

- 用 JSON 分离事实数据与视觉组件；
- 生成“开场 → 完成与问题 → 下一步”三段式 30 秒视频；
- 新目录脚手架拒绝覆盖已有文件；
- 在渲染前校验日期、完成项、问题、教训和优先级；
- 输出代表性静帧与 MP4，要求检查实际尺寸、时长和时间线画面；
- 默认只在本地渲染，不自动上传或发布。

## 快速开始

需要 Node.js 20+。

```bash
git clone https://github.com/bigpowert25-del/render-remotion-review.git
cd render-remotion-review
node skill/render-remotion-review/scripts/scaffold.mjs ./my-review-video
cd my-review-video
npm ci
npm run check:data
npm run still
npm run render
```

修改 `review-data.json` 后重新运行数据校验与渲染。数据格式见 [`data-contract.md`](./skill/render-remotion-review/references/data-contract.md)。

## 安装 Codex Skill

```bash
cp -R skill/render-remotion-review ~/.codex/skills/render-remotion-review
```

已存在同名 Skill 时先比较差异，不要直接覆盖个人修改。

## 输出

- `out/review-cover.png`
- `out/review.mp4`

Starter 默认 1080 × 1920、30 FPS、900 帧。它是可修改的基础版式，不要求所有项目复制同一视觉风格。

## 验证

本地发布前已完成：

- Skill 结构校验；
- 脚手架非覆盖测试；
- 示例数据校验；
- `npm ci` 与依赖审计，0 漏洞；
- 真实 Remotion 静帧渲染与视觉检查；
- 基于同一结构的 30 秒 H.264 竖屏视频完整渲染验证。

## 许可证

本仓库原创 Skill、校验器、脚手架和 Starter 代码采用 [MIT License](./LICENSE)。Remotion、React 等依赖不受本仓库 MIT 重新许可。

**Remotion 使用特殊许可**：个人、非营利组织和符合条件的小型组织可使用免费许可，其他商业组织可能需要 Company License。使用前请阅读 [Remotion 官方许可证](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) 与 [THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md)。
