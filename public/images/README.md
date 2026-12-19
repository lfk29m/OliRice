# 圖片

圖片路徑寫在 `src/content/*.json` 的 `image` 欄位，填從網站根目錄開始的完整路徑。

| 用途 | 預設路徑 | 建議尺寸 |
|---|---|---|
| 首頁主視覺 | `/images/hero.jpg`（site.json → hero.image） | 1200×1500 直式 |
| 商品圖 | `/images/products/<商品id>.jpg`（products.json → items[].image） | 800×800 正方形 |

- `/images/xxx.jpg` 對應到專案的 `public/images/xxx.jpg`。
- 依預設檔名放檔案就會自動顯示；想用別的檔名或 .webp，直接改 JSON 的路徑。
- 也可以填外部網址（https://...）。
- 留空字串或檔案不存在時，會顯示文字佔位圖。
- 單張建議 300KB 以內。
