// Copyright (c) 2024 iiPython

const domains = [
    "apis",
    "assetdelivery",
    "avatar",
    "badges",
    "catalog",
    "chat",
    "contacts",
    "contentstore",
    "develop",
    "economy",
    "economycreatorstats",
    "followings",
    "friends",
    "games",
    "groups",
    "groupsmoderation",
    "inventory",
    "itemconfiguration",
    "locale",
    "notifications",
    "points",
    "presence",
    "privatemessages",
    "publish",
    "search",
    "thumbnails",
    "trades",
    "translations",
    "users"
];

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        const path = url.pathname.split("/");

        const headers = new Headers(request.headers);

        headers.set(
            "cookie",
            `.ROBLOSECURITY=${env.ROBLOSECURITY}`
        );

        headers.set(
            "user-agent",
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36"
        );

        const init = {
            method: request.method,
            headers
        };

        const target = `https://${path[1]}.roblox.com/${path.slice(2).join("/")}${url.search}`;

        return fetch(target, init);
    }
};
