# 🍎 ApexApple: 极致全能跨端代理配置规范

> **释放全平台设备的全部潜能 · 苹果与跨端高级用户的终极分流体验**  
> 一套精心打磨、经历海量网络抓包实测（微信/字节/腾讯/小红书/苹果生态）验证的工业级分流体系。  
> 完美统一 **Clash (Mihomo)**、**Loon**、**Shadowrocket (小火箭)** 三端逻辑与交互体验。

---

## ✨ 核心设计哲学

- **零配置负担，开箱即用**：告别繁琐的节点筛选与策略调试，导入订阅或配置文件即刻畅享丝滑分流。
- **三端 100% 体验对齐**：同一套分流体系、一致的策略组命名、匹配规范与精致的高清渐变图标体系。
- **真·零 DNS 泄露架构**：双轨 DoH 专线隔离，国内走阿里/腾讯 DoH 秒开，海外与节点查询全加密，彻底阻断运营商监听。
- **精准前锋 + 广域防空网**：
  - **前锋精准放行**：内置微信、腾讯、字节（豆包）、阿里、百度专属规则与 UA / ASN 特征，杜绝误代理。
  - **广域防空网**：Loon / Shadowrocket 内置 11 万+ 条全量国内域名库与权威 IP-CIDR 兜底；Clash 通过 `GEOIP,CN` 分流规则与 `geosite:cn` 国内 DoH 策略保障国内直连不绕路。
- **双轨优雅控制**：
  - **日常省心**：默认自动优选低延迟专线（`url-test` 自动测速）；Clash 与 Loon 均采用分国自动测速引擎（`⚡`）封装架构。
  - **随时掌控**：保留纯手动点选组（`🕹` 标识，Clash 与 Loon 均为 100% 纯 `select` 零自动漂移），随时在多机场节点中精确定位并锁定干净落地 IP。

---

## 🧭 三端配置文件矩阵

| 客户端平台 | 推荐配置文件 / 订阅配置 | 架构特点 |
| :--- | :--- | :--- |
| **Loon (iOS / macOS)** | [`config/loon/loon_clash.conf`](./config/loon/loon_clash.conf) | 1:1 对齐 Clash 40 组双轨架构（顶部 31 个 `select` 交互组 + 底部 9 个 `url-test` 自动测速引擎沉底）、原生双轨 DoH、大小写不敏感多别名正则与高纯直塞、全套高清 PNG 图标与权威上游规则库 |
| **Shadowrocket (小火箭)** | [`config/shadowrocket/shadowrocket.conf`](./config/shadowrocket/shadowrocket.conf) | 1:1 移植 Loon 架构，原生 DOMAIN-SET 高效检索、全加密双轨 DoH 零回落泄露 |
| **Clash / Mihomo** | [`config/paraspace_clash.ini`](./config/paraspace_clash.ini) + [`clash_rule_base.yaml`](./config/clash_rule_base.yaml) + [`clash_server_submod.js`](./scripts/clash_server_submod.js) | Subconverter 订阅转换模板，自动（⚡）/纯手动（🕹）双轨解耦（40 组 / 顶层精简 31 卡片），服务端统一 `subMod` 注入图标/隐藏/超时，客户端零覆写脚本开箱即用 |

---

## 🚀 极速上手使用指南

### 1. Loon (iOS / macOS)

1. 打开 **Loon** App，点击底部导航栏的 **「配置」**。
2. 选择 **「从 URL 下载配置」**（Download from URL）。
3. 粘贴本仓库的 Loon 原始配置文件链接：
   ```text
   https://raw.githubusercontent.com/LMuniverse/ApexApple_AE1/main/config/loon/loon_clash.conf
   ```
   *(国内网络环境可使用加速镜像：`https://gh-proxy.com/...`)*
4. 下载成功后激活该配置。
5. 在 **「节点」** 页面直接添加你自己的真实机场订阅链接即可开始使用，Loon 会自动通过内置 10 个 `[Remote Filter]` 正则筛选器将节点挂载至全部 40 个策略组。
   - **1:1 对齐 Clash 双轨 40 组布局**：顶部集中排布全部 **31 个 `select` 交互策略组**（含 3 个核心入口 + 21 个业务分流组 + 7 个 `xx手动 🕹` 零漂移区域组），底部统一沉底收纳 **9 个 `url-test` 自动测速引擎**（`🇭🇰 香港自动 ⚡`～`🌏 全球自动 ⚡`、`⚡ 全局自动`、`⚡ 非港自动`，无需日常手动点选）。
   - **高纯节点直塞与零误筛**：`💬 AI&谷歌 (务必固定节点)` 与 `TikTok (务必固定节点)` 均采用 `⚡ 非港自动` + `非港高纯节点`（自动识别家宽/住宅/原生等高纯标签并排除港/澳/中/俄）+ 6 个非港 `xx手动 🕹` + `👋 手动切换` + `🚩 节点选择` 的防呆排布；`台湾节点` 严格防大陆 `🇨🇳` 节点误入，`全部节点` 仅过滤纯提示/公告条幅，不误伤含 `校园`、`流量`、`游戏` 等字样的正常节点。

---

### 2. Shadowrocket (小火箭)

1. 打开 **Shadowrocket** App，点击底部 **「配置」** 标签。
2. 点击右上角的 **`+`**，在 URL 框中粘贴：
   ```text
   https://raw.githubusercontent.com/LMuniverse/ApexApple_AE1/main/config/shadowrocket/shadowrocket.conf
   ```
3. 点击 **「下载」**，下载完成后在本地配置文件列表中找到并勾选选中。
4. 随后在首页正常添加或更新你的节点订阅即可，策略组与规则会自动关联生效。

---

### 3. Clash / Clash Verge / Mihomo

本方案采用标准 Subconverter 规则模板（自动优选 `⚡` 与纯手动固定 `🕹` 双轨解耦架构）：
1. 打开你的订阅转换面板或后端生成器。
2. 基础配置模板参数填入：
   ```text
   https://gh-proxy.com/https://raw.githubusercontent.com/LMuniverse/ApexApple_AE1/refs/heads/main/config/clash_rule_base.yaml
   ```
3. 外部规则配置文件参数填入：
   ```text
   https://gh-proxy.com/https://raw.githubusercontent.com/LMuniverse/ApexApple_AE1/refs/heads/main/config/paraspace_clash.ini
   ```
4. **（服务端订阅下发 · 单一维护源）** 在统一订阅下发系统 / 转换后端的脚本钩子中挂载 [`scripts/clash_server_submod.js`](./scripts/clash_server_submod.js)（`subMod` 入口）：
   ```text
   https://gh-proxy.com/https://raw.githubusercontent.com/LMuniverse/ApexApple_AE1/main/scripts/clash_server_submod.js
   ```
   - **全端零配置开箱即用**：在服务端生成 YAML 时一次性完成增强，Clash Verge Rev / Mihomo Party / FlClash 等所有客户端直接导入订阅即可生效，**无需在客户端手动安装任何覆写或扩展脚本**。
   - 为全部 40 个 Clash 策略组注入高清 SVG / PNG 图标（含 10 个旧版组名兼容、YAML `\Uxxxxxxxx`/`\uxxxx` 转义解码与 `U+FE0F` 双向归一化）。
   - 自动为底层 9 个 `url-test` 自动测速引擎组注入 `hidden: true`，让所有 Clash / Mihomo 客户端顶层界面始终保持 **31 张清爽卡片**（隐藏组在 `♻️ 自动选择`、`💬 AI&谷歌 (务必固定节点)`、`TikTok (务必固定节点)` 内依然 100% 可见、可点击并实时显示当前 `now` 节点与延迟，同时从根源杜绝误点开 `url-test` 卡片去按易失效的图钉）。
   - 自动为 `url-test` 组补齐 `timeout: 8000`（8 秒），吸收 `unified-delay: true` 双次 HEAD 探测耗时，降低瞬时抖动误判（不覆盖已有字段，保守 JS 语法兼容 Goja / QuickJS / Sublink 等嵌入式引擎）。
   - *(纯 Subconverter 无 `subMod` 场景同样完整可用：9 个 `url-test` 组统一收纳在配置最底部，以醒目的 `自动 ⚡` 区分，且遵循 Mihomo 默认 `lazy: true`，未选中的地区零定时探测。)*
5. 点击生成订阅并在任意 Clash / Mihomo 客户端中一键导入即可使用。

#### 🧩 Clash 双轨架构设计（Option 1B）

- **自动测速轨（`♻️ 自动选择` + 9 个内部 `url-test` 引擎组）**：
  - `♻️ 自动选择` 本身是 `select` 分国切换器，按序包含 **7 个分国自动测速组优先**（`🇭🇰 香港自动 ⚡`、`🇹🇼 台湾自动 ⚡`、`🇯🇵 日本自动 ⚡`、`🇰🇷 韩国自动 ⚡`、`🇸🇬 新加坡自动 ⚡`、`🇺🇸 美国自动 ⚡`、`🌏 全球自动 ⚡`），末尾兜底 `⚡ 全局自动` 与 `⚡ 非港自动`（若所购机场不含香港节点，在 `♻️ 自动选择` 中切至对应国家或末尾 `⚡ 全局自动` 即可）。
  - 21 个业务策略组**绝不直接暴露** 7 个 `xx自动 ⚡` 组，彻底消除日常操作误触自动测速的风险；仅 `💬 AI&谷歌 (务必固定节点)` 与 `TikTok (务必固定节点)` 默认首位指向 `⚡ 非港自动` 以兼顾小白零配置开箱体验。
- **纯手动零漂移轨（7 个 `xx手动 🕹` + `👋 手动切换`）**：
  - `🇭🇰 香港手动 🕹`、`🇹🇼 台湾手动 🕹`、`🇯🇵 日本手动 🕹`、`🇰🇷 韩国手动 🕹`、`🇸🇬 新加坡手动 🕹`、`🇺🇸 美国手动 🕹`、`🌏 全球手动 🕹` 全部为纯 `select` 策略组（**0% 自动漂移**，绝不因 300 秒测速波动或临时超时跳去低延迟脏 IP）。
  - 7 个区域组采用精准多别名正则分流（覆盖深港/广港/HKT/HKBN/CMHK、深台/Hinet、广韩、深新、美西/盐湖城等常见命名并防误匹配），配合 `👋 手动切换` 全节点直选组保留全部节点无遗漏，随时按需定位并锁定干净落地节点。
- **高风控业务精简防呆（第一场景高纯直塞）**：
  - `💬 AI&谷歌 (务必固定节点)` 与 `TikTok (务必固定节点)` 采用三段式排布：**首位 `⚡ 非港自动`**（照顾小白开箱即用并避免众人挤爆第一台家宽）→ **紧接服务端直塞 `<30 分` 非锁区高纯节点**（占位符 `__PURITY_UNDER30_NON_HK__`，严格按 **家宽 → 原生 → 其余 `<30 分`** 评分升序排列，供一键手动固定）→ **底部保留 6 个非港 `xx手动 🕹` + `👋 手动切换` + `🚩 节点选择` 逃生通道**；`⚡ 非港自动` 精准排除港/澳/中/俄节点同时保留 `CN2` / `大陆优化` / `🇨🇳 台湾`。
  - `clash_rule_base.yaml` 内置 `profile.store-selected: true`、`ntp` 对时以及 `keep-alive-idle: 15` / `keep-alive-interval: 15` 连接保活参数。
- **境外 QUIC 精准阻断**：
  - `paraspace_clash.ini` 在 `private` 直连规则之后、广告与业务分流之前插入 `AND,((NETWORK,UDP),(DST-PORT,443),(NOT,((GEOSITE,cn))),(NOT,((GEOIP,CN,no-resolve))))` → `REJECT`：强制境外/代理流量通过 Happy Eyeballs 快速回落至 HTTP/2 TCP（避免 QUIC-in-TCP 与 Hysteria2 QUIC-in-QUIC 双重拥塞控制竞争，且 `no-resolve` 不触发额外 DNS 解析），同时保留 `subhub*.tsmoe.com`、`private` 局域网/内网穿透以及 `GEOSITE,cn` / `GEOIP,CN` 原生国内 QUIC 流量。

#### 🛡️ 高要求用户 2 步零漂移指南（Clash）

1. 打开 **`💬 AI&谷歌 (务必固定节点)`** 与 **`TikTok (务必固定节点)`**（以及按需对 `👨‍💻 开发者`、`🖥️ 远程服务` 或国内社媒 IP 归属地组），直接一键点选位于 `⚡ 非港自动` 下方的服务端精选高纯节点（按「家宽 → 原生 → 其余 `<30 分`」排列），或切至底部逃生通道中的纯手动地区组（如 **`🇰🇷 韩国手动 🕹`** / **`🇯🇵 日本手动 🕹`** / **`🇺🇸 美国手动 🕹`**）或 **`👋 手动切换`**。
2. 如切入 **`xx手动 🕹`**（或 `👋 手动切换`）分组，再点选你信任的干净专线/家宽节点（如需全局零漂移，将 `🚩 节点选择` 同步切至对应 `xx手动 🕹` 即可）。此后由 `store-selected: true` 持久锁定，**0% 自动跳节点**。

> [!IMPORTANT]
> **旧版 Clash 订阅一次性升级提示**：本次更新将原 `xx节点 🕹`（旧版误为 `url-test`）重命名为纯 `select` 的 **`xx手动 🕹`**，并将 `💬 AI&谷歌` / `TikTok` 升级为 **`💬 AI&谷歌 (务必固定节点)`** 与 **`TikTok (务必固定节点)`**。更新订阅后，旧组名下残留的脆弱 `URLTest` 图钉缓存会自动清空失效；按上方步骤**重新点选一次**即可由 `store-selected: true` 永久记住。

---

## 🎨 策略组分层与分流逻辑

```mermaid
graph TD
    A[所有设备网络出站流量] --> B{第一道防线: 直连与安全拦截}
    B -->|局域网 / 本地穿透| C[DIRECT 直连]
    B -->|境外 QUIC UDP 443 · Clash| Q[REJECT 回落 HTTP/2]
    B -->|全网广告 / 跟踪器| D[🛑 广告拦截 REJECT]
    
    B --> E{第二道防线: 核心业务专属分流}
    E -->|OpenAI / Claude / Gemini / Google| F[💬 AI&谷歌]
    E -->|YouTube / Netflix / Disney+ 等| G[流媒体专属组]
    E -->|微信 / 腾讯 / 字节 / 阿里 / 百度| C
    E -->|Apple AppStore / iCloud / 开发者| H[🍎 苹果服务]
    E -->|Office 365 / Windows 官网| I[Ⓜ️ 微软服务]
    E -->|Telegram / X / TikTok / INS| J[社交应用专属组]
    
    B --> K{第三道防线: 全量中国资产与域名}
    K -->|11万+ 国内域名库 & .CN 顶级域| C
    K -->|GEOIP,CN & 国内公网 IP 库| C
    
    B -->|其他所有境外流量| L[🚩 节点选择 / ♻️ 自动优选]
```

### 🎯 策略组清单与默认出站行为

- **🚩 节点选择**：全局核心总控策略，默认首选 `♻️ 自动选择`，可自由切换到 `👋 手动切换` 或指定国家手动组（Clash 与 Loon 均为 7 个 `xx手动 🕹`）。
- **♻️ 自动选择**：Shadowrocket 为每 300 秒自动测速组；**Clash 与 Loon 均采用分国自动切换器（`select`）**，按顺序优先列出 7 个分国 `xx自动 ⚡` 组（`🇭🇰`～`🌏`），末尾提供 `⚡ 全局自动` 与 `⚡ 非港自动` 兜底（Clash 由服务端 [`scripts/clash_server_submod.js`](./scripts/clash_server_submod.js) 统一为所有 Clash / Mihomo 客户端自动隐藏底层 9 个 `url-test` 卡片并补齐 `timeout: 8000`；Loon 将 9 个 `url-test` 自动测速引擎统一沉底至策略组最末，顶部保持 31 个纯 `select` 交互组）。
- **👋 手动切换**：Shadowrocket 为二级折叠菜单，收纳各区域手动点选组；**Clash 与 Loon 均为全局全节点直选组（`select`，保留全部有效节点无过滤遗漏）**，与 7 个精准多别名分流的纯 `select` 区域组（`🇭🇰 香港手动 🕹` ～ `🌏 全球手动 🕹`）共同构成 0% 自动漂移手动轨。
- **🖥️ 远程服务**：Clash 与 Loon 均为 100% 纯手动轨（`DIRECT`、`👋 手动切换`、7 个 `xx手动 🕹`、`🚩 节点选择`），杜绝 SSH/远程连接因测速波动自动漂移断线。
- **🍎 苹果服务**：默认直连（`DIRECT`）保证 App Store 与 iCloud 满速跑满宽带；遇到特定外区媒体时可切全区域手动节点（Clash 与 Loon 均完整包含含 `🇯🇵 日本手动 🕹` 在内的全部 7 个手动地区组与 `👋 手动切换`）。
- **Ⓜ️ 微软服务**：默认直连保证 Teams / Office 下载秒开，支持切代理（Clash 与 Loon 均完整包含含 `🇯🇵 日本手动 🕹` 在内的全部 7 个手动地区组与 `👋 手动切换`）。
- **💬 AI&谷歌 (务必固定节点)**（Shadowrocket 组名为 `💬 AI&谷歌`）：精准排除香港/澳门/中/俄节点（防止访问 OpenAI / Claude 报不支持地区）；Clash 与 Loon 版均在首位放置 `⚡ 非港自动` 照顾小白开箱即用，紧接直塞非锁区高纯节点（Clash 由服务端注入 `<30 分` 家宽 → 原生 → 其余高纯节点；Loon 通过 `[Remote Filter]` `非港高纯节点` 自动筛选家宽/住宅/原生节点）供一键手动固定，底部保留 6 个非港 `xx手动 🕹`、`👋 手动切换` 与 `🚩 节点选择` 作为逃生通道。
- **TikTok (务必固定节点)**（Shadowrocket 组名为 `TikTok`）：严格排除锁区节点；Clash 与 Loon 版均与 `💬 AI&谷歌 (务必固定节点)` 同构，首位 `⚡ 非港自动`、紧接非锁区高纯节点，底部保留 6 个非港 `xx手动 🕹`、`👋 手动切换` 与 `🚩 节点选择` 逃生通道。
- **国内主流社交平台（抖音/小红书/微博/快手/B站/知乎）**：默认直连不消耗专线流量；支持随时切换至全部 7 个纯手动区域组（Clash 与 Loon 均含 `🇯🇵 日本手动 🕹` 等纯 `select` 组与 `👋 手动切换`，绝不自动跳 IP），轻松管理外宣与账号 IP 归属地。
- **🛑 广告拦截**：Clash 与 Loon 均统一置于第 24 位（`REJECT`、`🚩 节点选择`、`DIRECT`），支持按需放行或切换代理。

---

## 🛡️ 为什么选择本套配置？

1. **权威上游规则维保**：完全告别“个人维护规则不全、频繁失效”的痛点，100% 接入业内标杆 `blackmatrix7` 每日自动化构建仓库。
2. **纯粹轻量，杜绝暗度陈仓**：不内置任何第三方插件、无恶意劫持重写、无繁杂私货，纯粹基于客户端内核原生分流特性。
3. **视觉舒适度拉满**：统一采用标准化 WebP / PNG 高清图标，暗色与亮色模式均能优雅呈现，让你的客户端不仅好用，而且好看。

---

## 📄 鸣谢与开源生态

- 规则集来源：[blackmatrix7/ios_rule_script](https://github.com/blackmatrix7/ios_rule_script)
- 图标库灵感：[AIsouler/MyClash](https://github.com/AIsouler/MyClash)
- 协议内核支持：[MetaCubeX/mihomo](https://github.com/MetaCubeX/mihomo) · [Loon](https://nsloon.app) · [Shadowrocket](https://www.shadowrocket.vip)
