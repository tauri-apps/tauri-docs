---
title: Brownfield 模式
i18nReady: true
---

_**這是預設模式。**_

這是使用 Tauri 最簡單、最直接的模式，因為它盡可能與現有的前端專案相容。簡而言之，它試著不要求現有網頁前端在瀏覽器內可能使用的東西之外的任何額外事物。
並非_**所有**_在現有瀏覽器應用程式中能運作的東西都能開箱即用地運作。

如果你不熟悉一般 Brownfield 軟體開發，[Brownfield 維基百科條目]
提供了很好的摘要。對 Tauri 而言，現有軟體是目前的瀏覽器支援與行為，而不是
舊有系統。

## 設定

因為 Brownfield 模式是預設模式，它不需要設定選項。要明確設定
它，你可以使用 `tauri.conf.json` 設定檔案中的 `app > security > pattern` 物件。

```json
{
  "app": {
    "security": {
      "pattern": {
        "use": "brownfield"
      }
    }
  }
}
```

_**Brownfield 模式沒有其他設定選項。**_

[Brownfield 維基百科條目]: https://en.wikipedia.org/wiki/Brownfield_(software_development)
