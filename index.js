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
    async fetch(request) {

        const url = new URL(request.url);
        const path = url.pathname.split("/");

        if (!path[1]) {
            return new Response(
                JSON.stringify({
                    message: "Missing ROBLOX subdomain."
                }),
                {
                    status: 400,
                    headers: {
                        "content-type": "application/json",
                        "access-control-allow-origin": "*"
                    }
                }
            );
        }

        if (!domains.includes(path[1])) {
            return new Response(
                JSON.stringify({
                    message: "Specified subdomain is not allowed."
                }),
                {
                    status: 401,
                    headers: {
                        "content-type": "application/json",
                        "access-control-allow-origin": "*"
                    }
                }
            );
        }

        const headers = new Headers(request.headers);

        headers.delete("host");
        headers.delete("cf-connecting-ip");
        headers.delete("x-forwarded-for");
        headers.delete("x-real-ip");

        headers.set(
            "user-agent",
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36"
        );

        const init = {
            method: request.method,
            headers
        };

        if (
            request.method !== "GET" &&
            request.method !== "HEAD"
        ) {
            init.body = await request.text();
        }

        const target =
            `https://${path[1]}.roblox.com/${path.slice(2).join("/")}${url.search}`;

        const response = await fetch(target, init);

        return new Response(response.body, {
            status: response.status,
            headers: {
                "content-type":
                    response.headers.get("content-type") ||
                    "application/json",

                "access-control-allow-origin": "*",
                "access-control-allow-methods": "*",
                "access-control-allow-headers": "*"
            }
        });
    }
};
