# 個人作品集專案說明 (`portfolio`)

本文件說明位於 `c:\Users\PC\Desktop\個人簡介\portfolio` 的專案架構、技術棧、現況盤點，以及針對 **DBA（資料庫管理員）** 角色客製化的建議方向。

---

## 1. 專案現況摘要

目前專案是一個使用 **React + TypeScript + Vite + Tailwind CSS** 建置的單頁式個人簡介／作品集網站（繁體中文 `zh-TW`）。
專案結構完整、元件切分清楚，但**內容與部分版面文案目前仍為「前端工程師作品集」範本**，尚未轉換為 DBA 專業背景與實戰案例。

---

## 2. 技術棧與指令

### 主要相依套件（`package.json`）
| 類別 | 套件 / 工具 | 版本 | 用途 |
| :--- | :--- | :--- | :--- |
| 前端框架 | `react` / `react-dom` | `^19.3.1` | UI 元件與頁面渲染 |
| 型別系統 | `typescript` | `~7.0.2` | 靜態型別檢查 |
| 建置工具 | `vite` / `@vitejs/plugin-react` | `^8.4.0` / `^6.3.0` | 開發伺服器與打包 |
| 樣式系統 | `tailwindcss`、`clsx`、`tailwind-merge` | `^4.3.5` | Atomic CSS 與樣式合併 |
| 導覽捲動 | `react-scroll` | `^1.9.3` | 區塊平滑捲動與導覽列高亮 |
| 程式碼檢查 | `oxlint` | `^1.94.0` | Lint 規則檢查 |

### 常用 NPM 指令
```bash
npm run dev      # 啟動本地開發伺服器
npm run build    # 執行 TypeScript 檢查 (tsc -b) 與 Vite 正式建置
npm run lint     # 執行 oxlint 程式碼檢查
npm run preview  # 本地預覽建置後的靜態成品
```

---

## 3. 專案目錄與模組說明

```text
portfolio/
├── index.html                  # HTML 入口、SEO Meta Tags、Open Graph、JSON-LD 結構化資料
├── package.json                # 專案設定、相依套件與腳本
├── vite.config.ts              # Vite 設定
├── tailwind.config.js          # Tailwind 設定
├── postcss.config.js           # PostCSS 設定
├── public/                     # 靜態資源（avatar.jpg、og-image.jpg、resume.pdf 等）
└── src/
    ├── App.tsx                 # 主畫面組裝：依序載入各區段元件
    ├── index.css               # 全域樣式與淺色/深色主題 CSS 變數 (HSL)
    ├── types/
    │   └── index.ts            # 資料結構型別定義 (Profile, Project, Skill, Experience 等)
    ├── data/                   # 網站內容資料來源
    │   ├── profile.ts          # 個人名稱、職稱、簡介、聯絡信箱、社群連結、網站設定
    │   ├── projects.ts         # 專案作品列表與分類篩選定義
    │   ├── experience.ts       # 工作經歷、學歷、證照、開源/專案經驗時間軸
    │   └── skills.ts           # 技能項目、分類標籤與熟練度等級設定
    ├── components/
    │   ├── layout/             # 版面框架：Header（導覽列）、Footer（頁尾）、SectionWrapper
    │   ├── sections/           # 頁面六大區塊：Hero、About、Projects、Experience、Skills、Contact
    │   └── ui/                 # 共用基礎元件：Button、Card、Badge、Input、Progress、ScrollToTop
    ├── hooks/
    │   └── useScrollSpy.ts     # 捲動監聽 Hook
    └── lib/
        └── utils.ts            # className 合併 (`cn`) 與日期區間格式化 (`formatDateRange`)
```

### 頁面區塊流程（`src/App.tsx`）
1. **Header (`src/components/layout/Header.tsx`)**：固定頂部導覽列，支援桌機與手機漢堡選單，對應捲動至各區塊與下載履歷按鈕。
2. **Hero (`src/components/sections/Hero.tsx`)**：首屏頭像、目前狀態標籤、職稱、簡介、CTA 按鈕（「查看專案作品」、「聯絡我」、「下載履歷」）與社群連結。
3. **About (`src/components/sections/About.tsx`)**：自我介紹、六大核心優勢卡片、全部技能標籤總覽，以及右側個人資訊／統計數字／目前狀態卡片。
4. **Projects (`src/components/sections/Projects.tsx`)**：支援「分類切換」與「關鍵字搜尋」的作品集展示區，區分精選專案與一般專案。
5. **Experience (`src/components/sections/Experience.tsx`)**：依「工作經歷」、「教育背景」、「其他經驗（專案／證照／志工）」分組的時間軸。
6. **Skills (`src/components/sections/Skills.tsx`)**：依技能類別分組顯示熟練度百分比進度條，並附帶四級熟練度說明卡片。
7. **Contact (`src/components/sections/Contact.tsx`)**：含前端驗證的聯絡表單（預設串接 Formspree）、聯絡方式卡片與常見問題 (FAQ) 折疊區。

---

## 4. 盤點發現的待調整與潛在問題

在修改為 DBA 個人網站前，以下是目前程式碼中值得注意的地方：

1. **文案與資料尚未客製化**
   - `index.html`、`src/data/*` 目前皆為「你的名字 / 前端工程師」範例資料。
   - `src/components/sections/About.tsx` 的「核心優勢」（效能優化、設計感等 6 項）與「統計數據」（`3+ 年`、`15+`、`500+ Stars`、`20+`）直接寫死在元件內，而非從 `src/data/` 讀取。
   - `src/components/sections/Contact.tsx` 的 FAQ 內容（React/TypeScript 接案）、`@yourusername` 文字以及 Formspree 端點 (`https://formspree.io/f/your-form-id`) 均為範本預設值。
2. **型別分類尚未對應 DBA 領域**
   - `src/types/index.ts` 中，`Project['category']` 僅有 `web / mobile / desktop / api / other`；`Skill['category']` 僅有 `frontend / backend / devops / design / tools / language / other`，缺少資料庫引擎、高可用架構（HA/DR）、監控與自動化維運等分類。
3. **技術設定需確認相容性**
   - **路徑別名 `@/`**：`src/` 內大量使用 `@/...` 匯入，但 `vite.config.ts` 與 `tsconfig.app.json` 目前未設定 `resolve.alias` 與 `compilerOptions.paths`，啟動開發或建置時可能會找不到模組。
   - **Tailwind CSS v4 與設定檔**：`package.json` 安裝了 `tailwindcss: ^4.3.5`，但 `src/index.css` 與 `postcss.config.js` 仍使用 Tailwind v3 語法（`@tailwind base/components/utilities` 與 `tailwindcss: {}`），在 `npm run dev` / `build` 前需確認並統一設定。
   - **Header 履歷按鈕**：`Header.tsx` 桌機版的「下載履歷」`<Button>` 未加上 `asChild`，且內層 `<a>` 帶有 `pointer-events-none`，目前點擊無效。
4. **靜態資源為空檔**
   - `public/avatar.jpg`、`public/og-image.jpg`、`public/resume.pdf` 目前皆為 `0 bytes` 佔位檔；`src/data/projects.ts` 參考的 `/projects/*.jpg` 圖片尚未存在於 `public/`。

---

## 5. 專為 DBA 客製化的建議方向

* **個人定位與首頁 (`profile.ts` / `Hero.tsx` / `index.html`)**：將職稱、SEO Meta 與結構化資料調整為 DBA（例如：資深資料庫管理員 / Database Reliability Engineer），並調整狀態標籤（如在職中／歡迎技術交流／開放顧問諮詢）。
* **核心優勢與關鍵指標 (`About.tsx`)**：把六大核心優勢改為 DBA 強項（高可用與容災 HA/DR、SQL 調校與效能優化、零停機架構遷移、自動化維運與備份還原、資料庫安全與稽核、監控告警體系），統計指標改為例如「管理資料庫規模（TB/實例數）」、「SLA 可用性」、「年資」與「專業認證數」。
* **技能分類重構 (`types/index.ts` & `skills.ts`)**：重新設計 DBA 導向分類，例如：
  * 關聯式資料庫（PostgreSQL、MySQL、Oracle、SQL Server）
  * NoSQL / 快取（Redis、MongoDB、Elasticsearch）
  * 高可用與架構（Replication、Patroni、Always On、Sharding、ProxySQL）
  * 監控與自動化（Prometheus、Grafana、PMM、Ansible、Terraform、Bash/Python）
  * 雲端資料庫（AWS RDS / Aurora、GCP Cloud SQL、Azure SQL）
* **實戰專案與架構案例 (`projects.ts`)**：將作品集欄位轉為展示 DBA 專案成果（如：主從切換與高可用建置、慢查詢治理與索引優化、跨版本升級與零停機資料遷移、RTO/RPO 災備演練自動化）。
* **經歷與專業認證 (`experience.ts`)**：突顯過往維運規模、系統可用性成果與 DBA 相關認證（如 OCP、AWS Database Specialty、CKA 等）。
