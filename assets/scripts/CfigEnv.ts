// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './Config';
let __exp_getSubscribeContentIds, __exp_getTyPackageConfig, __exp_isTyPackage, __exp_EOperator, __exp_default, __exp_TY_PACKAGES, __exp_PACKAGE_BRANDING, __exp_INFINITE_LEVEL;
export {
    __exp_getSubscribeContentIds as getSubscribeContentIds, __exp_getTyPackageConfig as getTyPackageConfig, __exp_isTyPackage as isTyPackage, __exp_EOperator as EOperator, __exp_default as
    default, __exp_TY_PACKAGES as TY_PACKAGES, __exp_PACKAGE_BRANDING as PACKAGE_BRANDING, __exp_INFINITE_LEVEL as INFINITE_LEVEL
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "getSubscribeContentIds":
            __exp_getSubscribeContentIds = v;
            break;
        case "getTyPackageConfig":
            __exp_getTyPackageConfig = v;
            break;
        case "isTyPackage":
            __exp_isTyPackage = v;
            break;
        case "EOperator":
            __exp_EOperator = v;
            break;
        case "default":
            __exp_default = v;
            break;
        case "TY_PACKAGES":
            __exp_TY_PACKAGES = v;
            break;
        case "PACKAGE_BRANDING":
            __exp_PACKAGE_BRANDING = v;
            break;
        case "INFINITE_LEVEL":
            __exp_INFINITE_LEVEL = v;
            break;
    }
    return v;
}
var t, n, x, i = {
    ApJpZ: "sound/"
};
__export({
    getSubscribeContentIds: function() {
        var e, t;
        return u.config.operator === c.Kampfire ? ["CONTENT15584311298", "CONTENT15530977282"] : null != (e = null == (t = l()) ? void 0 : t.subscribeContentIds) ? e : []
    },
    getTyPackageConfig: l,
    isTyPackage: function(e) {
        return void 0 === e && (e = u.config.operator), !!l(e)
    }
}), void 0;
var r, a, o, c = __export("EOperator", {
        Kampfire: "kampfire",
        Ty: "ty",
        Ty_1: "ty_1",
        Ty_2: "ty_2",
        Ty_3: "ty_3",
        Zy: "zy",
        Zy_1: "zy_1",
        Kxbxt: "kxbxt",
        Zs: "zs"
    }),
    u = __export("default", {
        config: {
            version: "0.2.22",
            package: "com.kampfire.mini_game_shell",
            localDataKey: "mini_game_shell_template",
            localDataIv: "framework",
            httpServer: "http://118.178.136.116/game/",
            httpServer_test: "http://118.178.136.116/game/",
            httpTimeout: 1e4,
            frameRate: 60,
            frameRateIOS: 50,
            projectName: "wx_fkszw",
            isTest: !1,
            noAds: !1,
            operator: "zy_1"
        },
        language: {
            bundle: "config",
            type: ["zh", "en", "tr"],
            path: {
                json: "/json",
                texture: "language/texture",
                spine: ""
            }
        },
        audio: {
            bundle: __m2.Bundle.ASSETS_LEVEL,
            jsonPath: "",
            path: i.ApJpZ
        },
        bundle: {
            enable: !1,
            server: "http://localhost:8083/assets/bundle",
            name: "bundle",
            version: "0.2.22"
        }
    }),
    f = __export("TY_PACKAGES", ((r = {})[c.Ty] = {
        projectName: "wx_fkszw",
        subscribeContentIds: ["CONTENT15548646914", "CONTENT15383305474"]
    }, r[c.Ty_1] = {
        projectName: "wx_fkszw",
        subscribeContentIds: ["CONTENT15468196866", "CONTENT15211939586"]
    }, r[c.Ty_2] = {
        projectName: "wx_fkszw",
        subscribeContentIds: ["CONTENT15599350018", "CONTENT15688550402"]
    }, r[c.Ty_3] = {
        projectName: "wx_fkszw",
        subscribeContentIds: []
    }, r));

function l(e) {
    return void 0 === e && (e = u.config.operator), Object.prototype.hasOwnProperty.call(f, e) ? f[e] : void 0
}
__export("PACKAGE_BRANDING", __m0.extends(((a = {})[c.Kampfire] = {
    logo: "img_zjkx",
    sidebar: "img_zjkx"
}, a), f, ((o = {})[c.Zy] = {
    logo: "img_yzcyg"
}, o[c.Zy_1] = {
    logo: "img_fkszw"
}, o[c.Kxbxt] = {
    logo: "img_kxbxt"
}, o[c.Zs] = {
    logo: "img_btzzz"
}, o))), __export("INFINITE_LEVEL", u.config.operator == c.Zy), void 0
