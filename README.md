# R YOOO — 作品集靜態網站

潘郁琪 Yu Chi Pan 的個人作品集，由原本的 Weebly 網站重建為乾淨的原生 HTML / CSS / JavaScript 靜態站，無框架、無 build 工具，可直接由 GitHub Pages 提供。

## 內容
- `index.html`：首頁（Home）
- `about.html`：關於我
- `job.html`：工作經歷總覽
- `projects.html`：個人作品（含 5 個子作品頁卡片）
- `draw.html`：插畫作品
- 作品子頁：`effects.html`（畫面特效與過場動態）、`spine.html`（Spine 動畫與特效）、`ui.html`（UI 及牌面特效、動態）、`sheng.html`（生 Sheng）、`hmong-soul.html`（Hmong Soul）
- `gamefx.html`：遊戲特效總覽（連向上述特效子頁）
- `assets/`：圖片、CSS、JS（圖片依頁面分子資料夾）
- `.nojekyll`：停用 GitHub Pages 的 Jekyll 處理（避免忽略底線開頭資源）

## 本機預覽
在本資料夾執行任一靜態伺服器：

```bash
python -m http.server 8000
```

接著開啟 <http://localhost:8000/>。

## 啟用 GitHub Pages
1. 將本資料夾內容 commit 並 push 到 `main` 分支。
2. 進入 GitHub repo → **Settings → Pages**。
3. **Build and deployment → Source** 選 **Deploy from a branch**。
4. **Branch** 選 `main`、資料夾選 `/ (root)`，按 **Save**。
5. 稍候幾分鐘，網站會發佈於 `https://<使用者>.github.io/panwebsite/`。

## 備註
- 影片皆改為標準 YouTube 內嵌；首頁兩段動圖為 GIPHY 內嵌。
- 相簿縮圖使用本地圖片，點擊可於新分頁開啟原站的高解析大圖（連向 `pan41020.weebly.com`）。
