# GSAP Slider Vue 3

一個基於 Vue 3 與 GSAP 開發的精美輪播圖（Carousel）套件。支援 9 種切換特效、手勢滑動，以及可自訂動畫與位置的懸浮縮圖疊加層。

---

## 📦 安裝

> [!NOTE]
> 本套件目前處於開發與測試階段，尚未正式發布至公用 npm 註冊表。以下為預計發布後的安裝說明，以及目前的本地開發與測試指引。

### 為什麼需要另外安裝 `gsap` 與 `@vueuse/core`？
為了保持套件的輕量化，並避免與您專案中既有的 GSAP 或 VueUse 產生版本衝突，我們將 `gsap` 與 `@vueuse/core` 列為 **同儕依賴 (Peer Dependencies)**。打包工具在編譯本套件時，會將它們外置（Externalize），因此需要由您的專案自行提供這些依賴。

### 預計發布後的安裝方式

```bash
# 安裝同儕依賴
pnpm add gsap @vueuse/core

# 安裝套件
pnpm add gsap-slider-vue
```

---

## 🧪 本地開發與測試方法

如果您想在本地的其他專案中測試此套件，請在執行 `pnpm build` 構建完成後，使用以下兩種方式之一進行引用：

### 方法 1：透過本地路徑直接安裝
在您的測試專案目錄下，直接透過相對或絕對路徑安裝本套件：
```bash
pnpm add ../gsapSlider # 請替換為本套件在您電腦上的實際路徑
```

### 方法 2：使用 `pnpm link`
1. 在本套件的根目錄下執行連結註冊：
   ```bash
   pnpm link --global
   ```
2. 在您的測試專案目錄下執行連結載入：
   ```bash
   pnpm link --global gsap-slider-vue
   ```

---

## 🚀 快速上手

### 1. 全域註冊套件
在 `main.ts` 中註冊並引入樣式：
```typescript
import { createApp } from 'vue'
import App from './App.vue'
import GsapSliderPlugin from 'gsap-slider-vue'
import 'gsap-slider-vue/dist/style.css'

const app = createApp(App)
app.use(GsapSliderPlugin)
app.mount('#app')
```

### 2. 基本使用
```html
<template>
  <gsap-slider height="400px">
    <slider-item image="/img/slide1.jpg" />
    <slider-item image="/img/slide2.jpg" />
    <slider-item image="/img/slide3.jpg" />
  </gsap-slider>
</template>
```

### 3. 進階使用（啟用懸浮小圖與自訂定位）
```html
<template>
  <gsap-slider
    effect="align"
    ease="power3.out"
    :delay="4000"
    :duration="1200"
    :small-x="20"
    :small-y="20"
    :small-out-x="80"
    :small-out-y="20"
    small-direction="left-right"
  >
    <slider-item image="/img/slide1.jpg" small="/img/thumb1.jpg" />
    <slider-item image="/img/slide2.jpg" small="/img/thumb2.jpg" />
    <slider-item image="/img/slide3.jpg" small="/img/thumb3.jpg" />
  </gsap-slider>
</template>
```

---

## 🎛️ API 文件

### GsapSlider Props (主組件參數)

| 參數名稱 | 型別 | 預設值 | 說明 |
|:---|:---|:---|:---|
| `width` | `string` | `'100%'` | 輪播圖容器寬度（接受 px, %, vw 等）。 |
| `height` | `string` | `undefined` | 輪播圖容器高度。若未設定，高度由第一張圖的圖片比例撐開。 |
| `auto-play` | `boolean` | `true` | 是否啟用自動輪播。 |
| `pagination` | `boolean` | `true` | 是否顯示下方分頁圓點。 |
| `arrows` | `boolean` | `true` | 是否顯示左右切換箭頭。 |
| `delay` | `number` | `3000` | 每張投影片的停留時間 (ms)。 |
| `duration` | `number` | `1500` | 轉場動畫的持續時間 (ms)。 |
| `ease` | `string` | `'power2.out'` | 動畫緩和曲線（GSAP Easing 公式，例如 `'power3.out'`）。 |
| `effect` | `string` | `'slide'` | 轉場效果：`slide`, `slide-left`, `slide-down`, `fade`, `clip`, `align`, `cover`, `waterfall`, `through`。 |
| `small-direction` | `string` | `'random'` | 懸浮小圖的滑動動畫方向 (`random`, `left`, `right`, `top`, `bottom` 等)。 |
| `small-x` | `number` | `0` | 懸浮小圖的靜態水平定位偏移量 (px)。 |
| `small-y` | `number` | `0` | 懸浮小圖的靜態垂直定位偏移量 (px)。 |
| `small-out-x` | `number` | `50` | 懸浮小圖在動畫進退場時的水平滑動位移量 (px)。 |
| `small-out-y` | `number` | `10` | 懸浮小圖在動畫進退場時的垂直滑動位移量 (px)。 |

### SliderItem Props (投影片參數)

| 參數名稱 | 型別 | 預設值 | 說明 |
|:---|:---|:---|:---|
| `image` | `string` | **必填** | 主投影片背景圖片 URL。 |
| `small` | `string` | `undefined` | 懸浮小圖 URL。不填則該張投影片不顯示小圖。 |
| `delay` | `number` | `undefined` | 該張投影片單獨的停留時間 (ms)，會覆寫主元件設定。 |
| `onRedirect` | `function` | `undefined` | 點擊該張投影片時的點擊跳轉回呼函式。 |

### GsapSlider Events (事件)

| 事件名稱 | 參數 | 說明 |
|:---|:---|:---|
| `@start` | `{ from: number, to: number }` | 當投影片轉場動畫**開始**時觸發，傳入來源與目標索引。 |
| `@end` | `activeIndex: number` | 當投影片轉場動畫**結束**時觸發，傳入當前顯示的索引。 |

---

## 🛠️ 本地開發

### 啟動 Sandbox 測試沙盒
```bash
pnpm install
pnpm dev
```
啟動後開啟 **http://localhost:5173/** 進行功能測試。

### 打包套件
```bash
pnpm build
```
編譯庫檔案並生成類型宣告 `.d.ts` 輸出至 `dist/` 目錄下。
