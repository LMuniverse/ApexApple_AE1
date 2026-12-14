// 仅保留服务端订阅内容后处理（省略无操作的 filterNode，SublinkPro 会自动零报错跳过节点脚本往返）
function decodeYamlName(raw) {
    if (!raw) {
        return '';
    }
    const s = raw.trim();
    if (s.length === 0) {
        return '';
    }
    const firstChar = s.charAt(0);
    if (firstChar === '"') {
        let closeIdx = -1;
        for (let i = 1; i < s.length; i++) {
            const c = s.charAt(i);
            if (c === '\\') {
                i++;
                continue;
            }
            if (c === '"') {
                closeIdx = i;
                break;
            }
        }
        if (closeIdx !== -1) {
            let inner = s.slice(1, closeIdx);
            inner = inner.replace(/\\(U[0-9a-fA-F]{8}|u[0-9a-fA-F]{4}|x[0-9a-fA-F]{2}|.)/g, function (_, esc) {
                const ch = esc.charAt(0);
                if (ch === 'U') {
                    let cp = parseInt(esc.slice(1), 16);
                    if (cp <= 0xFFFF) {
                        return String.fromCharCode(cp);
                    }
                    cp -= 0x10000;
                    return String.fromCharCode(0xD800 + (cp >> 10), 0xDC00 + (cp & 0x3FF));
                }
                if (ch === 'u' || ch === 'x') {
                    return String.fromCharCode(parseInt(esc.slice(1), 16));
                }
                switch (ch) {
                    case '\\': return '\\';
                    case '"': return '"';
                    case '/': return '/';
                    case 'b': return '\b';
                    case 'f': return '\f';
                    case 'n': return '\n';
                    case 'r': return '\r';
                    case 't': return '\t';
                    case '0': return '\0';
                    case ' ': return ' ';
                    default: return ch;
                }
            });
            return inner.trim();
        }
    }
    if (firstChar === "'") {
        let closeIdx = -1;
        for (let i = 1; i < s.length; i++) {
            if (s.charAt(i) === "'") {
                if (i + 1 < s.length && s.charAt(i + 1) === "'") {
                    i++;
                    continue;
                }
                closeIdx = i;
                break;
            }
        }
        if (closeIdx !== -1) {
            return s.slice(1, closeIdx).replace(/''/g, "'").trim();
        }
    }
    return s.replace(/\s+#.*$/, '').trim();
}

// 修改订阅内容 (服务端自动为 Clash/Mihomo 策略组注入高清图标 + 精准隐藏 9 个内置 ⚡ url-test 引擎组并统一提升 url-test 超时)
function subMod(input, clientType) {
    // 仅针对 Clash / Mihomo 配置进行增强
    if (!input || (!input.includes('proxy-groups:') && !input.includes('Proxy Group:'))) {
        return input;
    }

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
        '💬 AI&谷歌 (务必固定节点)': iconSvgBase + 'OpenAI.svg',
        '💬 AI&谷歌 (建议手动固定)': iconSvgBase + 'OpenAI.svg', // 兼容旧版名称
        '💬 AI&谷歌': iconSvgBase + 'OpenAI.svg', // 兼容旧版名称
        'YouTube': iconSvgBase + 'YouTube.svg',
        'Telegram': iconSvgBase + 'Telegram.svg',
        'Spotify': iconSvgBase + 'Spotify.svg',
        '🍎 苹果服务': iconSvgBase + 'Apple.svg',
        'Ⓜ️ 微软服务': iconSvgBase + 'Microsoft.svg',
        '国外流媒体': iconSvgBase + 'Netflix.svg',
        'TikTok (务必固定节点)': iconSvgBase + 'TikTok.svg',
        'TikTok': iconSvgBase + 'TikTok.svg', // 兼容旧版名称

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
    const iconKeys = Object.keys(iconMapping);
    for (let k = 0; k < iconKeys.length; k++) {
        normalizedIconMapping[normalizeGroupName(iconKeys[k])] = iconMapping[iconKeys[k]];
    }

    // 仅对 9 个内置自动测速引擎组注入 hidden: true，避免误隐藏后续自定义链式 url-test 分组
    const hiddenAutoGroups = [
        '⚡ 全局自动',
        '⚡ 非港自动',
        '🇭🇰 香港自动 ⚡',
        '🇹🇼 台湾自动 ⚡',
        '🇯🇵 日本自动 ⚡',
        '🇰🇷 韩国自动 ⚡',
        '🇸🇬 新加坡自动 ⚡',
        '🇺🇸 美国自动 ⚡',
        '🌏 全球自动 ⚡'
    ];

    const normalizedHiddenGroups = Object.create(null);
    for (let h = 0; h < hiddenAutoGroups.length; h++) {
        normalizedHiddenGroups[normalizeGroupName(hiddenAutoGroups[h])] = true;
    }

    function hasGroupKey(linesArr, indent, keyName) {
        const indentedRe = new RegExp('^' + indent + keyName + '\\s*:');
        const firstLineRe = new RegExp('^\\s*-\\s*' + keyName + '\\s*:');
        for (let k = 0; k < linesArr.length; k++) {
            if (indentedRe.test(linesArr[k]) || (k === 0 && firstLineRe.test(linesArr[k]))) {
                return true;
            }
        }
        return false;
    }

    function detectKeyIndent(linesArr, dashLen) {
        if (!/^\s*-\s*(?:#.*)?$/.test(linesArr[0])) {
            const firstMatch = linesArr[0].match(/^(\s*-\s*)/);
            if (firstMatch) {
                return ' '.repeat(firstMatch[1].length);
            }
        } else {
            for (let k = 1; k < linesArr.length; k++) {
                const subTrimmed = linesArr[k].trim();
                if (subTrimmed !== '' && !subTrimmed.startsWith('#')) {
                    const indentMatch = linesArr[k].match(/^( +)/);
                    if (indentMatch) {
                        return ' '.repeat(indentMatch[1].length);
                    }
                    break;
                }
            }
        }
        return ' '.repeat(dashLen + 2);
    }

    const eol = input.indexOf('\r\n') !== -1 ? '\r\n' : '\n';
    const lines = input.split(/\r?\n/);
    const result = [];
    let inProxyGroups = false;
    let groupDashLen = -1;
    let groupLines = [];

    function flushGroup() {
        if (groupLines.length === 0) {
            return;
        }
        // 流式单行分组（- {name: ..., type: ...}）保持原样，避免破坏 YAML 语法
        if (/^\s*-\s*\{/.test(groupLines[0])) {
            for (let j = 0; j < groupLines.length; j++) {
                result.push(groupLines[j]);
            }
            groupLines = [];
            return;
        }

        const keyIndent = detectKeyIndent(groupLines, groupDashLen);
        const hasIcon = hasGroupKey(groupLines, keyIndent, 'icon');
        const hasHidden = hasGroupKey(groupLines, keyIndent, 'hidden');
        const hasTimeout = hasGroupKey(groupLines, keyIndent, 'timeout');
        const nameLineRe = new RegExp('^' + keyIndent + 'name\\s*:\\s*(.+?)\\s*$');
        const typeLineRe = new RegExp('^' + keyIndent + 'type\\s*:\\s*(.+?)\\s*$');

        // Pass 1: 解析该策略组的标准化名称与类型（兼容 name/type 任意先后顺序）
        let normalizedName = '';
        let groupType = '';
        for (let j = 0; j < groupLines.length; j++) {
            const gl = groupLines[j];
            if (!normalizedName) {
                const nameMatch = j === 0
                    ? gl.match(/^\s*-\s*name\s*:\s*(.+?)\s*$/)
                    : gl.match(nameLineRe);
                if (nameMatch) {
                    normalizedName = normalizeGroupName(decodeYamlName(nameMatch[1]));
                }
            }
            if (!groupType) {
                const typeMatch = j === 0
                    ? gl.match(/^\s*-\s*type\s*:\s*(.+?)\s*$/)
                    : gl.match(typeLineRe);
                if (typeMatch) {
                    groupType = decodeYamlName(typeMatch[1]).toLowerCase();
                }
            }
        }

        // Pass 2: 按原顺序输出并注入 icon（命中映射时）与 url-test 参数（仅 9 个内置 ⚡ 组隐藏，所有 url-test 统一 timeout: 8000）
        const targetIcon = normalizedName ? normalizedIconMapping[normalizedName] : '';
        const isUrlTest = groupType === 'url-test';
        const shouldHide = isUrlTest && normalizedName !== '' && normalizedHiddenGroups[normalizedName] === true;
        let iconInserted = hasIcon;
        let urlTestHandled = false;

        for (let j = 0; j < groupLines.length; j++) {
            const gl = groupLines[j];
            result.push(gl);

            if (!iconInserted && targetIcon) {
                const isNameLine = j === 0
                    ? /^\s*-\s*name\s*:/.test(gl)
                    : nameLineRe.test(gl);
                if (isNameLine) {
                    result.push(keyIndent + 'icon: "' + targetIcon + '"');
                    iconInserted = true;
                }
            }

            if (!urlTestHandled && isUrlTest) {
                const isTypeLine = j === 0
                    ? /^\s*-\s*type\s*:/.test(gl)
                    : typeLineRe.test(gl);
                if (isTypeLine) {
                    if (shouldHide && !hasHidden) {
                        result.push(keyIndent + 'hidden: true');
                    }
                    if (!hasTimeout) {
                        result.push(keyIndent + 'timeout: 8000');
                    }
                    urlTestHandled = true;
                }
            }
        }
        groupLines = [];
    }

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        const trimmed = line.trim();
        if (trimmed !== '' && !trimmed.startsWith('#') && !/^\s/.test(line) && !/^-\s/.test(line) && trimmed !== '-') {
            flushGroup();
            inProxyGroups = /^(?:proxy-groups|Proxy Group)\s*:/.test(trimmed);
            groupDashLen = -1;
            result.push(line);
            continue;
        }
        if (!inProxyGroups) {
            result.push(line);
            continue;
        }
        const dashMatch = line.match(/^(\s*)-\s*(.*)$/);
        if (dashMatch && (groupDashLen === -1 || dashMatch[1].length === groupDashLen)) {
            flushGroup();
            groupDashLen = dashMatch[1].length;
            groupLines.push(line);
        } else if (groupLines.length > 0) {
            groupLines.push(line);
        } else {
            result.push(line);
        }
    }
    flushGroup();
    return result.join(eol);
}
