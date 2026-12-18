// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './Config';
import * as __m4 from './GameModel';
import {
    _instanceof as e
} from './_swc_runtime';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_LoadConfig, __exp_LoadConfigForEditor, __exp_getAllLevelConfig, __exp_getConfigCache, __exp_getItemConfigByType, __exp_getItemEffectByID, __exp_getItemIconPath, __exp_getItemTypeByID, __exp_getItemTypeConfig, __exp_getItemTypeName, __exp_getLevelConfig, __exp_getLevelConfigByLevel, __exp_isConfigNotFoundError, __exp_loadAllLevelConfig, __exp_loadItemEffectConfig, __exp_loadItemTypeConfig, __exp_setConfigCache, __exp_setLevelConfig;
export {
    __exp_LoadConfig as LoadConfig, __exp_LoadConfigForEditor as LoadConfigForEditor, __exp_getAllLevelConfig as getAllLevelConfig, __exp_getConfigCache as getConfigCache, __exp_getItemConfigByType as getItemConfigByType, __exp_getItemEffectByID as getItemEffectByID, __exp_getItemIconPath as getItemIconPath, __exp_getItemTypeByID as getItemTypeByID, __exp_getItemTypeConfig as getItemTypeConfig, __exp_getItemTypeName as getItemTypeName, __exp_getLevelConfig as getLevelConfig, __exp_getLevelConfigByLevel as getLevelConfigByLevel, __exp_isConfigNotFoundError as isConfigNotFoundError, __exp_loadAllLevelConfig as loadAllLevelConfig, __exp_loadItemEffectConfig as loadItemEffectConfig, __exp_loadItemTypeConfig as loadItemTypeConfig, __exp_setConfigCache as setConfigCache, __exp_setLevelConfig as setLevelConfig
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LoadConfig":
            __exp_LoadConfig = v;
            break;
        case "LoadConfigForEditor":
            __exp_LoadConfigForEditor = v;
            break;
        case "getAllLevelConfig":
            __exp_getAllLevelConfig = v;
            break;
        case "getConfigCache":
            __exp_getConfigCache = v;
            break;
        case "getItemConfigByType":
            __exp_getItemConfigByType = v;
            break;
        case "getItemEffectByID":
            __exp_getItemEffectByID = v;
            break;
        case "getItemIconPath":
            __exp_getItemIconPath = v;
            break;
        case "getItemTypeByID":
            __exp_getItemTypeByID = v;
            break;
        case "getItemTypeConfig":
            __exp_getItemTypeConfig = v;
            break;
        case "getItemTypeName":
            __exp_getItemTypeName = v;
            break;
        case "getLevelConfig":
            __exp_getLevelConfig = v;
            break;
        case "getLevelConfigByLevel":
            __exp_getLevelConfigByLevel = v;
            break;
        case "isConfigNotFoundError":
            __exp_isConfigNotFoundError = v;
            break;
        case "loadAllLevelConfig":
            __exp_loadAllLevelConfig = v;
            break;
        case "loadItemEffectConfig":
            __exp_loadItemEffectConfig = v;
            break;
        case "loadItemTypeConfig":
            __exp_loadItemTypeConfig = v;
            break;
        case "setConfigCache":
            __exp_setConfigCache = v;
            break;
        case "setLevelConfig":
            __exp_setLevelConfig = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f;
var l = {
    lXlQs: function(e, t) {
        return e != t
    }
};
__export({
    LoadConfig: S,
    LoadConfigForEditor: function(e) {
        return _.apply(this, arguments)
    },
    getAllLevelConfig: function() {
        return k
    },
    getConfigCache: p,
    getItemConfigByType: function(e) {
        return I.get(e)
    },
    getItemEffectByID: function(e) {
        var t = P.get(e);
        return null != t ? t : 0
    },
    getItemIconPath: function(e) {
        var t, n = I.get(e);
        return "texture/type/" + (null != (t = null == n ? void 0 : n.icon) ? t : "unknown")
    },
    getItemTypeByID: function(e) {
        var m = /^(?:L\d+-)?(\d+)-\d+/.exec(String(e));
        return m ? Number(m[1]) : Number(String(e).split("-")[0])
    },
    getItemTypeConfig: function() {
        return I
    },
    getItemTypeName: function(e) {
        var t, n = I.get(e);
        return null != (t = null == n ? void 0 : n.name) ? t : "未知类型"
    },
    getLevelConfig: function() {
        return w
    },
    getLevelConfigByLevel: function(e, t) {
        void 0 === t && (t = !1), e > __m4.gameModel.nMaxLevel && !t && __m3.ENABLE_SERVER_LOGIN && (e = (e - 2 - 1) % (__m4.gameModel.nMaxLevel - 2) + 3);
        var n = k.get(e);
        return null == n ? (console.error("levelconfig.json中无法获取关卡配置: " + e), null) : n
    },
    isConfigNotFoundError: function(e) {
        return "CONFIG_NOT_FOUND" === (null == e ? void 0 : e.code)
    },
    loadAllLevelConfig: function() {
        return T.apply(this, arguments)
    },
    loadItemEffectConfig: function() {
        return C.apply(this, arguments)
    },
    loadItemTypeConfig: function() {
        return A.apply(this, arguments)
    },
    setConfigCache: v,
    setLevelConfig: function(e) {
        w = e
    }
}), void 0;
var d = new Map;

function h(e) {
    return e.replace(/\.json$/i, "")
}

function b(t, n) {
    var x = e._(n, Error) ? n.message : String(n);
    return Error("[ConfigLoader] JSON解析失败: " + t + "; " + x)
}

function v(e, t) {
    d.set(h(e), t)
}

function p(e) {
    return d.get(h(e))
}

function m() {
    return (m = __m0.asyncToGenerator(function(e) {
        var t, x, i, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return n.trys.push([0, 2, , 3]), [4, fetch(e, {
                        cache: "no-store"
                    })];
                case 1:
                    return t = n.sent(), [3, 3];
                case 2:
                    return n.sent(), [2, null];
                case 3:
                    if (!t.ok) return [2, null];
                    n.label = 4;
                case 4:
                    return n.trys.push([4, 6, , 7]), [4, t.json()];
                case 5:
                    return [2, n.sent()];
                case 6:
                    if (x = n.sent(), null != (r = null == (i = t.headers.get("content-type")) ? void 0 : i.toLowerCase()) && r.includes("text/html")) return [2, null];
                    throw b(e, x);
                case 7:
                    return [2]
            }
        })
    })).apply(this, arguments)
}

function g() {
    return (g = __m0.asyncToGenerator(function(e) {
        var t, x, i, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    t = h(e), x = 0, i = ["/assets/config/" + t + ".json", "assets/config/" + t + ".json"], n.label = 1;
                case 1:
                    if (!(x < i.length)) return [3, 4];
                    return [4, function(e) {
                        return m.apply(this, arguments)
                    }(i[x])];
                case 2:
                    if (null != (r = n.sent())) return [2, r];
                    n.label = 3;
                case 3:
                    return x++, [3, 1];
                case 4:
                    return [2, null]
            }
        })
    })).apply(this, arguments)
}

function y() {
    return (y = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a, o, c, u, f, d, v, p;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (null == (o = globalThis.Editor) || null == (t = o.Message) || !t.request) return [2, null];
                    u = "db://assets/config/" + (h(e) + ".json"), n.label = 1;
                case 1:
                    return n.trys.push([1, 3, , 4]), [4, o.Message.request("asset-db", "query-asset-info", u)];
                case 2:
                    return c = n.sent(), [3, 4];
                case 3:
                    return f = n.sent(), [2, (console.warn("[ConfigLoader] 查询编辑器资源失败: " + u, f), null)];
                case 4:
                    if (null == (x = c) || !x.file) return [2, null];
                    v = null != (i = globalThis.require) ? i : null == (r = globalThis.window) ? void 0 : r.require;
                    try {
                        d = null == v ? void 0 : v("fs")
                    } catch (e) {
                        console.warn("[ConfigLoader] 无法访问编辑器文件系统:", e)
                    }
                    if (null != (a = d) && a.readFileSync) {
                        p = null;
                        try {
                            p = d.readFileSync(c.file, "utf8")
                        } catch (e) {
                            console.warn("[ConfigLoader] 读取编辑器配置失败: " + c.file, e)
                        }
                        if (l.lXlQs(null, p)) try {
                            return [2, JSON.parse(p)]
                        } catch (e) {
                            throw b(c.file, e)
                        }
                    }
                    return [2, null]
            }
        })
    })).apply(this, arguments)
}

function _() {
    return (_ = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, u, f, d;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (null == (t = globalThis.Editor) || null == (t = t.Message) || !t.request) return [3, 2];
                    return [4, function(e) {
                        return y.apply(this, arguments)
                    }(e)];
                case 1:
                    if (null != (x = n.sent())) return [2, (v(e, x), x)];
                    return [3, 3];
                case 2:
                    if (null != (i = p(e))) return [2, i];
                    n.label = 3;
                case 3:
                    return [4, function(e) {
                        return g.apply(this, arguments)
                    }(e)];
                case 4:
                    if (r = n.sent(), l.lXlQs(null, r)) return [2, (v(e, r), r)];
                    return [4, new Promise(function(t) {
                        __m2.GameApp.res.load(__m3.Bundle.CONFIG, h(e), __m1.JsonAsset, function(n, x) {
                            n || !x ? (console.warn("[ConfigLoader] Bundle配置加载失败: " + e, n), t(null)) : t(x.json)
                        })
                    })];
                case 5:
                    if (null != (u = n.sent())) return [2, (v(e, u), u)];
                    if (null != (f = p(e))) return [2, (console.warn("[ConfigLoader] 所有资源来源均读取失败，使用内存缓存: " + h(e)), f)];
                    throw (d = Error("[ConfigLoader] 无法加载配置: " + h(e))).code = "CONFIG_NOT_FOUND", d
            }
        })
    })).apply(this, arguments)
}

function S(e) {
    return new Promise(function(t, n) {
        __m2.GameApp.res.load(__m3.Bundle.CONFIG, h(e), __m1.JsonAsset, function(x, i) {
            x || !i ? (console.warn("加载配置失败1:", x), n(null != x ? x : Error("加载配置失败1: " + e))) : t(i.json)
        })
    })
}
var w = null,
    k = new Map;

function T() {
    return (T = __m0.asyncToGenerator(function() {
        var e, t, x, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (k.size > 0) return [2, k];
                    return [4, S("json/levelconfig")];
                case 1:
                    t = n.sent(), x = __m0.createForOfIteratorHelperLoose(t), n.label = 2;
                case 2:
                    if ((e = x()).done) return [3, 4];
                    r = e.value, k.set(r.level, r), n.label = 3;
                case 3:
                    return [3, 2];
                case 4:
                    return [2, k]
            }
        })
    })).apply(this, arguments)
}
var I = new Map;

function A() {
    return (A = __m0.asyncToGenerator(function() {
        var e, t, x, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (I.size > 0) return [2, I];
                    return [4, S("json/itemtype")];
                case 1:
                    t = n.sent(), x = __m0.createForOfIteratorHelperLoose(t), n.label = 2;
                case 2:
                    if ((e = x()).done) return [3, 4];
                    r = e.value, I.set(r.type, {
                        name: r.name,
                        icon: r.icon
                    }), n.label = 3;
                case 3:
                    return [3, 2];
                case 4:
                    return [2, I]
            }
        })
    })).apply(this, arguments)
}
var P = new Map;

function C() {
    return (C = __m0.asyncToGenerator(function() {
        var e, t, x, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (P.size > 0) return [2, P];
                    return [4, S("json/itemeffect")];
                case 1:
                    t = n.sent(), x = __m0.createForOfIteratorHelperLoose(t), n.label = 2;
                case 2:
                    if ((e = x()).done) return [3, 4];
                    r = e.value, P.set(r.id, r.effect), n.label = 3;
                case 3:
                    return [3, 2];
                case 4:
                    return [2, P]
            }
        })
    })).apply(this, arguments)
}
void 0
