// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './GameConfig';
import * as __m4 from './SceneItemConfig';
import * as __m5 from './GameUIConfig';
import * as __m6 from './EventConfig';
import {
    _type_of as t
} from './_swc_runtime';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_isSameLevelConfig, __exp_isValidLevelProgress, __exp_prepareLevelProgressConfig, __exp_LevelProgressStore, __exp_levelProgress;
export {
    __exp_isSameLevelConfig as isSameLevelConfig, __exp_isValidLevelProgress as isValidLevelProgress, __exp_prepareLevelProgressConfig as prepareLevelProgressConfig, __exp_LevelProgressStore as LevelProgressStore, __exp_levelProgress as levelProgress
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "isSameLevelConfig":
            __exp_isSameLevelConfig = v;
            break;
        case "isValidLevelProgress":
            __exp_isValidLevelProgress = v;
            break;
        case "prepareLevelProgressConfig":
            __exp_prepareLevelProgressConfig = v;
            break;
        case "LevelProgressStore":
            __exp_LevelProgressStore = v;
            break;
        case "levelProgress":
            __exp_levelProgress = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g = {
    GlSRA: function(e, t) {
        return e(t)
    },
    lLMgj: function(e, t, n) {
        return e(t, n)
    }
};
var y = {
    OVWqS: function(e, t) {
        return e < t
    },
    zyyBk: function(e, t, n) {
        return e(t, n)
    },
    VYWsi: function(e, t) {
        return e >= t
    }
};
__export({
    isSameLevelConfig: function e(n, x) {
        if (n === x) return !0;
        if (!n || !x || "object" != (void 0 === n ? "undefined" : t._(n)) || "object" != (void 0 === x ? "undefined" : t._(x))) return !1;
        if (Array.isArray(n) || Array.isArray(x)) return Array.isArray(n) && Array.isArray(x) && n.length === x.length && n.every(function(t, n) {
            return e(t, x[n])
        });
        var i = Object.keys(n);
        return i.length === Object.keys(x).length && i.every(function(t) {
            return Object.prototype.hasOwnProperty.call(x, t) && e(n[t], x[t])
        })
    },
    isValidLevelProgress: C,
    prepareLevelProgressConfig: function(e) {
        try {
            var n = JSON.parse(JSON.stringify(e)),
                x = A(n);
            if (!x) return null;
            return function e(n) {
                n && "object" == (void 0 === n ? "undefined" : t._(n)) && (Object.keys(n).forEach(function(t) {
                    return e(n[t])
                }), Object.freeze(n))
            }(n), I.set(n, x), n
        } catch (e) {
            return null
        }
    }
});
var _ = ["config"];

function S(e) {
    return 1 === (null == e ? void 0 : e.version) && w(e.level, 1) && "boolean" == typeof e.isWin && g.GlSRA(k, e.useTime) && e.useTime >= 0
}
void 0;
var w = function(e, t) {
        return void 0 === t && (t = 0), Number.isSafeInteger(e) && e >= t
    },
    k = function(e) {
        return "number" == (void 0 === e ? "undefined" : t._(e)) && Number.isFinite(e)
    };

function T(e) {
    return Array.isArray(null == e ? void 0 : e.content) && Array.isArray(null == e ? void 0 : e.order)
}
var I = new WeakMap;

function A(e) {
    if (!e || "string" != t._(e.bg) || "string" != t._(e.levelName) || !Array.isArray(e.content) || !e.content.length || !Array.isArray(e.order) || e.order.some(function(e) {
            return !e || !w(e.type, 1) || !w(e.count, 1)
        })) return null;
    for (var n, x = [], i = new Map, r = __m0.createForOfIteratorHelperLoose(e.content); !(n = r()).done;) {
        var o = n.value;
        if (!o || "string" != t._(o.id) || ![o.x, o.y, o.angle, o.scaleX, o.scaleY].every(k) || 0 === o.scaleX || 0 === o.scaleY || ![void 0, __m4.ESceneItemKind.Order, __m4.ESceneItemKind.Photo, __m4.ESceneItemKind.Hamster].includes(o.kind)) return null;
        var c = __m4.getSceneItemType(o.id, o.kind),
            sp = o.kind === __m4.ESceneItemKind.Photo || o.kind === __m4.ESceneItemKind.Hamster;
        x.push(sp ? null : c), sp || i.set(o.id, c)
    }
    return {
        types: x,
        slotTypes: i
    }
}

function P(e, n) {
    if (!e || 1 !== e.version || !w(e.level, 1) || !k(e.elapsed) || y.OVWqS(e.elapsed, 0) || !w(e.hints) || e.hints > 3 || !w(e.reviveCount) || !w(e.totalItems) || "boolean" != t._(e.lastSlotHint) || !Array.isArray(e.props) || 3 !== e.props.length || !e.props.every(function(e) {
            return w(e)
        })) return !1;
    var x = e.config,
        i = e.orders,
        r = e.slots,
        o = e.remaining;
    if (!i || !r || !Array.isArray(o) || !y.zyyBk(w, i.opened, __m3.PART1_TOTAL_COUNT - __m3.PART1_AD_COUNT) || i.opened > __m3.PART1_TOTAL_COUNT || !w(i.next) || i.next > Math.max(x.order.length, i.opened) || !Array.isArray(i.items) || i.items.length !== __m3.PART1_TOTAL_COUNT || !w(r.opened, __m3.PART2_TOTAL_COUNT - __m3.PART2_AD_COUNT) || r.opened > __m3.PART2_TOTAL_COUNT || !Array.isArray(r.items) || r.items.length !== __m3.PART2_TOTAL_COUNT || new Set(o).size !== o.length || !o.every(function(e) {
            return w(e) && e < n.types.length
        })) return !1;
    for (var c = new Map, u = function(e, t, n) {
            return e.set(t, (e.get(t) || 0) + n)
        }, b = i.next; b < x.order.length; b++) {
        var v = x.order[b];
        u(c, v.type, v.count)
    }
    for (var p = 0; p < i.items.length; p++) {
        var m = i.items[p];
        if (!m || !w(m.total) || !w(m.count) || m.count > m.total) return !1;
        if (-1 === m.type) {
            if (0 !== m.total || 0 !== m.count) return !1
        } else {
            if (p >= i.opened || !w(m.type, 1) || y.VYWsi(m.count, m.total)) return !1;
            u(c, m.type, m.total - m.count)
        }
    }
    for (var g, _ = new Map, S = __m0.createForOfIteratorHelperLoose(o); !(g = S()).done;) {
        var T = g.value,
            I = n.types[T];
        null !== I && u(_, I, 1)
    }
    for (var A = 0; A < r.items.length; A++) {
        var P = r.items[A];
        if (null !== P) {
            if (A >= r.opened || !P || "string" != typeof P.id || ![P.scaleX, P.scaleY, P.angle].every(k) || !n.slotTypes.has(P.id)) return !1;
            u(_, n.slotTypes.get(P.id), 1)
        }
    }
    if (r.items.slice(0, r.opened).every(Boolean)) return !1;
    var C = new Set(c.keys());
    return _.forEach(function(e, t) {
        return C.add(t)
    }), o.length > 0 && e.totalItems >= o.length && Array.from(C).every(function(e) {
        return (c.get(e) || 0) === (_.get(e) || 0)
    })
}

function C(e) {
    try {
        var t = A(null == e ? void 0 : e.config);
        return !!t && P(e, t)
    } catch (e) {
        return !1
    }
}
var L = __export("LevelProgressStore", function() {
    var e, t = {
        elPnd: function(e, t) {
            return e(t)
        }
    };

    function a() {
        this.key = null, this.checked = !1, this.lastWrite = "", this.serverPlayLevel = null, this.committedConfig = null, this.configSequence = 0, this.writeRevision = 0
    }
    var c = a.prototype;
    return c.startSession = function(e, t, n) {
        this.key = "level_progress_v2_" + t + "_" + e, this.checked = !1, this.lastWrite = "", this.committedConfig = null, this.writeRevision++, this.serverPlayLevel = Number.isSafeInteger(n) && n > 0 ? n : null
    }, c.saveSettlement = function(e) {
        if (!this.canSave || !S(e)) return !1;
        try {
            return __m2.GameApp.storage.set(this.key + "_settlement", JSON.stringify(e)), !0
        } catch (e) {
            return console.warn("[LevelProgress] 保存待结算记录失败", e), !1
        }
    }, c.readSettlement = function() {
        if (!this.key) return null;
        try {
            var e = __m2.GameApp.storage.getJson(this.key + "_settlement", null);
            if (S(e)) return e;
            null != e && __m2.GameApp.storage.remove(this.key + "_settlement")
        } catch (e) {
            console.warn("[LevelProgress] 读取待结算记录失败", e)
        }
        return null
    }, c.recoverSettlement = function() {
        if (this.checked) return null;
        var e = this.readSettlement();
        return e ? (this.checked = !0, e.level !== this.serverPlayLevel ? (this.clear(), null) : e) : null
    }, c.skipRecovery = function() {
        this.checked = !0
    }, c.read = function() {
        var e = this.readRecoverable();
        return e && "remaining" in e ? e : null
    }, c.readRecoverable = function() {
        if (!this.key) return null;
        try {
            var e = __m2.GameApp.storage.getJson(this.key, null);
            if (null == e) return null;
            if (3 === e.version && "entry" === e.kind && w(e.level, 1)) {
                if (!("config" in e)) return {
                    kind: "entry",
                    level: e.level
                };
                if (T(e.config)) return {
                    kind: "entry",
                    level: e.level,
                    config: e.config
                }
            }
            var t = e;
            if (2 === e.version) {
                if (0 !== e.configSlot && 1 !== e.configSlot || "string" != typeof e.configId) return this.clear(), null;
                var n, i = __m2.GameApp.storage.getJson(this.configKey(e.configSlot), null);
                if (!i || 2 !== i.version || i.id !== e.configId || i.level !== (null == (n = e.progress) ? void 0 : n.level)) return this.clear(), null;
                t = __m0.extends({}, e.progress, {
                    config: i.config
                })
            }
            if (C(t)) return t;
            this.clear()
        } catch (e) {
            this.clear()
        }
        return null
    }, c.saveEntry = function(e, t, n) {
        if (void 0 === n && (n = !1), !this.canSave || !w(e, 1) || !T(t)) return !1;
        var i = {
            version: 3,
            kind: "entry",
            level: e
        };
        try {
            __m2.GameApp.storage.set(this.key, JSON.stringify(__m0.extends({}, i, {
                config: t
            })))
        } catch (e) {
            try {
                __m2.GameApp.storage.set(this.key, JSON.stringify(i))
            } catch (t) {
                n || this.clear(), console.warn("[LevelProgress] 保存开局记录失败", e, t);
                try {
                    __m2.GameApp.Layer.toast("关卡进度暂时无法保存，退出后可能无法恢复")
                } catch (e) {
                    console.warn("[LevelProgress] 显示存档失败提示时发生异常", e)
                }
                return !1
            }
        }
        this.lastWrite = "", this.committedConfig = null, this.writeRevision++;
        try {
            __m2.GameApp.storage.remove(this.key + "_settlement")
        } catch (e) {
            console.warn("[LevelProgress] 清除上局待结算记录失败", e)
        }
        return !0
    }, c.save = function(e) {
        if (!this.canSave) return !1;
        try {
            var n, r = null != (n = I.get(e.config)) ? n : t.elPnd(A, e.config);
            if (!r || !P(e, r)) return !1;
            var a = e.config,
                o = __m0.objectWithoutPropertiesLoose(e, _),
                c = this.committedConfig;
            if (!c || c.level !== e.level || c.source !== a || !I.has(a)) {
                var f = JSON.stringify(a);
                if (c && c.level === e.level && c.serialized === f) c = __m0.extends({}, c, {
                    source: a
                });
                else {
                    var l = __m2.GameApp.storage.getJson(this.key, null),
                        d = +(2 === (null == l ? void 0 : l.version) && 0 === l.configSlot),
                        h = Date.now() + "_" + ++this.configSequence + "_" + Math.random().toString(36).slice(2);
                    c = {
                        source: a,
                        serialized: f,
                        slot: d,
                        id: h,
                        level: e.level
                    }, __m2.GameApp.storage.set(this.configKey(d), JSON.stringify({
                        version: 2,
                        id: h,
                        level: e.level,
                        config: a
                    }))
                }
            }
            var b = JSON.stringify({
                version: 2,
                configSlot: c.slot,
                configId: c.id,
                progress: o
            });
            return b !== this.lastWrite && __m2.GameApp.storage.set(this.key, b), this.committedConfig = c, this.lastWrite = b, !0
        } catch (e) {
            return console.warn("[LevelProgress] 保存失败，下次继续重试", e), !1
        }
    }, c.configKey = function(e) {
        return this.key + "_config_" + e
    }, c.clear = function() {
        this.lastWrite = "", this.committedConfig = null, this.writeRevision++;
        try {
            this.key && (__m2.GameApp.storage.remove(this.key), __m2.GameApp.storage.remove(this.configKey(0)), __m2.GameApp.storage.remove(this.configKey(1)), __m2.GameApp.storage.remove(this.key + "_settlement"))
        } catch (e) {
            console.warn("[LevelProgress] 清除存档失败", e)
        }
    }, e = __m0.asyncToGenerator(function() {
        var e, t, x;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (e = this, this.checked) return [2, null];
                    if ((t = this.readRecoverable()) && t.level !== this.serverPlayLevel) return [2, (this.clear(), this.checked = !0, null)];
                    if (!t) return [2, (this.checked = !0, null)];
                    return [4, new Promise(function(n) {
                        var x = "level_progress_prompt",
                            i = function(e) {
                                __m2.GameApp.event.off(__m6.EventMessage.SCENE_LOAD_ERROR, x), n(e)
                            };
                        __m2.GameApp.event.on(__m6.EventMessage.SCENE_LOAD_ERROR, x, function(e) {
                            e.uuid === __m5.ViewName.ReminderCommonPopup && i(!1)
                        }), __m2.GameApp.Layer.open(__m5.ViewName.ReminderCommonPopup, {
                            reminderContent: "kind" in t ? "上次已开始第" + t.level + "关，\n是否继续游戏？" : "检测到第" + t.level + "关保存的进度，\n是否继续游戏？",
                            fSure: function() {
                                return i(!0)
                            },
                            fExit: function() {
                                e.clear(), i(!1)
                            }
                        })
                    })];
                case 1:
                    return x = n.sent(), [2, (this.checked = !0, x ? t : null)]
            }
        })
    }), c.prompt = function() {
        return e.apply(this, arguments)
    }, __m0.createClass(a, [{
        key: "needsPrompt",
        get: function() {
            return !!this.key && !this.checked
        }
    }, {
        key: "canSave",
        get: function() {
            return !!this.key && this.checked
        }
    }, {
        key: "sessionId",
        get: function() {
            return this.key
        }
    }, {
        key: "revision",
        get: function() {
            return this.writeRevision
        }
    }]), a
}());
g.lLMgj(__export, "levelProgress", new L), void 0
