export const sites = [
    {
        name: "Bilibili",
        domain: "bilibili.com",
        match: (url) => url.includes("bilibili.com"),
        getEnvKey: (cookies) => {
            const uidCookie = cookies.find(c => c.name === "DedeUserID");
            const uid = uidCookie ? uidCookie.value : "UID_NOT_FOUND";
            return `BILIBILI_COOKIE_${uid}`;
        },
        formatCookie: (cookies) => {
            // RSSHub usually expects the full cookie string or specific fields.
            // For Bilibili, it often needs SESSDATA, bili_jct, DedeUserID at least.
            // Sending all is safer.
            return cookies.map(c => `${c.name}=${c.value}`).join("; ");
        }
    },
    {
        name: "Weibo",
        domain: "weibo.com",
        match: (url) => url.includes("weibo.com") || url.includes("weibo.cn"),
        getEnvKey: () => "WEIBO_COOKIES",
        formatCookie: (cookies) => {
            return cookies.map(c => `${c.name}=${c.value}`).join("; ");
        }
    },
    {
        name: "Zhihu",
        domain: "zhihu.com",
        match: (url) => url.includes("zhihu.com"),
        getEnvKey: () => "ZHIHU_COOKIES",
        formatCookie: (cookies) => {
            // Only keep z_c0 as it is the most important one for RSSHub
            const z_c0 = cookies.find(c => c.name === 'z_c0');
            if (z_c0) {
                return `z_c0=${z_c0.value}`;
            }
            return cookies.map(c => `${c.name}=${c.value}`).join("; ");
        }
    },
    {
        name: "Douban",
        domain: "douban.com",
        match: (url) => url.includes("douban.com"),
        getEnvKey: () => "DOUBAN_COOKIE",
        formatCookie: (cookies) => {
            return cookies.map(c => `${c.name}=${c.value}`).join("; ");
        }
    },
    {
        name: "Instagram",
        domain: "instagram.com",
        match: (url) => url.includes("instagram.com"),
        getEnvKey: () => "IG_COOKIE",
        formatCookie: (cookies) => {
            return cookies.map(c => `${c.name}=${c.value}`).join("; ");
        }
    },
    {
        name: "E-Hentai",
        domains: ["e-hentai.org", "exhentai.org"],
        match: (url) => url.includes("e-hentai.org") || url.includes("exhentai.org"),
        getEnvKey: () => "EH_COOKIES_GROUP", // Special handling needed
        formatCookie: (cookies) => {
            // This is a placeholder. E-Hentai needs specific keys in RSSHub config.
            // EH_IPB_MEMBER_ID, EH_IPB_PASS_HASH, EH_SK
            // We might need to return an object or multiple lines.
            // For simplicity in this MVP, we'll return the raw cookie string and let the user parse or improve logic later.
            // Or we can return a multi-line string.
            const memberId = cookies.find(c => c.name === "ipb_member_id")?.value || "";
            const passHash = cookies.find(c => c.name === "ipb_pass_hash")?.value || "";
            const sk = cookies.find(c => c.name === "sk")?.value || "";
            
            return `EH_IPB_MEMBER_ID=${memberId}\nEH_IPB_PASS_HASH=${passHash}\nEH_SK=${sk}`;
        },
        isMultiLine: true
    },
    {
        name: "NGA",
        domains: ["nga.cn", "ngabbs.com"],
        match: (url) => url.includes("nga.cn") || url.includes("ngabbs.com"),
        getEnvKey: () => "NGA_COOKIES_GROUP",
        formatCookie: (cookies) => {
            const uid = cookies.find(c => c.name === "ngaPassportUid")?.value || "";
            const cid = cookies.find(c => c.name === "ngaPassportCid")?.value || "";
            return `NGA_PASSPORT_UID=${uid}\nNGA_PASSPORT_CID=${cid}`;
        },
        isMultiLine: true
    },
    {
        name: "Mihoyo / Hoyolab",
        domains: ["miyoushe.com", "hoyolab.com"],
        match: (url) => url.includes("miyoushe.com") || url.includes("hoyolab.com"),
        getEnvKey: () => "MIHOYO_COOKIE",
        formatCookie: (cookies) => {
            return cookies.map(c => `${c.name}=${c.value}`).join("; ");
        }
    }
];
