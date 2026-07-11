# 🤖 GSAP Slider Vue 套件開發協作計畫 (AGENTS.md)

本文件定義了用於開發 `gsap-slider-vue` (暫定名稱) 第三方 Vue 3 輪播圖套件的 Agent 角色分工、執行步驟與任務進度追蹤。

---

## 👥 Agent 團隊角色設定 (Roles)

| 角色 (Agent Role) | 職責說明 (Responsibilities) | 搭配工具與技術 |
| :--- | :--- | :--- |
| **Architect Agent** (架構設計師) | 設計庫的目錄結構、導出配置與 TypeScript 類型定義，確保與 Vite Library Mode 完美集成。 | TypeScript, Vite Config, Package.json Exports |
| **Coder Agent** (程式開發員) | 將 `_sliderView` 的 Vue 2/3 混雜 JS 寫法重構成符合 Vue 3 + TypeScript 的單文件組件 (SFC) 與 Composition API，並優化 GSAP 動畫整合。 | Vue 3 Composition API, GSAP, `@vueuse/core`, Sass |
| **QA/Testing Agent** (品質與測試) | 負責本地範例 (Demo) 整合測試、滾動/手勢滑動測試、確保動畫流暢度與無邊界錯誤。 | `src/App.vue` (展示沙盒), Vite Dev Server |
| **Doc/Release Agent** (文件與釋出) | 撰寫高品質的套件 API 說明文件 (README) 與打包導出設定，確保 npm 發布標準。 | README.md, package.json |

---

## 🛠️ 專用技能組 (Agent Skills)

本專案配置了以下專屬技能 (Skills) 以輔助 Agent 進行開發：

- **[gsap-core](file:///Users/terlin10/Documents/new%20project/gsapSlider/.agents/skills/gsap-core/SKILL.md)**: 官方 GSAP 動畫核心 API 技能指引，包含 `gsap.to()`、`gsap.from()`、`gsap.fromTo()`、Timeline、緩動 (Easing)、交錯 (Stagger)、以及響應式與 Prefers-reduced-motion 的適配處理。此技能將由 **Coder Agent** 在重構動畫特效時使用，以確保動畫性能與程式碼品質符合最佳實踐。

---

## 🗺️ 開發路線圖 (Development Roadmap)

### 📌 階段一：基礎建設與依賴安裝
- [x] 安裝核心依賴：`gsap`, `@vueuse/core`
- [x] 安裝開發依賴：`sass`, `tailwindcss`, `@tailwindcss/vite`
- [ ] 調整 `vite.config.ts` 的 Library Mode 打包設定，並設定輸出格式 (ESM, UMD)
- [ ] 設定 `package.json` 中的 `exports`、`main`、`module` 與 `types` 欄位

### 📌 階段二：程式碼移植與 TypeScript 重構
- [x] 重構 `blockConfig.js` 為 TypeScript 版本 (`src/lib/blockConfig.ts`)
- [x] 重構 effects 動畫模組 (`src/lib/effects/*.ts`)，使用 GSAP x/y/autoAlpha 最佳實踐
- [x] 重構 composition-api (`src/lib/composables/useSlider.ts`)，完整 TypeScript 型別
- [x] 重構元件：
  - `src/lib/components/SliderBlock.vue`
  - `src/lib/components/SliderPagination.vue`
  - `src/lib/components/SliderTimer.vue`
  - `src/lib/components/SmallSlider.vue`
  - `src/lib/components/SliderItem.vue` (新增，vnode 宣告式 API)
- [x] 建立主元件 `src/lib/components/GsapSlider.vue`，完整 Props/Emits/Slots TypeScript 類型
- [x] 建立 Library entry `src/lib/index.ts`，提供 Vue Plugin 安裝方式

### 📌 階段三：視覺震撼的展示沙盒 (Demo App)
- [x] 在 `src/App.vue` 中建立多種輪播特效的 Premium Demo (所有 9 種特效切換)
- [x] 套用暗黑模式 + Tailwind CSS v4 現代設計，Control Panel 可調整全部 Props
- [x] 即時 Code Preview 區塊，含一鍵複製貼上
- [x] Event Log 追蹤 start/end 事件
- [x] Props Reference 對照表
- [x] 驗證並調整響應式 (Responsive) 與觸控滑動 (Swipe) 行為

### 📌 階段四：打包與發布準備
- [ ] 執行類型檢查 `npm run type-check` 並排除編譯錯誤
- [ ] 執行打包 `npm run build` 生成 `dist/`，驗證類型聲明檔案 (`.d.ts`) 是否成功導出
- [ ] 優化外置依賴 (external: `vue`, `gsap`, `@vueuse/core`)，避免重複打包

---

## 📈 目前任務進度 (Current Task Status)

- **目前階段**：階段三已完成，進入階段四打包與發布準備
- **最新更新**：成功解決小圖在 CSS reset 下塌陷、轉場時間差堆疊推擠及動畫閃爍問題。新增了小圖 `small-x`/`small-y` 靜態定位屬性與 `small-out-x`/`small-out-y` 動畫位移屬性，並將 arrows 預設值調整為 true。所有互動功能於 Sandbox 中均以 HMR 正確運行，準備進行 Library 打包。
