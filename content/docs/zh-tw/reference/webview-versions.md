---
title: Webview 版本
sidebar:
  order: 1
i18nReady: true
---

## WebView2 (Windows)

Tauri 使用 WebView2，它以 Microsoft Edge 為基礎，因此也是以 Chromium 為基礎。WebView2 可以自行更新，因此在所有 Windows 目標平台上，你都能確保使用到相對較新的 Chromium 版本。

WebView2 支援 Windows 7 及更新版本，並已預先安裝在 Windows 11 上。在比 Windows 11 更舊的版本上，Tauri 產生的安裝程式會負責確保系統上已安裝 WebView2。

## Android WebView (Android)

Tauri 使用系統的 [Android WebView](https://developer.chrome.com/docs/webview)，它以 Chromium 為基礎。Tauri 不會將 WebView 隨你的應用程式一同封裝，因此執行階段版本取決於裝置目前所選的 WebView 提供者。

在大多數正式版 Android 裝置上，WebView 是一個可更新的系統元件。有些 Android 映像檔可能會使用不同的預先安裝提供者，或允許在開發人員設定中切換提供者，因此網頁平台的支援程度與該提供者的 Chromium/WebView 版本息息相關。

若要查看開發版建置所使用的版本，請開啟 [Android 網頁檢查器](/zh-tw/develop/#開啟-web-inspector)，並使用 Chrome DevTools 檢查執行中的 WebView。你也可以在 Android 的開發人員設定中，查看所選的 WebView 提供者與應用程式版本。

## WebKit (macOS, iOS, & Linux)

Tauri 在 macOS 上使用 WebKit（透過 [WKWebView](https://developer.apple.com/documentation/webkit/wkwebview?language=objc)），在 Linux 上則是透過 `webkit2gtk` 使用 WebKit。

### 解讀 WebKit 版本號碼

WebKit 的版本號碼相當複雜，因此以下提供一些有助於理解它們的資訊。

WebKit 版本號碼由 5 個區段組成，並帶有一個數字前綴，用來表示 WebKit 是為哪個作業系統建置的：

> `$(SYSTEM_VERSION_PREFIX)$(MAJOR_VERSION).$(MINOR_VERSION).$(TINY_VERSION).$(MICRO_VERSION).$(NANO_VERSION)`

這個數字前綴稱為 `SYSTEM_VERSION_PREFIX`，似乎只會出現在 macOS 與 iOS 的建置中（Linux 則沒有）。此外，如果最後兩個區段都是 `0`，則可以省略（因此像 `613.2.7.0.0` 這樣的版本會被稱為 `613.2.7`）。

舉例來說，macOS Monterey（12.x）上 Safari 15.5 所附帶的 WebKit 版本，其版本號碼為 `17613.2.7.1.8`。你可以這樣解讀它：

- `SYSTEM_VERSION_PREFIX`: 17
- `MAJOR_VERSION`: 613
- `MINOR_VERSION`: 2
- `TINY_VERSION`: 7
- `MICRO_VERSION`: 1
- `NANO_VERSION`: 8

以下是 `SYSTEM_VERSION_PREFIX` 各值所對應的內容：

| macOS 版本 | `SYSTEM_VERSION_PREFIX` |
| ------------- | ----------------------- |
| sdk=iphone\*  | 8                       |
| 14.0          | 19                      |
| 13.0          | 18                      |
| 12.0          | 17                      |
| 11.0          | 16                      |
| 10.15         | 15                      |
| 10.14         | 14                      |
| 10.13         | 13                      |
| 10.12         | 12                      |
| 10.11         | 11                      |

### macOS & iOS

在 macOS 上，Tauri 使用自 10.10 版（Yosemite）起便預先安裝在 macOS 中的 webview。它被視為核心元件，因此會隨著作業系統的定期更新一同更新。這表示不受支援的 macOS 版本**不會**收到 WebKit 更新。

若要找出你的 macOS 版本上 `WKWebView` 所使用的 WebKit 版本，你可以在終端機中使用這個指令：

```shell
awk '/CFBundleVersion/{getline;gsub(/<[^>]*>/,"");print}' /System/Library/Frameworks/WebKit.framework/Resources/Info.plist
```

#### Safari 中的 WebKit 版本

下表將作業系統版本對應到相應的 WebKit 與 Safari 版本，讓你可以使用 [caniuse](https://caniuse.com) 之類的網站，來判斷某個特定的網頁平台功能是否受到支援。

| 作業系統名稱 | 作業系統版本                     | WebKit 版本      | Safari 版本    | 備註                                                         |
| ----------- | -------------------------------- | ---------------- | -------------- | ------------------------------------------------------------- |
| Sonoma      | 14.0（Beta）                      | 616.1.14.11.11   | 17.0           | 已在 2023 年 M2 14" MacBook Pro 上驗證                         |
| Ventura     | 13.4.1                           | 615.2.9.11.7     | 16.5.1         | 已在 2023 年 M2 14" MacBook Pro 上驗證                         |
|             | 13.3.1                           | 615.1.26.11.23   |                | 已在 2023 年 M2 14" MacBook Pro 上驗證                         |
|             | 13.3                             | 615.1.26.11.22   | 16.4           | 已在 2023 年 M2 14" MacBook Pro 上驗證                         |
|             | 13.2.1                           | 614.4.6.1.6      |                |                                                               |
|             | 13.2                             | ?                | 16.3           |                                                               |
|             | 13.1                             | 614.3.7.1.5      | 16.2           | 已在 2020 年 M1 13" MacBook Pro 上驗證                         |
|             | 13.0.1                           |                  |                | 已在 2020 年 M1 13" MacBook Pro 上驗證                         |
|             | 13.0                             | 614.2.9.1.12     | 16.1           | 已在 2020 年 M1 13" MacBook Pro 上驗證                         |
| Monterey    | 12.6                             |                  |                | 已在 2020 年 M1 13" MacBook Pro 上驗證                         |
|             | 12.5.1                           | 613.3.9.1.16     | 15.6.1         | 已在 2020 年 M1 13" MacBook Pro 上驗證                         |
|             | 12.5                             | [613.3.9.1.5]    | 15.6           | 已在 2020 年 M1 13" MacBook Pro 上驗證                         |
|             | 12.4                             | [613.2.7.1.8]    | 15.5           | 已在 2020 年 M1 13" MacBook Pro 上驗證                         |
|             | 12.3.1                           | [613.1.17.1.13]  |                |                                                               |
|             | 12.3                             | [613.1.17.1.6]   | 15.4           |                                                               |
|             | 12.2.1                           | [612.4.9.1.8]    |                |                                                               |
|             | 12.2                             | [612.4.9.1.5]    | 15.3           |                                                               |
|             | 12.1.1                           |                  |                |                                                               |
|             | 12.1                             | [612.3.6.1.6]    | 15.2           |                                                               |
|             | 12.0.1                           | [612.2.9.1.20]   | 15.1           |                                                               |
|             | 12.0                             | [612.1.29.41.4]  | 15.0           |                                                               |
| Big Sur     | 11.6.7                           |                  |                |                                                               |
|             | 11.6.6                           |                  |                |                                                               |
|             | 11.6.5                           |                  |                |                                                               |
|             | 11.6.2                           |                  |                |                                                               |
|             | 11.6.1                           |                  |                |                                                               |
|             | 11.6                             |                  |                |                                                               |
|             | 11.5.2                           | [611.3.10.1.6]   |                |                                                               |
|             | 11.5.1                           |                  |                |                                                               |
|             | 11.5                             | [611.3.10.1.3]   | 14.1.2         |                                                               |
|             | 11.4                             | [611.2.7.1.4]    | 14.1.1         |                                                               |
|             | 11.3.1                           |                  |                |                                                               |
|             | 11.3                             | [611.1.21.161.3] | 14.1           | 24" M1 iMac 取得了一個特殊的 WebKit 版本 [611.1.21.1.12] |
|             | 11.2.3                           | [610.4.3.1.7]    |                |                                                               |
|             | 11.2.2                           |                  |                |                                                               |
|             | 11.2.1                           |                  |                |                                                               |
|             | 11.2                             | [610.4.3.1.4]    | 14.0.3         |                                                               |
|             | 11.1                             | [610.3.7.1.9]    | 14.0.2         |                                                               |
|             | 11.0.1                           | [610.2.11.51.8]  |                |                                                               |
|             | 11.0                             | [610.2.11.1.3]   | 14.0.1         | Safari 14.0 僅曾在 iPhone 上提供                |
| Catalina    | 10.15.7 安全性更新 2022-004 | [609.4.1.1.1]    |                |                                                               |
|             | 10.15.7                          | [609.4.1]        | 13.1.3         |                                                               |
|             | 10.15.6                          | [609.3.5.1.3]    | 13.1.2         |                                                               |
|             | 10.15.5                          | [609.2.9.1.2]    | 13.1.1         |                                                               |
|             | 10.15.4                          | [609.1.20.111.8] | 13.1           |                                                               |
|             | 10.15.3                          | [608.5.11]       | 13.0.5         |                                                               |
|             | 10.15.2                          | [608.4.9.1.3]    | 13.0.4         |                                                               |
|             | 10.15.1                          | [608.3.10.1.4]   | 13.0.3         | 已在 2014 年 15" MacBook Pro 上驗證                            |
|             | 10.15                            | [608.2.30.1.1]   | 13.0.2         |                                                               |
| Mojave      | 10.14.6                          | [608.1.49]       | 13.0           |                                                               |
|             | 10.14.4                          | [607.1.40.1.5]   | 12.1           |                                                               |
|             | 10.14.3                          | [606.4.5]        | 12.0.3         |                                                               |
|             | 10.14.2                          | [606.3.4]        | 12.0.2         |                                                               |
|             | 10.14.1                          | [606.2.104.1.1]  | 12.0.1         |                                                               |
|             | 10.14                            | [606.2.11]       | 12.0           |                                                               |
| High Sierra | 10.13.6                          | [605.3.8]        | 11.1.2         |                                                               |
|             | 10.13.5                          | [605.2.8]        | 11.1.1         |                                                               |
|             | 10.13.4 安全性更新 2018-001 | [605.1.33.1.4]   | 11.1           |                                                               |
|             | 10.13.4                          | [605.1.33.1.2]   | 11.1           |                                                               |
|             | 10.13.3                          | [604.5.6]        | 11.0.3         |                                                               |
|             | 10.13.2 補充更新      | [604.4.7.1.6]    | 11.0.2         | 27" iMac Pro 取得了一個特殊的 WebKit 版本 [604.4.7.10.6] |
|             | 10.13.2                          | [604.4.7.1.3]    | 11.0.2         | 27" iMac Pro 取得了一個特殊的 WebKit 版本 [604.4.7.10.4] |
|             | 10.13.1                          | [604.3.5]        | 11.0.1         |                                                               |
|             | 10.13                            | [604.1.38.1.6]   | 11.0           |                                                               |

[613.3.9.1.5]: https://github.com/WebKit/WebKit/blob/7f88b99524540e94abcdef4d45c1c0324d63fb56/Source/WebKit/Configurations/Version.xcconfig
[609.1.20.111.8]: https://github.com/WebKit/WebKit/blob/5c90480a38a86464b6b421c2fd28c744b43a4faa/Source/WebKit/Configurations/Version.xcconfig
[609.2.9.1.2]: https://github.com/WebKit/WebKit/blob/ca54d252f3416c3ec64f80a084cb5c4ff7ba24f1/Source/WebKit/Configurations/Version.xcconfig
[609.4.1]: https://github.com/WebKit/WebKit/blob/cb927e6151b5ef49c9ccfb13018f51471f8f1035/Source/WebKit/Configurations/Version.xcconfig
[609.4.1.1.1]: https://github.com/WebKit/WebKit/blob/8df64286794c38efa4697b7c24658cb85204a070/Source/WebKit/Configurations/Version.xcconfig
[609.3.5.1.3]: https://github.com/WebKit/WebKit/blob/30fc8a44f087596c60e98adb434c0b98eccb61bb/Source/WebKit/Configurations/Version.xcconfig
[610.4.3.1.7]: https://github.com/WebKit/WebKit/blob/248c3283ebdec8bd8ae05d4d1d56390b0da28f27/Source/WebKit/Configurations/Version.xcconfig
[610.4.3.1.4]: https://github.com/WebKit/WebKit/blob/b152d7889c786689406f203cc4eefea509a90302/Source/WebKit/Configurations/Version.xcconfig
[610.3.7.1.9]: https://github.com/WebKit/WebKit/blob/62e4387a5eab36ed075961d9ee9971f8c01a55bd/Source/WebKit/Configurations/Version.xcconfig
[611.1.21.1.12]: https://github.com/WebKit/WebKit/blob/5aebddad42f6572ffb20d1cd1be8d22be9cf0101/Source/WebKit/Configurations/Version.xcconfig
[610.2.11.51.8]: https://github.com/WebKit/WebKit/blob/388eae2d649eaecadaa11e1edc4248e54db583f7/Source/WebKit/Configurations/Version.xcconfig
[610.2.11.1.3]: https://github.com/WebKit/WebKit/blob/f11e10bcbb474d8c65a870cc680b0964d6529748/Source/WebKit/Configurations/Version.xcconfig
[611.1.21.161.3]: https://github.com/WebKit/WebKit/blob/7aaa117b91a6822c40761d6f4da2e3d27627602f/Source/WebKit/Configurations/Version.xcconfig
[611.2.7.1.4]: https://github.com/WebKit/WebKit/blob/200180885a516f378d0253ffc7b950f98b3f9810/Source/WebKit/Configurations/Version.xcconfig
[611.3.10.1.6]: https://github.com/WebKit/WebKit/blob/54099b931b220cf75dea154bb2e84a6a0582e87c/Source/WebKit/Configurations/Version.xcconfig
[611.3.10.1.3]: https://github.com/WebKit/WebKit/blob/7253374f3302a64a15482d5303925d0cfa5eb610/Source/WebKit/Configurations/Version.xcconfig
[612.1.29.41.4]: https://github.com/WebKit/WebKit/blob/983520ffb8f364ee765d081e0f51b6b66da3945b/Source/WebKit/Configurations/Version.xcconfig
[612.2.9.1.20]: https://github.com/WebKit/WebKit/blob/0c76deb88d1c3b290ea6f8edf469929d08afe53c/Source/WebKit/Configurations/Version.xcconfig
[612.3.6.1.6]: https://github.com/WebKit/WebKit/blob/2d561c2c5b8c1d12d85a6e52fe7e7e83ff179a15/Source/WebKit/Configurations/Version.xcconfig
[612.4.9.1.8]: https://github.com/WebKit/WebKit/blob/cf0263b49d5753432d651e14537ed44e6185dc16/Source/WebKit/Configurations/Version.xcconfig
[612.4.9.1.5]: https://github.com/WebKit/WebKit/blob/c4c7b01e26d3142b0e0d456381c6d313399c3269/Source/WebKit/Configurations/Version.xcconfig
[613.2.7.1.8]: https://github.com/WebKit/WebKit/blob/b85867ab0dadcd371dd9859feff9033885748d47/Source/WebKit/Configurations/Version.xcconfig
[613.1.17.1.13]: https://github.com/WebKit/WebKit/blob/8b92a7625ab76aed000ee5a3a1f6b68b20404449/Source/WebKit/Configurations/Version.xcconfig
[613.1.17.1.6]: https://github.com/WebKit/WebKit/blob/151e184ecb1d669996ac6139f28640b1c71184e1/Source/WebKit/Configurations/Version.xcconfig
[608.5.11]: https://github.com/WebKit/WebKit/blob/e0e5c8297429016745b55545b1454f02e40d83e1/Source/WebKit/Configurations/Version.xcconfig
[608.4.9.1.3]: https://github.com/WebKit/WebKit/blob/37f92d461f8ff74ea5cbe8f0baac0b8c8f1f6e19/Source/WebKit/Configurations/Version.xcconfig
[608.3.10.1.4]: https://github.com/WebKit/WebKit/blob/ba26f5d986fca25516e6e72bc35c89905b1ed39a/Source/WebKit/Configurations/Version.xcconfig
[608.2.30.1.1]: https://github.com/WebKit/WebKit/blob/7b6a3e211037e2580cec885316f027a4b5b11b2d/Source/WebKit/Configurations/Version.xcconfig
[608.1.49]: https://trac.webkit.org/browser/webkit/releases/Apple/Safari%2013.0/WebKit/Configurations/Version.xcconfig
[607.1.40.1.5]: https://trac.webkit.org/browser/webkit/releases/Apple/Safari%2012.1/WebKit/Configurations/Version.xcconfig
[606.4.5]: https://github.com/WebKit/WebKit/blob/a833f886f9bd68c279322104c27498245d5b8dfb/Source/WebKit/Configurations/Version.xcconfig
[606.3.4]: https://github.com/WebKit/WebKit/blob/676f488e26ea1f872a9b69756c17d417b5317f52/Source/WebKit/Configurations/Version.xcconfig
[606.2.104.1.1]: https://github.com/WebKit/WebKit/blob/244ed4eb99ff394551c3d38fec58c1848b0ecdc3/Source/WebKit/Configurations/Version.xcconfig
[606.2.11]: https://trac.webkit.org/browser/webkit/releases/Apple/Safari%2012.0/WebKit/Configurations/Version.xcconfig
[605.1.33.1.2]: https://github.com/WebKit/WebKit/blob/25c0a6e3ca8e4a2dd41d4dcf52d70f27a912fef4/Source/WebKit/Configurations/Version.xcconfig
[604.3.5]: https://trac.webkit.org/browser/webkit/releases/Apple/Safari%2011.0.1/WebKit/Configurations/Version.xcconfig
[604.1.38.1.6]: https://github.com/WebKit/WebKit/blob/62f5206fadd2fd99c6e3060df4f57a7b7ddbbd1e/Source/WebKit/Configurations/Version.xcconfig
[604.4.7.1.3]: https://github.com/WebKit/WebKit/blob/abe6ee6ad0f8fe44bd9ba476c818e4905c921ad3/Source/WebKit/Configurations/Version.xcconfig
[604.5.6]: https://github.com/WebKit/WebKit/blob/3f76b1214e0deb75a2f813be9bd96b56d9da84df/Source/WebKit/Configurations/Version.xcconfig
[604.4.7.10.4]: https://github.com/WebKit/WebKit/blob/1122bda2378b8a88d24b01a585f17e4286f14752/Source/WebKit/Configurations/Version.xcconfig
[604.4.7.10.6]: https://github.com/WebKit/WebKit/blob/00051d7d17eb097dd60908d93a94a072080dec08/Source/WebKit/Configurations/Version.xcconfig
[604.4.7.1.6]: https://github.com/WebKit/WebKit/blob/68ee2c6176b6d03fbee855cd727c9cf9b09314b1/Source/WebKit/Configurations/Version.xcconfig
[605.1.33.1.4]: https://github.com/WebKit/WebKit/blob/69c0509d70d600dedaf55f448db8d887908b218c/Source/WebKit/Configurations/Version.xcconfig
[605.2.8]: https://github.com/WebKit/WebKit/blob/66a695280db148a4f8306c95c62e891b34ff3f86/Source/WebKit/Configurations/Version.xcconfig
[605.3.8]: https://github.com/WebKit/WebKit/blob/266f0468e067e0c2c0e1209313a34bdf5926aa38/Source/WebKit/Configurations/Version.xcconfig

### Linux

Linux 生態系的多樣性，使得要彙整各發行版上 WebKitGTK 的準確資訊非常困難。下表只列出了最常用的發行版及其 WebKit 版本，而且非常不完整。你應該一律查看你的發行版的儲存庫，以取得最新資訊。

| 發行版                                                            | `webkitgtk` 版本 | WebKit 版本 | 對應的 Safari 版本 |
| ----------------------------------------------------------------- | ------------------- | -------------- | ----------------- |
| Debian 11（含更新）, Ubuntu 20.04（含更新）, Ubuntu 22.04 | 2.36                | [614.1.6]      | TP 140 (16.0)     |
| Debian 10（含更新）                                           | 2.34                | [613.1.1]      | 15.4              |
| Debian 11, Ubuntu 18.04（含更新）, centos 8（non-stream）      | 2.32                | [612.1.6]      | 15.0              |
| Ubuntu 20.04                                                      | 2.28                | [610.1.1]      | 14.0              |
| Debian 9（含 backport）, Debian 10                               | 2.24                | [608.1.6]      | 13.0              |
| Ubuntu 18.04                                                      | 2.20                | [606.1.4]      | 12.0              |

[614.1.6]: https://trac.webkit.org/browser/webkit/releases/WebKitGTK/webkit-2.36/Source/WebKit/Configurations/Version.xcconfig
[613.1.1]: https://trac.webkit.org/browser/webkit/releases/WebKitGTK/webkit-2.34/Source/WebKit/Configurations/Version.xcconfig
[612.1.6]: https://trac.webkit.org/browser/webkit/releases/WebKitGTK/webkit-2.32/Source/WebKit/Configurations/Version.xcconfig
[610.1.1]: https://trac.webkit.org/browser/webkit/releases/WebKitGTK/webkit-2.28/Source/WebKit/Configurations/Version.xcconfig
[608.1.6]: https://trac.webkit.org/browser/webkit/releases/WebKitGTK/webkit-2.24/Source/WebKit/Configurations/Version.xcconfig
[606.1.4]: https://trac.webkit.org/browser/webkit/releases/WebKitGTK/webkit-2.20/Source/WebKit/Configurations/Version.xcconfig
