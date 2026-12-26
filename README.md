<p align="center">
  <img src="icon.svg" alt="雪崩派對進度計算機" width="128" height="128" />
</p>

<h1 align="center">雪崩派對・極速之星 進度計算機</h1>

<p align="center">
  雪崩派對與極速之星活動的隊伍分數、獎勵進度與代幣期望值計算工具
</p>

## 功能

- **活動切換**：頂部切換「雪崩派對」與「極速之星」，各自使用不同配色主題；網址會帶上 `#avalanche`、`#speed-1`～`#speed-3`，可直接分享。
- **極速之星三回合**：第 1 回合 10 個獎勵（1,800 → 600,000 分）、第 2、3 回合各 11 個獎勵（10,000 → 1,700,000 分），每個回合的輸入分開儲存。
- **獎勵進度**：顯示已達階段、下一階段還差多少分與雪幣；獎勵軌道會自動捲到下一個獎勵，並標出目前與預估進度。
- **隊伍分數**：輸入自己與隊友的分數和剩餘雪幣，以 **1 雪幣 ≈ 26 分** 預估最終總分，並算出完成全部獎勵還缺多少雪幣；「詳細計算」以「目前／預估」對照表列出各項結果。
- **建議轉法**：兩個活動共用同一組轉法，依剩餘代幣（≥ 2,000、≥ 5,000）建議倍率步驟，並列出所需代幣與預期結果。
- **手機優先**：手機與平板依「隊伍分數（結果＋輸入）→ 獎勵進度 → 建議轉法」排列，輸入欄位一打開就在第一屏；頁首第一列是回首頁、活動名稱與語言，活動切換獨佔一列，語言改為精簡的「中文」按鈕（點開仍是完整語言清單）。320–414px 寬都不會出現水平捲動，約一個半螢幕即可看完。桌機維持「獎勵進度在上，隊伍分數｜建議轉法並排」。
- **自動儲存**：輸入內容即時計算並存到瀏覽器 `localStorage`。
- **多語系**：中文、English、Tiếng Việt、日本語、한국어、ไทย、Bahasa Indonesia、Español、Português。語言與其他攻略頁共用（`localStorage` 的 `coin999_lang`，只在手動切換時寫入）。
- **回首頁**：頁首左側的房子按鈕回到 [coin-schedule](https://der46.github.io/coin-schedule/) 首頁。
- **可加到主畫面**：附 SVG App 圖示與 Web App Manifest。
- **大佬群開場與 Logo 視窗**：每次開啟播放大佬群 Logo 開場動畫；點標題列印章或頁尾「大佬群」可開啟 Logo 視窗，點徽章或切換列查看各隊伍。

## 使用方式

純靜態網頁，不需要建置。因為語系檔 `i18n.json` 是用 `fetch` 載入，請用本機伺服器開啟，而不是直接雙擊 `index.html`：

```bash
npx serve .
```

或

```bash
python -m http.server 8000
```

然後在瀏覽器開啟顯示的網址即可。也可以直接部署到 GitHub Pages。

## 檔案結構

| 檔案 | 說明 |
| --- | --- |
| `index.html` | 頁面結構 |
| `style.css` | 樣式 |
| `app.js` | 計算邏輯、獎勵階段、策略建議與語系切換 |
| `i18n.json` | 各語系翻譯字串 |
| `icon.svg` | App 圖示 |
| `mark.webp` | 大佬群 Logo（開場動畫與 Logo 視窗） |
| `team-*.webp` | 四個隊伍的截圖（CM、SOF、Gangster、CM.B） |
| `manifest.webmanifest` | Web App Manifest |

## 調整設定

- 獎勵階段：修改 `app.js` 中的 `avalancheRewards` 與 `speedRewards`（門檻、翻譯 key、圖示）。
- 各活動換算比例：修改 `app.js` 中 `MODES` 的 `pointPerCoin`。
- 極速之星專用文字：`i18n.json` 的 `modeI18n.speed`，會覆蓋同 key 的一般文字。
- 代幣名稱：翻譯字串中的 `{coin}` 會自動換成該活動的 `coinName`，兩個活動共用同一句。
- 建議轉法的門檻與步驟：修改 `app.js` 中的 `STRATEGIES`（兩個活動共用）。
- 新增語系：在 `i18n.json` 加入 `languageMeta` 與對應翻譯，並在 `index.html` 的語言選單與 `app.js` 的 `LANGUAGES` 加上選項。

## 製作

© 大佬群 製作
