# Easy Batoto Reloader

**Easy Batoto Reloader** is a lightweight Google Chrome extension (Manifest v3) designed to fix image loading issues on Bato.to and its many mirror sites. It automatically detects broken image sources and applies technical fixes to ensure a seamless reading experience.

## 🚀 Features

- **Subdomain Correction:** Automatically switches problematic `//k` subdomains to working `//n` mirrors.
- **Hotlink Fix:** Sets `referrerPolicy` to `no-referrer` for images to bypass domain-based blocking.
- **Dynamic Loading Support:** Uses a `MutationObserver` to detect and fix images that load dynamically as you scroll.
- **Ultra Lightweight:** Minimal resource usage with an optimized script execution.
- **Wide Compatibility:** Supports over 60+ Bato mirrors (ato.to, bato.to, mangatoto.com, etc.).

## 🛠️ How it Works

The extension monitors the web page and identifies images containing specific patterns used by the Batoto CDN (e.g., images containing `.mb` and the `//k` subdomain). 

1. **Subdomain Swap:** It replaces the broken host prefix.
2. **Referrer Stripping:** It forces the browser to hide the origin URL, preventing the CDN from blocking the request.
3. **Continuous Monitoring:** It watches for DOM changes to handle "Long Strip" or "Infinite Scroll" reading modes.

## 📥 Installation

Since this is a custom tool, you can install it via Chrome's Developer Mode:

1. **Download** or clone this repository to your local machine.
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **"Developer mode"** in the top right corner.
4. Click **"Load unpacked"**.
5. Select the folder containing the extension files (`manifest.json`, `content.js`, etc.).

## 🌐 Supported Domains

The extension is configured to run on a vast list of mirrors, including but not limited to:
- `bato.to`, `bato.ac`, `bato.sh`, `bato.to`, `bato.si`
- `mangatoto.com`, `mangatoto.org`, `mangatoto.net`
- `readtoto.com`, `batocomic.org`
- Various `.to` mirrors (ato, dto, fto, hto, jto, lto, etc.)

## 📄 License

This project is open-source. Feel free to fork and modify it for personal use.

---
*Disclaimer: This extension is not affiliated with the Batoto staff. It is a community-made tool to improve user experience.*
