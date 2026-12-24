---
title: Tauri 社群成長與回饋
date: 2023-02-09
authors: [lorenzolewis, amrbashir]
excerpt: Tauri 社群調查結果與搜尋改進
image: ./tauri_community_growth_and_feedback/header.jpg
---

![社群成長與回饋主視覺圖片](./tauri_community_growth_and_feedback/header.jpg)

Tauri 度過了精彩的一年。我們[推出了 Tauri 1.0](https://tauri.app/blog/2022/06/19/tauri-1-0/)、[宣布了 Tauri Mobile 的 alpha 版本](https://tauri.app/blog/2022/12/09/tauri-mobile-alpha)，並在 2022 年 Tauri 社群調查中收集到許多來自社群與使用者的寶貴回饋。

## Tauri 社群調查結果

今年，我們收到超過 600 份 Tauri 社群調查回覆（是前一次調查回覆數的 3 倍以上）。我們要特別感謝 [Wu Yu Wei](https://github.com/wusyong) 與 [DK Liao](https://github.com/dklassic)，他們將調查從英文翻譯成簡體中文與繁體中文，讓我們能把更多社群成員及其回饋納入調查。你可以在[這裡](https://tauri.app/tauri-community-survey-2022-data.csv)下載調查的公開資料。

我們聽到了你們的回饋，並已啟動幾個專案來直接回應。首先想談的是搜尋。

## Tauri.app 上的搜尋改進

沒有搜尋，你真的找得到東西嗎？如果你的望遠鏡破裂了，你還看得見行星或星星嗎？我們知道我們的搜尋鏡片佈滿灰塵、刮痕累累；有時候感覺就像擲骰子，有些人甚至[轉而使用 ChatGPT](https://twitter.com/danielcroe/status/1619703406482059265)來找答案。

多年來，我們多次嘗試做搜尋這個專案，但也了解到它不像一開始看起來那麼簡單。Tauri 工作小組的 [Ken](https://github.com/yankeeinlondon) 以先前的 `tauri-search` 專案做了令人深受啟發的工作。他在先前的專案中建立了許多基礎與研究，讓我們理解搜尋涉及哪些面向。

---

在下一版搜尋中，我們心中有三個目標：

1. 保持可維護
2. 保持能運作
3. 保持開源

### 搜尋引擎

首先，我們需要選擇一個後端搜尋引擎來儲存並提供搜尋索引。在評估搜尋引擎時，我們希望確保使用的東西與我們重視開源軟體、體積小巧的價值觀一致。在比較並研究搜尋市場上的各家業者（也從我們先前使用 Meilisearch 的做法中學習）之後，我們決定選用 Meilisearch，因為我們知道它符合這兩個目標。

[Meilisearch](https://www.meilisearch.com) 對開源軟體充滿熱情，甚至[以 Rust 打造了他們的搜尋引擎](https://github.com/meilisearch/meilisearch)，體積非常小巧、效能出色。他們[最近宣布了 Meilisearch 1.0](https://blog.meilisearch.com/v1-enterprise-ready-stable/)，現在也為希望使用託管執行個體的人提供雲端方案。

我們決定與 Meilisearch 合作，使用他們的引擎與 Meilisearch Cloud 方案來託管我們的搜尋引擎。他們慷慨贊助了一個由他們管理的託管方案。這讓我們能專注於打造 Tauri，並知道搜尋引擎的維護與保養交到了值得信賴的人手中。

### 搜尋擷取與索引

拼圖的下一塊，是實際把內容建立索引並擷取進搜尋引擎。Tauri 工作小組的 [Fabian](https://github.com/FabianLars) 使用 Meilisearch 的 [docs-scraper](https://github.com/meilisearch/docs-scraper) 專案架設了這個專案。

先前，我們的設定會取用我們的 markdown 文件與 JavaScript AST，並用它們來建立搜尋索引。雖然這帶來快得多的索引速度，但也意味著搜尋索引與我們在網站上呈現內容的方式之間存在緊密耦合的相依性。這有時會導致搜尋結果與線上網站上的內容不同步。為了更新網站或最佳化索引器，必須有人同時了解兩者，使維護變得更加困難。

使用目前版本的爬蟲，我們可以用[單一 JSON 檔案](https://github.com/tauri-apps/tauri-docs/blob/dev/scraper.json)處理所有設定與結果微調，其餘交給爬蟲處理。我們架設了一個 GitHub action，會在我們的 CI/CD 管線中執行爬取，然後將結果傳送到我們的 Meilisearch Cloud 執行個體。

### 搜尋前端

最後一步是建立造訪 [tauri.app](https://tauri.app) 的人會互動的前端 UI。Tauri 工作小組的 [Amr](https://github.com/amrbashir) 建立了 [meilisearch-docsearch](https://github.com/tauri-apps/meilisearch-docsearch) 專案來協助這件事。這個儲存庫與 Meilisearch 1.0 相容（我們現在正在 [tauri.app](https://tauri.app) 上使用它）。

它受到 [algolia/docsearch](https://github.com/algolia/docsearch/) 與 [meilisearch/docs-searchbar.js](https://github.com/meilisearch/docs-searchbar.js/) 專案的啟發，這些專案提供了非常穩固的起步基礎。開源之美在於我們能彼此學習，並用它來回饋生態系。

為了談談一些細節，我把話交給 Amr：

---

[meilisearch/docs-searchbar.js](https://github.com/meilisearch/docs-searchbar.js/) 專案很好，但我一直覺得它可以再改進，以達到與 [algolia/docsearch](https://github.com/algolia/docsearch/) 相同的功能。我也覺得我們可以協助更新，改善 UI/UX。

[meilisearch/docs-searchbar.js](https://github.com/meilisearch/docs-searchbar.js/) 的主要痛點是：

1. 在行動裝置螢幕上，它需要 UI/UX 改進，以免搜尋結果超出畫面。
2. 在桌面上，搜尋結果通常會出現在搜尋輸入框下方，而在 [tauri.app](https://tauri.app) 的情況下，它位於右上角。這造成了糟糕的 UX，因為你得不斷在中央的頁面內容與右上角的搜尋結果之間移動視線。
3. 它缺少一個常見的按鍵綁定：`ctrl/command + K` 來啟動搜尋，`ctrl/command + K` 在 JS 生態系的文件網站中相當常見。它也無法讓你在頁面上選取文字，然後直接以該文字觸發搜尋。

我一直是 [algolia/docsearch](https://github.com/algolia/docsearch/) UI/UX 的忠實粉絲。它符合我清單上的所有功能，而我一直希望 [tauri.app](https://tauri.app) 也能有那樣的體驗。事實上，幾個月前，我試著在我們這邊修改 [meilisearch/docs-searchbar.js](https://github.com/meilisearch/docs-searchbar.js/) 的 CSS，以改善上述第 1 與第 2 點，但因為要在現有 CSS 之上建構、並爭取最高特異性（specificity）太過困難，我中途停了下來（加上 CSS 本身就很難 :wink:）。其他專案也無法以簡單的方式從我們的修改中受益。

後來，我們討論如何改進搜尋 UI 與 UX，並決定可以改進 Meilisearch 的基礎 UI。那個專案演變成了 [meilisearch-docsearch](https://github.com/tauri-apps/meilisearch-docsearch)。

### 實際運作展示

好消息是，所有這些變更都已上線！你可以在 [tauri.app](https://tauri.app) 上看到新的搜尋。我們很希望在[這篇部落格文章的 GitHub Discussion](https://github.com/tauri-apps/tauri-docs/discussions/1115)聽到你的回饋，了解哪些地方好用、哪些地方可以改進。我們邀請你不僅回報 bug，也告訴我們如果你的搜尋結果不如預期，或應該排在結果清單更前面。

![搜尋預覽](./tauri_community_growth_and_feedback/search_preview.gif)

我們想在結尾特別感謝 [Ken](https://github.com/yankeeinlondon) 最初的 Tauri Search 專案、[Amr](https://github.com/amrbashir) 的 [meilisearch-docsearch](https://github.com/tauri-apps/meilisearch-docsearch) 專案、[Fabian](https://github.com/FabianLars) 撰寫修訂版索引爬蟲並持續測試、Meilisearch 的合作與 Meilisearch Cloud 執行個體，最後感謝 Tauri 社群持續提供回饋，協助我們推動 Tauri 與社群向前邁進。

## 下一步

在接下來的一年，Tauri 工作小組很興奮能繼續朝 Tauri 2.0 邁進。我們也有一個網站改版正在進行，預計今年春季推出 beta 版。如果你想參與，可以在 [Tauri Discord](https://discord.com/invite/tauri) 聯絡我們，並在 [Mastodon](https://fosstodon.org/@TauriApps) 與 [Twitter](https://twitter.com/TauriApps) 上追蹤我們。
