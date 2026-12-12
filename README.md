# Resume

## 公開履歷版與個人編輯工具版

公開履歷版目前讀取的是「已部署在 GitHub Pages 的固定履歷資料」：

- [原履歷・公開精簡版](https://shangchian.github.io/resume/)
- [原履歷・公開完整版](https://shangchian.github.io/resume/?resume=detail)
- 個人編輯工具版：https://shangchian.github.io/resume/?mode=edit

### 宇辰系統科技・台南軟體課級主管

執行 `npm run build:github-pages` 與 `npm run preview:github-pages` 後，可從下表預覽。GitHub Pages 部署後即可使用分享網址。

| 版本 | 內容 | 本機預覽 | 部署後分享 |
| --- | --- | --- | --- |
| 兩頁投遞版 | 7 段精選經歷、4 件作品、1 份參考附件與進修課程 | [預覽投遞版](http://127.0.0.1:4173/resume/?profile=yuchen-manager) | [投遞版網址](https://shangchian.github.io/resume/?profile=yuchen-manager) |
| 完整版 | 9 段經歷、9 件作品、3 份參考附件與進修課程，保留作品的操作影片與文件連結 | [預覽完整版](http://127.0.0.1:4173/resume/?profile=yuchen-manager&resume=detail) | [完整版網址](https://shangchian.github.io/resume/?profile=yuchen-manager&resume=detail) |

兩個版本都採用 `app/yuchen-manager.ts` 的主管定位，與編輯器的本機草稿獨立。投遞 104 時可將兩頁版匯出為 PDF 附檔。公開頁首只顯示版本切換與「下載 PDF」。自行備份時，在任一宇辰版網址加上 `&mode=edit` 即可下載該版 JSON。

GitHub Pages 的兩個分享網址共用靜態 HTML，連結預覽採用通用的軟體研發摘要；開啟後會顯示所選版本的職缺定位。

以 Chrome 選 A4、縮放 100%、關閉頁首及頁尾列印，宇辰投遞版為 2 頁，宇辰完整版為 4 頁。完整版的分頁如下。

| 頁次 | 內容 |
| --- | --- |
| 1 | 主管定位、核心能力、技術棧，以及凡立橙與銳宇能源的經歷 |
| 2 | 個人 IoT 專案、哈瑪星、圓展、高琪、成大 |
| 3 | 華碩、芯鼎，以及能源監控、原住民知識體系、CI/CD、WMS 四件作品 |
| 4 | 其餘五件作品、三份參考附件、學歷及 ASP.NET Core Blazor 進修 |

同樣設定下，原履歷的公開精簡版為 1 頁，公開完整版為 4 頁。

### 本機編輯

個人編輯工具版中新增的履歷資料或上傳的圖片，會存在本機瀏覽器的
`localStorage`。因此，在編輯模式新增的資料，可以在同一台電腦、同一個瀏覽器的
編輯模式看到，但公開履歷版短網址不會自動更新。

面試官也不會看到本機上傳的照片，除非照片已經被放進公開資源，或上傳到雲端儲存。

這是 GitHub Pages 靜態網站的限制：它沒有資料庫，也不能直接把你在網頁上按「新增」
的內容寫回 GitHub repo。

目前最穩定的更新流程：

1. 在編輯模式整理資料。
2. 匯出 JSON，或直接提供要修改的內容。
3. 原履歷資料維護於 `app/resume-data.ts`，宇辰版的敘事與精選項目維護於 `app/yuchen-manager.ts`。
4. 推送到 GitHub。
5. GitHub Pages 重新部署後，公開履歷版就會更新。

---

# vinext-starter

A clean full-stack starter running on
[vinext](https://github.com/cloudflare/vinext), with optional Cloudflare D1 and
Drizzle support.

## Prerequisites

- Node.js `>=22.13.0`

## Quick Start

```bash
npm install
npm run dev
npm run build
```

This starter does not use `wrangler.jsonc`.

## Included Shape

- edit site code under `app/`
- `.openai/hosting.json` declares optional Sites D1 and R2 bindings
- `vite.config.ts` simulates declared bindings for local development
- `db/schema.ts` starts intentionally empty
- `examples/d1/` contains an optional D1 example surface
- `drizzle.config.ts` supports local migration generation when needed

## Workspace Auth Headers

Signed-in visitors receive both `oai-authenticated-user-id` and `oai-authenticated-user-email`. Private Sites require every visitor to sign in; public Sites may also have anonymous visitors, for whom neither header is present.

The user ID is stable for the same user on the same Site and different across Sites. Email and name are intended for display or contact purposes.

SIWC-authenticated workspace sites may also receive
`oai-authenticated-user-full-name` when the user's SIWC profile has a non-empty
`name` claim. The full-name value is percent-encoded UTF-8 and is accompanied by
`oai-authenticated-user-full-name-encoding: percent-encoded-utf-8`.

Treat the full name as optional and fall back to email when it is absent:

```tsx
import { headers } from "next/headers";

export default async function Home() {
  const requestHeaders = await headers();
  const userId = requestHeaders.get("oai-authenticated-user-id");
  const email = requestHeaders.get("oai-authenticated-user-email");
  const encodedFullName = requestHeaders.get("oai-authenticated-user-full-name");
  const fullName =
    encodedFullName &&
    requestHeaders.get("oai-authenticated-user-full-name-encoding") ===
      "percent-encoded-utf-8"
      ? decodeURIComponent(encodedFullName)
      : null;

  const displayName = fullName ?? email;
  // ...
}
```

## Optional Dispatch-Owned ChatGPT Sign-In

Import the ready-to-use helpers from `app/chatgpt-auth.ts` when the site needs
optional or required ChatGPT sign-in:

- Use `getChatGPTUser()` for optional signed-in UI.
- Use `requireChatGPTUser(returnTo)` for server-rendered pages that should send
  anonymous visitors through Sign in with ChatGPT.
- Use `chatGPTSignInPath(returnTo)` and `chatGPTSignOutPath(returnTo)` for
  browser links or actions.
- Pass a same-origin relative `returnTo` path for the destination after sign-in
  or sign-out. The helper validates and safely encodes it.
- Mark protected pages with `export const dynamic = "force-dynamic"` because
  they depend on per-request identity headers.

Dispatch owns `/signin-with-chatgpt`, `/signout-with-chatgpt`, `/callback`, the
OAuth cookies, and identity header injection. Do not implement app routes for
those reserved paths. Routes that do not import and call the helper remain
anonymous-compatible.

SIWC establishes identity only; it does not prove workspace membership. Use the
Sites hosting platform's access policy controls for workspace-wide restrictions,
or enforce explicit server-side membership or allowlist checks.

Use SIWC for account pages, user-specific dashboards, saved records, and write
actions tied to the current ChatGPT user. Leave public content anonymous.

## Useful Commands

- `npm run dev`: start local development
- `npm run build`: verify the vinext build output
- `npm test`: build the starter and verify its rendered loading skeleton
- `npm run db:generate`: generate Drizzle migrations after schema changes

## Learn More

- [vinext Documentation](https://github.com/cloudflare/vinext)
- [Drizzle D1 Guide](https://orm.drizzle.team/docs/get-started/d1-new)
