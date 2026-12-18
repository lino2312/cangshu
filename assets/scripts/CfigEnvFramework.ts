// @ts-nocheck
import * as __m0 from 'cc';
let __exp_default;
export {
    __exp_default as
    default
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "default":
            __exp_default = v;
            break;
    }
    return v;
}
var t, n = {
    EgQtD: "default"
};
void 0, __export(n.EgQtD, {
    config: {
        version: "0.0.1",
        package: "com.common-framework",
        localDataKey: "framework",
        localDataIv: "framework",
        httpServer: "http://192.168.0.150/main/",
        httpServer_test: "http://192.168.0.150/main/",
        httpTimeout: 1e4,
        frameRate: 60,
        frameRateIOS: 60,
        isTest: !0,
        projectName: "framework",
        noAds: !1,
        operator: "kampfire"
    },
    language: {
        bundle: "config",
        type: ["zh", "en", "tr"],
        path: {
            json: "language/json",
            texture: "language/texture",
            spine: ""
        }
    },
    audio: {
        bundle: "config",
        jsonPath: "json/sound",
        path: "sound/"
    },
    bundle: {
        enable: !1,
        server: "http://localhost:8083/assets/bundle",
        name: "bundle",
        version: ""
    }
}), void 0
