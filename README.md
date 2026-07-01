# R YOOO — 作品集靜態網站

潘郁琪 Yu Chi Pan 的個人作品集，由原本的 Weebly 網站重建為乾淨的原生 HTML / CSS / JavaScript 靜態站，無框架、無 build 工具，可直接由 GitHub Pages 提供。

## 架構

```
panwebsite/
├── index.html              # 首頁（About 預覽、Job / Projects 卡片、ACG 相簿）
├── about.html              # 關於我
├── job.html                # 工作經歷總覽
├── gamefx.html             # 遊戲特效總覽
├── interaction.html        # 遊戲互動設計
├── effects.html            # 畫面特效與過場動態
├── spine.html              # Spine 動畫與特效
├── ui.html                 # UI 及牌面特效、動態
├── projects.html           # 個人作品總覽
├── sheng.html              # 生 Sheng
├── hmong-soul.html         # Hmong Soul
├── draw.html               # 插畫作品
├── assets/
│   ├── css/style.css       # 全站樣式
│   ├── js/main.js          # 行動選單、子選單、插畫 lightbox
│   ├── images/             # 共用圖片（橫幅、首頁頭像等）
│   ├── index/              # 首頁
│   ├── about/              # 關於我
│   ├── job/                # 工作經歷
│   ├── gamefx/             # 遊戲特效總覽
│   ├── interaction/        # 遊戲互動設計
│   ├── effects/            # 畫面特效與過場動態
│   ├── spine/              # Spine 動畫與特效
│   ├── ui/                 # UI 及牌面特效
│   ├── projects/           # 個人作品總覽
│   ├── sheng/              # 生 Sheng
│   ├── hmong-soul/         # Hmong Soul
│   └── draw/               # 插畫作品
└── .nojekyll               # 停用 GitHub Pages 的 Jekyll 處理
```

### 導覽結構

頂部導覽列固定於各頁：`Home` · `About` · `Job` · `Projects` · `DRAW`

| 主選單 | 頁面 | 子頁 / 備註 |
|--------|------|-------------|
| Home | `index.html` | 首頁預覽各區塊，含 ACG 相簿連至 `draw.html` |
| About | `about.html` | — |
| Job | `job.html` | 子選單：`effects` · `spine` · `ui`；頁內按鈕連至 `gamefx` · `interaction` |
| Projects | `projects.html` | 子選單：`sheng` · `hmong-soul`（第三張為展示圖，無獨立子頁） |
| DRAW | `draw.html` | 插畫相簿，點擊縮圖以 lightbox 檢視大圖 |

`gamefx.html` 為遊戲特效中繼頁，連向 `effects` · `spine` · `ui` 三個作品子頁。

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
- 首頁 ACG 相簿與 `draw.html` 縮圖使用本地圖片；部分大圖連向原站 `pan41020.weebly.com`，`draw.html` 亦可透過 lightbox 於頁內檢視。
