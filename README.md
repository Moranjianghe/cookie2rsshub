# Cookie2RSSHub Chrome Extension

A Chrome extension to easily export social media cookies to RSSHub's `.env` configuration format.

## Features
- **One-Click Export:** Automatically detects supported sites and formats cookies.
- **Privacy First:** Runs entirely locally. No data is sent to any server.
- **Supported Sites:**
  - Bilibili (`BILIBILI_COOKIE_{uid}`)
  - Zhihu (`ZHIHU_COOKIES`)
- **Testing Sites:**
  - Weibo (`WEIBO_COOKIES`)
  - Douban (`DOUBAN_COOKIE`)
  - Instagram (`IG_COOKIE`)
  - E-Hentai (`EH_IPB_MEMBER_ID`, etc.)

## Installation

1.  Clone or download this repository.
2.  Open Chrome and go to `chrome://extensions/`.
3.  Enable **Developer mode** (top right).
4.  Click **Load unpacked**.
5.  Select the `cookie2rsshub-extension` folder.

## Usage

1.  Log in to a supported website (e.g., [bilibili.com](https://www.bilibili.com)).
2.  Click the **Cookie2RSSHub** extension icon in the toolbar.
3.  The extension will display the formatted configuration string.
4.  Click **Copy to Clipboard**.
5.  Paste the content into your RSSHub `.env` file.
6.  Restart RSSHub.

## Development

- `manifest.json`: Extension configuration.
- `popup.html` & `popup.js`: User interface logic.
- `sites.js`: Configuration for supported websites. Add new sites here.
