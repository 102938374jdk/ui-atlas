# UI 五金行

線上版：https://102938374jdk.github.io/ui-atlas/

雙擊 `index.html` 就能用，不需要安裝或連網。

- `js/lib.js`：共用樣式、配色、匯出程式碼。`js/a-*.js`～`k-*.js`：元件與整頁範例，一筆一個 `U({...})`。
- `js/m-style.js`：風格與規則（規則附出處，2026-12-26 對照 W3C 與 NN/g 原文）。
- `js/n-skills.js`：自動產生，要改請改 `tools/skills-src.tsv`，再跑 `node tools/build-skills.cjs <掃描資料夾>`。
- 測試：`node tools/test.cjs units0x`、`units1x`（每個元件＋匯出後能否執行）、`units0n`、`units1n`（夜間配色）、`flow`（操作與鍵盤）、`layout [截圖資料夾]`。一次最多跑兩段。

## Skill 安全檢查（2026-12-26）

- 53 個倉庫、984 份 skill 自動掃描，再人工看警示、自動執行的 hook、安裝腳本、連網程式。
- 沒有發現惡意指令。風險低 24、看過再裝 25、先不要裝 4。
- 沒做到：沒有逐行讀完全部程式、沒有解開壓縮檔、沒有實際執行。結果只對頁面上列出的版本有效。
- 已安裝 3 個倉庫（25 份 skill）：emilkowalski/skills `82d613b`、jakubkrehel/make-interfaces-feel-better `9aa32c0`、carmahhawwari/ui-design-brain `38f04c5`。

元件的文字與程式碼都是自己寫的。做法參考過 carmahhawwari/ui-design-brain、vercel-labs/web-interface-guidelines、emilkowalski/skills、jakubkrehel/make-interfaces-feel-better、LottieFiles/motion-design-skill，以及 W3C ARIA APG。範例中的店名、人名、數字都是虛構的。

## 12-26 新增

- `js/j2-more.js`：10 個動態元件＋文字格式編輯器。
- `js/o-guide.js`：`WORST` 極端資料（29 個元件）、`FIXES` 修毛病（23 個）、`WORDS` 動畫名詞（34 個）、`INST` 已安裝的 skill。裝了或移除 skill 要改 `INST`。
- 內容整理自 emilkowalski/skills 的 mobile-native、fix-layout-shift、break-ui、interrupt-ui、animation-vocabulary、gestures，文字和示範自己寫。
- 測試：`node tools/test.cjs guide1`（極端資料，會抓硬切和重疊）、`guide2`（修毛病、名詞、新元件操作）。
- `js/j3-glass.js`：液態玻璃按鈕、頁籤列、選單（現在共 143 個元件）。`lens()` 用 SVG 位移濾鏡折彎背景，只有 Chrome／Edge 有效，其他瀏覽器用毛玻璃。三份 `lens` 相同，改一份要一起改。
- 風格多了「產品展示台」（共 15 種），參考 VoltAgent/awesome-design-md 的 Apple 分析（第三方整理，非官方）。
- Skill 頁多 5 個蘋果風倉庫，只收錄、沒有安裝。
