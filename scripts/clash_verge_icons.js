// Clash Verge Rev 策略组图标与增强脚本
// 1. 自动为所有策略组注入高清 SVG / PNG 图标（双侧忽略 U+FE0F 变体选择符）
// 2. 自动隐藏内置 url-test 测速引擎组（hidden: true）并提升测速超时（timeout: 8000）

const iconSvgBase = 'https://fastly.jsdelivr.net/gh/AIsouler/MyClash@main/Icons/svg/';
const iconRepoBase = 'https://gh-proxy.com/https://raw.githubusercontent.com/LMuniverse/ApexApple_AE1/main/icons/';

const iconMapping = {
  // 核心功能策略组 (SVG)
  '🚩 节点选择': iconSvgBase + 'Proxy.svg',
  '♻️ 自动选择': iconSvgBase + 'Auto.svg',
  '👋 手动切换': iconSvgBase + 'Static.svg',
  '🖥️ 远程服务': iconSvgBase + 'Server.svg',
  '👨‍💻 开发者': iconRepoBase + 'Developer.svg',
  '🛑 广告拦截': iconSvgBase + 'AdBlock.svg',

  // 国外应用与流媒体
  '💬 AI&谷歌 (建议手动固定)': iconSvgBase + 'OpenAI.svg',
  '💬 AI&谷歌': iconSvgBase + 'OpenAI.svg', // 兼容旧版名称
  'YouTube': iconSvgBase + 'YouTube.svg',
  'Telegram': iconSvgBase + 'Telegram.svg',
  'Spotify': iconSvgBase + 'Spotify.svg',
  '🍎 苹果服务': iconSvgBase + 'Apple.svg',
  'Ⓜ️ 微软服务': iconSvgBase + 'Microsoft.svg',
  '国外流媒体': iconSvgBase + 'Netflix.svg',
  'TikTok': iconSvgBase + 'TikTok.svg',

  // 用户专属定制图标 (PNG)
  'X': iconRepoBase + 'X.png',
  'Facebook': iconRepoBase + 'Facebook.png',
  'Instagram': iconRepoBase + 'Instagram.png',
  'javdb': iconRepoBase + 'JavDB.png',

  // 国内主流媒体 (PNG)
  '抖音': iconRepoBase + 'Douyin.png',
  '小红书': iconRepoBase + 'Xiaohongshu.png',
  '微博': iconRepoBase + 'Weibo.png',
  '快手': iconRepoBase + 'Kuaishou.png',
  '哔哩哔哩': iconRepoBase + 'Bilibili.png',
  '知乎': iconRepoBase + 'Zhihu.png',

  // 地区手动策略组（纯 select，零自动漂移）
  '🇭🇰 香港手动 🕹': iconSvgBase + 'HongKong.svg',
  '🇹🇼 台湾手动 🕹': iconSvgBase + 'Taiwan.svg',
  '🇯🇵 日本手动 🕹': iconSvgBase + 'Japan.svg',
  '🇰🇷 韩国手动 🕹': iconRepoBase + 'Korea.png',
  '🇸🇬 新加坡手动 🕹': iconSvgBase + 'Singapore.svg',
  '🇺🇸 美国手动 🕹': iconSvgBase + 'America.svg',
  '🌏 全球手动 🕹': iconSvgBase + 'WorldMap.svg',

  // 地区手动策略组旧版名称兼容别名
  '🇭🇰 香港节点 🕹': iconSvgBase + 'HongKong.svg',
  '🇹🇼 台湾节点 🕹': iconSvgBase + 'Taiwan.svg',
  '🇯🇵 日本节点 🕹': iconSvgBase + 'Japan.svg',
  '🇰🇷 韩国节点 🕹': iconRepoBase + 'Korea.png',
  '🇸🇬 新加坡节点 🕹': iconSvgBase + 'Singapore.svg',
  '🇺🇸 美国节点 🕹': iconSvgBase + 'America.svg',
  '🌏 全球节点 🕹': iconSvgBase + 'WorldMap.svg',

  // 内置自动测速引擎组（url-test，默认 hidden: true）
  '⚡ 全局自动': iconSvgBase + 'Auto.svg',
  '⚡ 非港自动': iconSvgBase + 'Auto.svg',
  '🇭🇰 香港自动 ⚡': iconSvgBase + 'HongKong.svg',
  '🇹🇼 台湾自动 ⚡': iconSvgBase + 'Taiwan.svg',
  '🇯🇵 日本自动 ⚡': iconSvgBase + 'Japan.svg',
  '🇰🇷 韩国自动 ⚡': iconRepoBase + 'Korea.png',
  '🇸🇬 新加坡自动 ⚡': iconSvgBase + 'Singapore.svg',
  '🇺🇸 美国自动 ⚡': iconSvgBase + 'America.svg',
  '🌏 全球自动 ⚡': iconSvgBase + 'WorldMap.svg'
};

function normalizeGroupName(name) {
  return typeof name === 'string' ? name.replace(/\uFE0F/g, '') : '';
}

const normalizedIconMapping = Object.create(null);
Object.keys(iconMapping).forEach((key) => {
  normalizedIconMapping[normalizeGroupName(key)] = iconMapping[key];
});

function main(config, profileName) {
  if (!config || !Array.isArray(config['proxy-groups'])) {
    return config;
  }

  config['proxy-groups'].forEach((group) => {
    if (!group || typeof group !== 'object') {
      return;
    }

    if (typeof group.name === 'string') {
      const icon = normalizedIconMapping[normalizeGroupName(group.name)];
      if (icon) {
        group.icon = icon;
      }
    }

    if (group.type === 'url-test') {
      group.hidden = true;
      group.timeout = 8000;
    }
  });

  return config;
}
