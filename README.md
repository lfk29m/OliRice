# 巷口灶腳｜油飯・滷味預訂網站

Vite + Vue 3 + SCSS 單頁靜態網站，無後端。

## 本機開發

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 輸出到 dist/
```

需要 Node.js 20.19+ 或 22.12+（Vite 8 的要求）。

## 修改內容：只要改 JSON

| 檔案 | 內容 |
|---|---|
| `src/content/site.json` | 店名、印章字、Google 表單網址、Hero 與關於我們文案、聯絡方式、Footer |
| `src/content/products.json` | 商品分類與商品（名稱、規格、價格、說明、標籤、圖片、是否售完） |
| `src/content/order-steps.json` | 訂購流程四步驟 |
| `src/content/payment.json` | 匯款帳號、轉帳說明、寄送方式與注意事項 |

- **Google 表單**：改 `site.json` 的 `orderFormUrl`，所有預訂按鈕都會一起換掉。
- **照片**：JSON 的 `image` 欄位寫完整路徑，例如 `/images/products/oilrice-classic.jpg`（對應 `public/images/products/oilrice-classic.jpg`）。檔案不存在或留空時會顯示文字佔位圖。詳見 `public/images/README.md`。
- **暫停販售**：把商品的 `available` 改成 `false`，價格會顯示「已售完」。
- **印章**：`sealText` 建議 2 或 4 個字，4 個字會排成傳統由右而左的 2×2 印章。

## SEO 與預渲染

`npm run build` 使用 `vite-ssg` 在建置時把頁面輸出成完整 HTML，搜尋引擎與社群分享不需執行 JavaScript 就能讀到內容，並自動產生 `dist/robots.txt`、`dist/sitemap.xml`。

SEO 設定集中在 `src/content/site.json` 的 `seo` 欄位：

- `siteUrl`：正式網址，**綁定自訂網域後務必改成新網址**（影響 canonical、og:url、sitemap）。
- `title`、`description`：搜尋結果顯示的標題與描述。
- `ogImage`：分享預覽圖，需自行放入 `public/images/og.jpg`（建議 1200x630）。
- `business`：結構化資料（JSON-LD）。有實體店面時請填 `address`，在地搜尋才會有效；電話與 LINE、Instagram 連結會自動取自 `contact`。

## 部署到 Cloudflare Pages

1. 推上 GitHub：
   ```bash
   git init -b master
   git add .
   git commit -m "init"
   git remote add origin https://github.com/<你的帳號>/oilrice.git
   git push -u origin master
   ```
2. Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git，選這個 repo。
3. 建置設定：
   - Framework preset：`Vue`（或 None）
   - Build command：`npm run build`
   - Build output directory：`dist`
   - Production branch：`master`
4. 之後推送到 `master` 就會自動發佈；其他分支會產生預覽網址。

Node 版本由根目錄的 `.node-version` 指定為 22。
