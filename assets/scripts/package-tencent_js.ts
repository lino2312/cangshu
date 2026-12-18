// @ts-nocheck
import * as __m0 from './cjs-loader_mjs';
import {
    _type_of as t
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
let __exp_default, __exp___cjsMetaURL;
export {
    __exp_default as
    default, __exp___cjsMetaURL as __cjsMetaURL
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
        case "__cjsMetaURL":
            __exp___cjsMetaURL = v;
            break;
    }
    return v;
}
const __ctx = {
    meta: import.meta,
    import: (s) => import(s)
};
var i;
var r = {
    XOKBE: function(e, t, n, x, i) {
        return e(t, n, x, i)
    },
    tRICu: "在track方法中，action_type参数不能为空！"
};
__export("default", void 0);
var a = __export("__cjsMetaURL", __ctx.meta.url);
__m0.default.define(a, function(x, i, a, o, c) {
    var u = {
        MaZPz: function(e, t) {
            return e == t
        }
    };
    ! function() {
        var n = {
            hmoaU: "网络请求最大并发量不能小于1",
            YkqNa: "网络请求最大并发量需设置为数字",
            AtpbJ: function(e, t, n) {
                return e(t, n)
            }
        };
        if ("undefined" != ("u" < typeof wx ? "undefined" : t._(wx))) {
            var x, i, o, c, f, l, d, h = "LOCAL_ID",
                b = "CLICK_ID",
                v = "QUEUE_LOST_MAP",
                p = "REMOTE_CONFIG",
                m = "REMOTE_COMMON_CONFIG",
                g = "OPENID",
                y = {
                    init: "init",
                    reporting: "reporting",
                    fail: "fail"
                },
                _ = {
                    maxSdkInstance: 4,
                    maxQueueLength: 500,
                    actionParamMaxLength: 1e4,
                    autoTrack: !0,
                    reportThreshold: 5,
                    reportDelay: 1,
                    inspectDelay: 30,
                    cgiBatchSize: 50,
                    requestConcurrency: 4,
                    requestTimeout: 1e4,
                    signVersion: "1.0",
                    realTimeActionList: ["START_APP", "REGISTER", "PURCHASE"]
                },
                S = "JS_RUN_ERROR",
                w = "REQUEST_ERROR",
                k = "REQUEST_CONFIG_ERROR",
                T = "JS_QUEUE_LOG",
                I = "PROXY_ERROR",
                A = "QUEUE_LOST_NUM",
                P = "SIGN_ERROR",
                C = "UNKNOWN",
                L = "TRUE",
                E = "FALSE",
                M = "TICKET_INTERVAL_CHANGE",
                O = (d = function(e) {
                    return "".concat("@dn-sdk/minigame", "_").concat("production", "_").concat(e)
                }, {
                    getSync: function(e) {
                        var t;
                        try {
                            t = wx.getStorageSync(d(e))
                        } catch (e) {
                            return console.error("storage get error", e), t
                        }
                        return t
                    },
                    setSync: function(e, t) {
                        try {
                            wx.setStorageSync(d(e), t)
                        } catch (e) {
                            return console.error("storage set error", e), !1
                        }
                        return !0
                    }
                }),
                N = function() {
                    if (!i) {
                        var e = function() {
                                if (l) return l;
                                try {
                                    return l = wx.getSystemInfoSync()
                                } catch (e) {
                                    return {}
                                }
                            }(),
                            t = e.system,
                            n = void 0 === t ? "" : t,
                            x = (null == n ? void 0 : n.split(" ")) || [],
                            r = function(e) {
                                if (!e) return C;
                                var t = (null == e ? void 0 : e.toUpperCase()) || "";
                                return t.indexOf("ANDROID") > -1 ? "ANDROID" : t.indexOf("IOS") > -1 ? "IOS" : t.indexOf("MAC") > -1 ? "OSX" : t.indexOf("WINDOWS") > -1 ? "WINDOWS" : C
                            }(x[0]),
                            a = x && !(x.length <= 0) ? 2 === x.length ? x[1] : 3 === x.length && "Windows" === x[0] ? "" ["concat"](x[1], " ").concat(x[2]) : x[x.length - 1] : "";
                        i = {
                            benchmark_level: e.benchmarkLevel,
                            device_brand: e.brand,
                            screen_height: Math.floor(e.screenHeight),
                            screen_width: Math.floor(e.screenWidth),
                            wx_lib_version: e.SDKVersion,
                            wx_version: e.version,
                            wx_platform: e.platform,
                            device_model: e.model,
                            os: r,
                            os_version: a
                        }
                    }
                    return i
                },
                R = function() {
                    try {
                        if (o) return o;
                        o || (o = O.getSync(h) || ""), o || (o = tk(), O.setSync(h, o))
                    } catch (e) {}
                    return o
                },
                D = (c = "unknown", f = !1, function() {
                    if (!f) try {
                        wx.getNetworkType({
                            success: function(e) {
                                c = e.networkType
                            },
                            fail: function() {
                                c = "unknown"
                            }
                        }), wx.onNetworkStatusChange(function(e) {
                            c = e.networkType
                        }), f = !0
                    } catch (e) {}
                    return c
                });
            D();
            var B = (ec = "", function() {
                    return ec || (ec = O.getSync(g) || ""), ec
                }),
                U = function() {
                    if (eu) return eu;
                    try {
                        var e = wx.getAccountInfoSync();
                        return V(e.miniProgram) ? eu = e.miniProgram : {}
                    } catch (e) {
                        return {}
                    }
                },
                F = function() {
                    function e() {
                        tb(this, e)
                    }
                    return tp(e, null, [{
                        key: "revise",
                        value: function(e) {
                            e > 0 && !this.isRevised && (this.offsetTime = e - Date.now(), this.isRevised = !0)
                        }
                    }, {
                        key: "getRevisedcurrentTimeMillis",
                        value: function() {
                            return this.isRevised ? Date.now() + this.offsetTime : -1
                        }
                    }]), e
                }();
            F.offsetTime = 0, F.isRevised = !1;
            var G = Object.prototype.toString,
                V = function(e) {
                    return "[object Object]" === G.call(e)
                },
                j = function(e) {
                    return "[object Array]" === G.call(e)
                },
                H = function(e) {
                    return "[object Function]" === G.call(e)
                },
                z = new Date().getTime(),
                W = /^v?(?:\d+)(\.(?:[x*]|\d+)(\.(?:[x*]|\d+)(\.(?:[x*]|\d+))?(?:-[\da-z\-]+(?:\.[\da-z\-]+)*)?(?:\+[\da-z\-]+(?:\.[\da-z\-]+)*)?)?)?$/i,
                q = function(e) {
                    if ("string" != (void 0 === e ? "undefined" : t._(e))) throw TypeError("Invalid argument expected string");
                    if (!W.test(e)) throw Error("Invalid argument not valid semver ('".concat(e, "' received)"))
                },
                J = function(e) {
                    return isNaN(Number(e)) ? e : Number(e)
                },
                K = function(e) {
                    var t = e.replace(/^v/, "").replace(/\+.*$/, ""),
                        n = -1 === t.indexOf("-") ? t.length : t.indexOf("-"),
                        x = t.substring(0, n).split(".");
                    return x.push(t.substring(n + 1)), x
                },
                Y = function(e, n) {
                    [e, n].forEach(q);
                    for (var x = K(e), i = K(n), r = 0; r < Math.max(x.length - 1, i.length - 1); r++) {
                        var a = parseInt(x[r] || "0", 10),
                            o = parseInt(i[r] || "0", 10);
                        if (a > o) return 1;
                        if (o > a) return -1
                    }
                    var c = x[x.length - 1],
                        f = i[i.length - 1];
                    if (c && f)
                        for (var l = c.split(".").map(J), d = f.split(".").map(J), h = 0; h < Math.max(l.length, d.length); h++) {
                            if (void 0 === l[h] || "string" == typeof d[h] && "number" == t._(l[h])) return -1;
                            if (void 0 === d[h] || u.MaZPz("string", t._(l[h])) && "number" == t._(d[h]) || l[h] > d[h]) return 1;
                            if (d[h] > l[h]) return -1
                        } else if (c || f) return c ? -1 : 1;
                    return 0
                },
                Z = function(e) {
                    try {
                        return e && "string" == (void 0 === e ? "undefined" : t._(e)) ? -1 === (e = e.replace(/\s/g, "")).indexOf(".") ? e : e.split(".").slice(0, 2).join(".") : ""
                    } catch (t) {
                        return e
                    }
                },
                X = function() {
                    function e() {
                        tb(this, e)
                    }
                    return tp(e, null, [{
                        key: "error",
                        value: function(e) {
                            for (var t, n = arguments.length, x = Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) x[i - 1] = arguments[i];
                            (t = console).error.apply(t, ["" ["concat"]("[@dn-sdk/minigame v1.5.6]", ": ").concat(e)].concat(x))
                        }
                    }, {
                        key: "info",
                        value: function(t) {
                            for (var n, x = arguments.length, i = Array(x > 1 ? x - 1 : 0), r = 1; r < x; r++) i[r - 1] = arguments[r];
                            e.debug && (n = console).info.apply(n, ["" ["concat"]("[@dn-sdk/minigame v1.5.6]", ": ").concat(t)].concat(i))
                        }
                    }, {
                        key: "log",
                        value: function(t) {
                            for (var n, x = arguments.length, i = Array(x > 1 ? x - 1 : 0), r = 1; r < x; r++) i[r - 1] = arguments[r];
                            e.debug && (n = console).log.apply(n, ["" ["concat"]("[@dn-sdk/minigame v1.5.6]", ": ").concat(t)].concat(i))
                        }
                    }, {
                        key: "warn",
                        value: function(e) {
                            for (var t, n = arguments.length, x = Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) x[i - 1] = arguments[i];
                            (t = console).warn.apply(t, ["" ["concat"]("[@dn-sdk/minigame v1.5.6]", ": ").concat(e)].concat(x))
                        }
                    }, {
                        key: "devLog",
                        value: function(t) {
                            for (var n, x = arguments.length, i = Array(x > 1 ? x - 1 : 0), r = 1; r < x; r++) i[r - 1] = arguments[r];
                            e.isDev && (n = console).log.apply(n, ["" ["concat"]("[@dn-sdk/minigame v1.5.6]", ": ").concat(t)].concat(i))
                        }
                    }]), e
                }();
            X.debug = !1, X.isDev = !1;
            var Q = function() {
                    if (!ef) try {
                        var e = wx.getLaunchOptionsSync(),
                            t = e.query.gdt_vid || "";
                        t ? O.setSync(b, t) : t = O.getSync(b) || "";
                        var n = JSON.stringify(e);
                        n.length > 1e4 && (n = JSON.stringify({
                            cut: 1,
                            scene: e.scene
                        })), ef = {
                            source_scene: e.scene,
                            pkg_channel_id: e.query.wxgamepro || "",
                            ad_trace_id: t,
                            launch_options: n,
                            channel: function(e) {
                                var t = null == e ? void 0 : e.query;
                                if (!V(t)) return "";
                                var n = "";
                                return t.gdt_vid || [1045, 1046, 1084].indexOf(null == e ? void 0 : e.scene) > -1 ? n = "TENCENT" : t.clue_token || t.clickid && t.item_id ? n = "BYTEDANCE" : t.callback && "kuaishou" === t.ksChannel ? n = "KUAISHOU" : t.bd_vid || t.ai && t.d && t.q && t.c ? n = "BAIDU" : t.uctrackid ? n = "ALIBABA" : (t.trackid || t.imp || [1065, 1069, 1194].indexOf(null == e ? void 0 : e.scene) > -1 && (t.callback || t.u)) && (n = "OTHERS"), n
                            }(e)
                        }
                    } catch (e) {
                        ef = {}, X.log("获取场景值和渠道号失败", e)
                    }
                    return ef
                },
                $ = Object.defineProperty,
                ee = Object.getOwnPropertyDescriptor,
                et = function(e, t, n, x) {
                    for (var i, r = x > 1 ? void 0 : x ? ee(t, n) : t, a = e.length - 1; a >= 0; a--)(i = e[a]) && (r = (x ? i(t, n, r) : i(r)) || r);
                    return x && r && $(t, n, r), r
                },
                en = function() {
                    function e(t) {
                        var n = t.userActionSetId,
                            x = t.maxLength;
                        tb(this, e), this.lostActionMaps = {}, this.stack = [], this.localStorageKey = "", this.localStorageKey = "" ["concat"]("QUEUE_ACTIONS", "_").concat(null == n ? void 0 : n.toString()), this.maxLength = void 0 === x ? 500 : x, this.userActionSetId = n, this.setTimeStamp(), this.init()
                    }
                    return tp(e, [{
                        key: "getItems",
                        value: function() {
                            return this.stack
                        }
                    }, {
                        key: "getStorage",
                        value: function() {
                            return JSON.parse((null == O ? void 0 : O.getSync(this.localStorageKey)) || "[]")
                        }
                    }, {
                        key: "reportLostNum",
                        value: function() {
                            var e = this,
                                t = Object.assign({}, this.lostActionMaps),
                                n = [];
                            for (var x in t) {
                                var i = null == x ? void 0 : x.split("_");
                                n.push({
                                    queue_lost_session_id: i[0],
                                    queue_lost_timestamp: i[1],
                                    queue_lost_num: t[x]
                                })
                            }
                            n.length && (this.setTimeStamp(), n.forEach(function(t) {
                                var n = Object.assign({}, {
                                        user_action_set_id: e.userActionSetId,
                                        log_type: A
                                    }, t),
                                    x = null == t ? void 0 : t.queue_lost_session_id,
                                    i = null == t ? void 0 : t.queue_lost_timestamp,
                                    r = "".concat(x, "_").concat(i);
                                tg(n, function() {
                                    tT(e.lostActionMaps, r) && (delete e.lostActionMaps[r], O.setSync(v, JSON.stringify(e.lostActionMaps)))
                                })
                            }))
                        }
                    }, {
                        key: "getLostMaps",
                        value: function() {
                            return this.lostActionMaps
                        }
                    }, {
                        key: "init",
                        value: function() {
                            var e = this,
                                t = this.getStorage(),
                                n = null == t ? void 0 : t.map(function(e) {
                                    return e.inner_status === (null == y ? void 0 : y.reporting) ? Object.assign({}, e, {
                                        inner_status: null == y ? void 0 : y.fail,
                                        is_retry: !0,
                                        retry_count: e.retry_count + 1
                                    }) : e
                                });
                            this.stack = n, this.lostActionMaps = JSON.parse(O.getSync(v) || "{}"), setTimeout(function() {
                                e.reportLostNum()
                            }, 1e3)
                        }
                    }, {
                        key: "addItem",
                        value: function(e) {
                            var t;
                            null == (t = null == this ? void 0 : this.stack) || t.push(e)
                        }
                    }, {
                        key: "removeItems",
                        value: function(e) {
                            var t, n = null == (t = null == this ? void 0 : this.stack) ? void 0 : t.filter(function(t) {
                                return !(null != e && e.includes(null == t ? void 0 : t.action_id))
                            });
                            this.stack = n
                        }
                    }, {
                        key: "updateForReportFail",
                        value: function(e) {
                            var t;
                            this.stack = null == (t = this.stack) ? void 0 : t.map(function(t) {
                                return null != e && e.includes(null == t ? void 0 : t.action_id) ? Object.assign({}, t, {
                                    inner_status: null == y ? void 0 : y.fail,
                                    retry_count: t.retry_count + 1,
                                    is_retry: !0
                                }) : t
                            })
                        }
                    }, {
                        key: "updateForReporting",
                        value: function(e) {
                            var t;
                            this.stack = null == (t = this.stack) ? void 0 : t.map(function(t) {
                                return null != e && e.includes(null == t ? void 0 : t.action_id) ? Object.assign({}, t, {
                                    inner_status: null == y ? void 0 : y.reporting
                                }) : t
                            })
                        }
                    }, {
                        key: "updateAllStack",
                        value: function(e) {
                            this.stack = e
                        }
                    }, {
                        key: "updateToStorage",
                        value: function() {
                            O.setSync(this.localStorageKey, JSON.stringify(this.stack))
                        }
                    }, {
                        key: "updateLostAction",
                        value: function(e) {
                            if (e) {
                                var t = "" ["concat"](e, "_").concat(this.timeStamp),
                                    n = this.lostActionMaps[t] || 0;
                                this.lostActionMaps[t] = n + 1, O.setSync(v, JSON.stringify(this.lostActionMaps))
                            }
                        }
                    }, {
                        key: "setTimeStamp",
                        value: function() {
                            this.timeStamp = Date.now().toString()
                        }
                    }]), e
                }();
            et([tI], en.prototype, "getItems", 1), et([tI], en.prototype, "getStorage", 1), et([tI], en.prototype, "reportLostNum", 1), et([tI], en.prototype, "getLostMaps", 1), et([tI], en.prototype, "init", 1), et([tI], en.prototype, "addItem", 1), et([tI], en.prototype, "removeItems", 1), et([tI], en.prototype, "updateForReportFail", 1), et([tI], en.prototype, "updateForReporting", 1), et([tI], en.prototype, "updateAllStack", 1), et([tI], en.prototype, "updateToStorage", 1), r.XOKBE(et, [tI], en.prototype, "updateLostAction", 1);
            var ex = tp(function e() {
                tb(this, e)
            });
            ex.hasDirectGameMask = !1, ex.activeDuration = 0;
            var ei = Object.defineProperty,
                er = Object.getOwnPropertyDescriptor,
                ea = function(e, t, n, x) {
                    for (var i, r = x > 1 ? void 0 : x ? er(t, n) : t, a = e.length - 1; a >= 0; a--)(i = e[a]) && (r = (x ? i(t, n, r) : i(r)) || r);
                    return x && r && ei(t, n, r), r
                },
                es = function() {
                    to(t, en);
                    var e = tu(t);

                    function t(n) {
                        var x, i = n.userActionSetId,
                            r = n.maxLength,
                            a = n.ogEvents;
                        return tb(this, t), (x = e.call(this, {
                            userActionSetId: i,
                            maxLength: void 0 === r ? 500 : r
                        })).ogEvents = void 0 === a ? [] : a, x
                    }
                    return tp(t, [{
                        key: "getReportableActions",
                        value: function() {
                            var e = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 100,
                                t = this.getItems(),
                                n = [];
                            return null == t || t.forEach(function(t) {
                                (null == n ? void 0 : n.length) < e && (null == t ? void 0 : t.inner_status) !== (null == y ? void 0 : y.reporting) && (null == n || n.push(t))
                            }), n
                        }
                    }, {
                        key: "addAction",
                        value: function(e) {
                            var t = {
                                    code: 0,
                                    message: "成功",
                                    actionId: e.action_id
                                },
                                n = this.getItems();
                            if ((null == n ? void 0 : n.length) >= this.maxLength) {
                                var x = "队列长度超过最大限制" ["concat"](this.maxLength, "条，SDK将按照行为优先级排序，丢弃优先级最低的行为事件");
                                X.warn(x), tg({
                                    user_action_set_id: this.userActionSetId,
                                    log_type: T,
                                    message: "队列长度超过限制"
                                });
                                var i = this.sortQueue(e, n);
                                X.debug && X.info("超过" ["concat"](this.maxLength, "条按优先级排序的队列："), i.concat([]));
                                var r = i.pop();
                                this.updateAllStack(i), this.updateLostAction((null == r ? void 0 : r.session_id) || ""), (null == r ? void 0 : r.action_id) === e.action_id && (t = {
                                    code: 103,
                                    message: "缓存队列已满，主动丢弃行为"
                                })
                            } else this.addItem(e);
                            return ex.hasDirectGameMask || this.updateToStorage(), t
                        }
                    }, {
                        key: "removeActions",
                        value: function(e) {
                            this.removeItems(e), this.updateToStorage()
                        }
                    }, {
                        key: "updateActionsForReportFail",
                        value: function(e) {
                            this.updateForReportFail(e), this.updateToStorage()
                        }
                    }, {
                        key: "updateActionsForReporting",
                        value: function(e) {
                            this.updateForReporting(e), this.updateToStorage()
                        }
                    }, {
                        key: "getReportableActionsLength",
                        value: function() {
                            var e = this.getItems().filter(function(e) {
                                return (null == e ? void 0 : e.inner_status) !== (null == y ? void 0 : y.reporting)
                            });
                            return null == e ? void 0 : e.length
                        }
                    }, {
                        key: "sortQueue",
                        value: function(e, t) {
                            var n = this,
                                x = {},
                                i = null == e ? void 0 : e.action_time,
                                r = t.concat([e]),
                                a = function(e) {
                                    return x[e.action_id] || (x[e.action_id] = n.caculateWeight(i, e)), x[e.action_id]
                                };
                            return r.sort(function(e, t) {
                                return a(t) - a(e)
                            })
                        }
                    }, {
                        key: "caculateWeight",
                        value: function(e, t) {
                            var n, x = 0,
                                i = this.formatWeight(e, null == t ? void 0 : t.action_time),
                                r = i.ogWeight,
                                a = i.sdkWeight,
                                o = i.userWeight;
                            null != (n = this.ogEvents) && n.includes(null == t ? void 0 : t.action_type) && (x += r), null != t && t.is_sdk_auto_track ? x += a : x += o;
                            var c = e - (null == t ? void 0 : t.action_time) + 1;
                            return c > 0 ? x + 1 / c : x
                        }
                    }, {
                        key: "formatWeight",
                        value: function(e, t) {
                            var n = 1e3,
                                x = 10,
                                i = 100;
                            return e - t > 2592e6 && (n /= 100, x /= 100, i /= 100), {
                                ogWeight: n,
                                sdkWeight: x,
                                userWeight: i
                            }
                        }
                    }]), t
                }();
            ea([tI], es.prototype, "getReportableActions", 1), r.XOKBE(ea, [tI], es.prototype, "addAction", 1), ea([tI], es.prototype, "removeActions", 1), ea([tI], es.prototype, "updateActionsForReportFail", 1), ea([tI], es.prototype, "updateActionsForReporting", 1), ea([tI], es.prototype, "getReportableActionsLength", 1), ea([tI], es.prototype, "sortQueue", 1), ea([tI], es.prototype, "caculateWeight", 1), ea([tI], es.prototype, "formatWeight", 1);
            var eo = function() {
                function e() {
                    tb(this, e), this.events = {}
                }
                return tp(e, [{
                    key: "subscribe",
                    value: function(t, n) {
                        e.checkCallback(n), j(this.events[t]) ? this.events[t].push(n) : this.events[t] = [n]
                    }
                }, {
                    key: "once",
                    value: function(t, n) {
                        e.checkCallback(n), this.subscribe(this.onceEventName(t), n)
                    }
                }, {
                    key: "unsubscribe",
                    value: function(t, n) {
                        e.checkCallback(n), j(this.events[t]) && (this.events[t] = this.events[t].filter(function(e) {
                            return e !== n
                        })), j(this.events[this.onceEventName(t)]) && (this.events[this.onceEventName(t)] = this.events[this.onceEventName(t)].filter(function(e) {
                            return e !== n
                        }))
                    }
                }, {
                    key: "publish",
                    value: function(e) {
                        for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), x = 1; x < t; x++) n[x - 1] = arguments[x];
                        var i = Date.now();
                        j(this.events[e]) && this.events[e].forEach(function(e) {
                            return e.apply(void 0, [i].concat(n))
                        }), j(this.events[this.onceEventName(e)]) && (this.events[this.onceEventName(e)].forEach(function(e) {
                            return e.apply(void 0, [i].concat(n))
                        }), this.events[this.onceEventName(e)] = [])
                    }
                }, {
                    key: "onceEventName",
                    value: function(e) {
                        return "once_event_prefix_".concat(e)
                    }
                }], [{
                    key: "checkCallback",
                    value: function(t) {
                        H(t) || X.error(e.ERROR_CALLBACK_IS_NOT_A_FUNCTION)
                    }
                }]), e
            }();
            eo.ERROR_CALLBACK_IS_NOT_A_FUNCTION = "callback 不是函数";
            var ec, eu, ef, el, ed, eh, eb, ev, ep, em, eg = new eo,
                ey = ["REGISTER", "VIEW_CONTENT", "ADD_TO_CART", "PURCHASE", "COMPLETE_ORDER", "ADD_TO_WISHLIST", "START_APP", "CREATE_ROLE", "AUTHORIZE", "TUTORIAL_FINISH", "START_PAY", "FINISH_PAY"],
                e_ = "FINISH_PAY",
                eS = "START_PAY",
                ew = ["REGISTER", "START_APP", "RE_ACTIVE"],
                ek = ["TICKET", "ENTER_FOREGROUND", "ENTER_BACKGROUND"],
                eT = new(function() {
                    var e = {
                        XSZUW: "mini_game_sdk_common"
                    };

                    function n() {
                        tb(this, n), this.channelClaimActionList = ew, this.noClaimActionList = ek, this.realTimeActionList = _.realTimeActionList, this.ticketInterval = 60, this.requestTimeout = _.requestTimeout, this.loadConfig()
                    }
                    return tp(n, [{
                        key: "getChannelClaimActionList",
                        value: function() {
                            return this.channelClaimActionList
                        }
                    }, {
                        key: "getNoClaimActionList",
                        value: function() {
                            return this.noClaimActionList
                        }
                    }, {
                        key: "getRealTimeActionList",
                        value: function() {
                            return this.realTimeActionList
                        }
                    }, {
                        key: "getTicketInterval",
                        value: function() {
                            return this.ticketInterval
                        }
                    }, {
                        key: "getRequestTimeout",
                        value: function() {
                            return this.requestTimeout
                        }
                    }, {
                        key: "loadConfig",
                        value: function() {
                            var n = this;
                            try {
                                if ("undefined" == ("u" < typeof wx ? "undefined" : t._(wx))) return;
                                var x = O.getSync(m);
                                x && this.updateConfig(x), ty({
                                    conf_name: e.XSZUW,
                                    conf_key: "config"
                                }).then(function(e) {
                                    e && V(e) && (n.updateConfig(e), O.setSync(m, e))
                                })
                            } catch (e) {
                                console.error(e)
                            }
                        }
                    }, {
                        key: "updateConfig",
                        value: function(e) {
                            e.channelClaimActionList && j(e.channelClaimActionList) && (this.channelClaimActionList = e.channelClaimActionList), e.noClaimActionList && j(e.noClaimActionList) && (this.noClaimActionList = e.noClaimActionList), e.realTimeActionList && j(e.realTimeActionList) && (this.realTimeActionList = e.realTimeActionList), e.ticketInterval && "number" == t._(e.ticketInterval) && e.ticketInterval > 1 && e.ticketInterval !== this.ticketInterval && (this.ticketInterval = e.ticketInterval, eg.publish(M)), e.requestTimeout && "number" == typeof e.requestTimeout && e.requestTimeout > 5e3 && (this.requestTimeout = e.requestTimeout)
                        }
                    }]), n
                }()),
                eI = (el = !0, ed = !0, eh = !0, eb = !0, ev = !0, ep = !1, function() {
                    if (!ep) {
                        ep = !0;
                        var e = O.getSync(p);
                        if ((null == e ? void 0 : e.bg) === L ? el = !0 : (null == e ? void 0 : e.bg) === E && (el = !1), (null == e ? void 0 : e.fg) === L ? ed = !0 : (null == e ? void 0 : e.fg) === E && (ed = !1), (null == e ? void 0 : e.st) === L ? eh = !0 : (null == e ? void 0 : e.st) === E && (eh = !1), (null == e ? void 0 : e.ti) === L ? eb = !0 : (null == e ? void 0 : e.ti) === E && (eb = !1), X.devLog("当前缓存开关 bgOn，fgOn，stOn，tiOn：", el, ed, eh, eb), eh && eg.publish("START_APP"), eb) {
                            var t = function() {
                                    ev && eg.publish("TICKET")
                                },
                                n = setInterval(t, 1e3 * eT.getTicketInterval());
                            eg.subscribe(M, function() {
                                n && clearInterval(n), n = setInterval(t, 1e3 * eT.getTicketInterval())
                            })
                        }
                        wx.onShow(function(e) {
                            if (ev = !0, ed) {
                                var t = "";
                                try {
                                    (t = JSON.stringify(e)).length > 1e4 && (t = JSON.stringify({
                                        cut: 1,
                                        scene: e.scene
                                    }))
                                } catch (e) {}
                                eg.publish("ENTER_FOREGROUND", {
                                    enter_options: t
                                })
                            }
                        }), wx.onHide(function() {
                            if (ev = !1, el) {
                                var e = 0;
                                0 !== ex.activeDuration && (e = Date.now() - ex.activeDuration, ex.activeDuration = 0), eg.publish("ENTER_BACKGROUND", {
                                    duration: e > 0 ? e : 0
                                })
                            }
                        })
                    }
                }),
                eA = "u" > typeof globalThis ? globalThis : "u" > typeof window ? window : "u" > typeof global ? global : "undefined" != ("u" < typeof self ? "undefined" : t._(self)) ? self : {},
                eP = tA(function() {
                    var n, x = {
                            vMRHv: "Object prototype may only be an Object or null: "
                        },
                        i = null;

                    function r(e) {
                        return !!e && ("object" == th(e) || "function" == (void 0 === e ? "undefined" : t._(e)))
                    }

                    function a(e) {
                        if (null !== e && !r(e)) throw TypeError(x.vMRHv + e)
                    }
                    var o = Object,
                        c = !(!o.create && e._({
                            __proto__: null
                        }, o)),
                        u = o.create || (c ? function(e) {
                            return a(e), {
                                __proto__: e
                            }
                        } : function(e) {
                            if (a(e), null === e) throw SyntaxError("Native Object.create is required to create objects with null prototype");
                            var t = function() {};
                            return t.prototype = e, new t
                        }),
                        f = function() {
                            return null
                        },
                        l = o.getPrototypeOf || ([]["__proto__"] === Array.prototype ? function(e) {
                            var t = e.__proto__;
                            return r(t) ? t : null
                        } : f);
                    return (n = function(x, d) {
                        var h = {
                            jYUMi: function(e, t) {
                                return e(t)
                            }
                        };
                        if (void 0 === (this && e._(this, n) ? this.constructor : void 0)) throw TypeError("Constructor Proxy requires 'new'");
                        if (!r(x) || !r(d)) throw TypeError("Cannot create proxy with a non-object as target or handler");
                        var b = function() {};
                        i = function() {
                            x = null, b = function(e) {
                                throw TypeError("Cannot perform '".concat(e, "' on a proxy that has been revoked"))
                            }
                        }, setTimeout(function() {
                            i = null
                        }, 0);
                        var v = d;
                        for (var p in d = {
                                get: null,
                                set: null,
                                apply: null,
                                construct: null
                            }, v) {
                            if (!(p in d)) throw TypeError("Proxy polyfill does not support trap '".concat(p, "'"));
                            d[p] = v[p]
                        }
                        "function" == typeof v && (d.apply = v.apply.bind(v));
                        var m, g = l(x),
                            y = !1,
                            _ = !1;
                        "function" == (void 0 === x ? "undefined" : t._(x)) ? (m = function() {
                            var e = this && this.constructor === m,
                                t = Array.prototype.slice.call(arguments);
                            return b(e ? "construct" : "apply"), e && d.construct ? d.construct.call(this, x, t) : !e && d.apply ? d.apply(x, this, t) : e ? (t.unshift(x), new(x.bind.apply(x, t))) : x.apply(this, t)
                        }, y = !0) : e._(x, Array) ? (m = [], _ = !0) : m = c || null !== g ? u(g) : {};
                        var S = d.get ? function(e) {
                                return b("get"), d.get(this, e, m)
                            } : function(e) {
                                return b("get"), this[e]
                            },
                            w = d.set ? function(e, t) {
                                b("set"), d.set(this, e, t, m)
                            } : function(e, t) {
                                h.jYUMi(b, "set"), this[e] = t
                            },
                            k = o.getOwnPropertyNames(x),
                            T = {};
                        k.forEach(function(e) {
                            if (!y && !_ || !(e in m)) {
                                var t = {
                                    enumerable: !!o.getOwnPropertyDescriptor(x, e).enumerable,
                                    get: S.bind(x, e),
                                    set: w.bind(x, e)
                                };
                                o.defineProperty(m, e, t), T[e] = !0
                            }
                        });
                        var I = !0;
                        if (y || _) {
                            var A = o.setPrototypeOf || ([]["__proto__"] === Array.prototype ? function(e, t) {
                                return a(t), e.__proto__ = t, e
                            } : f);
                            g && A(m, g) || (I = !1)
                        }
                        if (d.get || !I)
                            for (var P in x) T[P] || o.defineProperty(m, P, {
                                get: S.bind(x, P)
                            });
                        return o.seal(x), o.seal(m), m
                    }).revocable = function(e, t) {
                        return {
                            proxy: new n(e, t),
                            revoke: i
                        }
                    }, n
                }),
                eC = {};
            try {
                em || (em = eP())
            } catch (e) {
                tM(e)
            }
            var eL = "SHARE",
                eE = (eG = !1, function() {
                    var e = {
                        iiKMU: "CREATE_GAME_ROOM"
                    };
                    eG || (eG = !0, tP(wx, "login", function(e) {
                        "success" === e && eg.publish("LOGIN")
                    }), tC(wx, "onAddToFavorites", function() {
                        eg.publish("ADD_TO_WISHLIST")
                    }), tC(wx, "onShareTimeline", function() {
                        eg.publish(eL, {
                            target: "TIME_LINE",
                            trigger: "MENU"
                        })
                    }), tC(wx, "onShareAppMessage", function() {
                        eg.publish(eL, {
                            target: "APP_MESSAGE",
                            trigger: "MENU"
                        })
                    }), tC(wx, "shareAppMessage", function() {
                        eg.publish(eL, {
                            target: "APP_MESSAGE",
                            trigger: "BUTTON"
                        })
                    }), tL(wx, "createGameClubButton", !1, [{
                        isAsync: !1,
                        eventName: "onTap",
                        proxyEvent: function() {
                            eg.publish("TAP_GAME_CLUB")
                        }
                    }], function() {
                        eg.publish("CREATE_GAME_CLUB")
                    }), tL(wx, "getGameServerManager", !0, [{
                        isAsync: !0,
                        eventName: "createRoom",
                        proxyEvent: function(t) {
                            "success" === t && eg.publish(e.iiKMU)
                        }
                    }, {
                        isAsync: !0,
                        eventName: "joinRoom",
                        proxyEvent: function(e) {
                            "success" === e && eg.publish("JOIN_GAME_ROOM")
                        }
                    }]), tP(wx, "requestMidasPayment", function(e, t) {
                        eg.publish(e_, {
                            status: "success" === e ? "SUCCESS" : "FAIL",
                            quantity: (null == t ? void 0 : t.buyQuantity) || 0,
                            mode: (null == t ? void 0 : t.mode) || "",
                            platform: (null == t ? void 0 : t.platform) || "",
                            no: (null == t ? void 0 : t.outTradeNo) || "",
                            payType: "Midas"
                        })
                    }, function(e) {
                        eg.publish(eS, {
                            quantity: (null == e ? void 0 : e.buyQuantity) || 0,
                            mode: (null == e ? void 0 : e.mode) || "",
                            platform: (null == e ? void 0 : e.platform) || "",
                            no: (null == e ? void 0 : e.outTradeNo) || "",
                            payType: "Midas"
                        })
                    }), tP(wx, "requestMidasPaymentGameItem", function(e, t) {
                        var n = (t || {}).signData;
                        eg.publish(e_, {
                            status: "success" === e ? "SUCCESS" : "FAIL",
                            quantity: (null == n ? void 0 : n.buyQuantity) || 0,
                            mode: (null == n ? void 0 : n.mode) || "",
                            platform: (null == n ? void 0 : n.platform) || "",
                            no: (null == n ? void 0 : n.outTradeNo) || "",
                            p: (null == n ? void 0 : n.goodsPrice) || 0,
                            productId: (null == n ? void 0 : n.productId) || "",
                            payType: "MidasGameItem"
                        })
                    }, function(e) {
                        var t = (e || {}).signData;
                        eg.publish(eS, {
                            quantity: (null == t ? void 0 : t.buyQuantity) || 0,
                            mode: (null == t ? void 0 : t.mode) || "",
                            platform: (null == t ? void 0 : t.platform) || "",
                            no: (null == t ? void 0 : t.outTradeNo) || "",
                            p: (null == t ? void 0 : t.goodsPrice) || 0,
                            productId: (null == t ? void 0 : t.productId) || "",
                            payType: "MidasGameItem"
                        })
                    }))
                }),
                eM = function() {
                    function e() {
                        tb(this, e)
                    }
                    return tp(e, null, [{
                        key: "isEmpty",
                        value: function(e) {
                            return null == e || "string" == (void 0 === e ? "undefined" : t._(e)) && "" === e.trim()
                        }
                    }, {
                        key: "format",
                        value: function(e) {
                            for (var t = arguments.length, n = Array(t > 1 ? t - 1 : 0), x = 1; x < t; x++) n[x - 1] = arguments[x];
                            return e.replace(/\${(\d+)}/g, function(e, t) {
                                return n[t]
                            })
                        }
                    }, {
                        key: "customStringify",
                        value: function(e) {
                            var n = [];
                            try {
                                return JSON.stringify(e, function(e, x) {
                                    if (void 0 === x) return "undefined";
                                    if ("object" == th(x) && null !== x) {
                                        if (-1 !== n.indexOf(x)) return "[Circular]";
                                        n.push(x)
                                    }
                                    return "bigint" == (void 0 === x ? "undefined" : t._(x)) ? x.toString() : x
                                })
                            } catch (e) {
                                return "[Param Error]"
                            }
                        }
                    }]), e
                }(),
                eO = /^([a-zA-Z][a-zA-Z\d_]{0,63})$/i,
                eN = /^ams_reserved_(.*)/i,
                eR = function() {
                    function e() {
                        tb(this, e)
                    }
                    return tp(e, null, [{
                        key: "validateActionType",
                        value: function(t) {
                            return eM.isEmpty(t) ? (X.error(e.ERROR_ACTION_TYPE_NULL), !1) : !!eO.test(t) || (X.error(e.ERROR_ACTION_TYPE_INVALID), !1)
                        }
                    }, {
                        key: "validateActionParam",
                        value: function(t) {
                            if (!t) return !0;
                            if (!V(t)) return X.error(e.ERROR_ACTION_PARAM_IS_NOT_OBJECT), !1;
                            for (var n in t) {
                                if (eM.isEmpty(n)) return X.error(e.ERROR_ACTION_PARAM_KEY_NULL), !1;
                                if (!eO.test(n)) return X.error(e.ERROR_ACTION_PARAM_KEY_INVALID), !1;
                                eN.test(n) && X.warn(e.WARN_ACTION_PARAM_KEY_RESERVED);
                                var x = t[n];
                                if (!e.isValidValue(x)) return X.error(eM.format(e.ERROR_ACTION_PARAM_VALUE_INVALID, n, x)), !1;
                                if (j(x)) {
                                    if (!e.isValidArrayValue(x)) {
                                        for (var i = 0; i < x.length; i++) X.error(eM.format(e.ERROR_ACTION_PARAM_VALUE_ARRAY_INVALID, n, eM.customStringify(x), i, x[i]));
                                        return !1
                                    }
                                    if (!e.checkArrayElementTypes(x)) return X.error(e.ERROR_ACTION_PARAM_VALUE_ARRAY_TYPE_UNUNIQUE), !1
                                }
                            }
                            return !0
                        }
                    }, {
                        key: "isValidValue",
                        value: function(e) {
                            return null == e || "string" == (void 0 === e ? "undefined" : t._(e)) || "number" == (void 0 === e ? "undefined" : t._(e)) || "boolean" == (void 0 === e ? "undefined" : t._(e)) || j(e)
                        }
                    }, {
                        key: "isValidArrayValue",
                        value: function(e) {
                            for (var n = 0; n < e.length; n++) {
                                var x = e[n];
                                if ("string" != (void 0 === x ? "undefined" : t._(x)) && "number" != typeof x && "boolean" != (void 0 === x ? "undefined" : t._(x))) return !1
                            }
                            return !0
                        }
                    }, {
                        key: "checkArrayElementTypes",
                        value: function(e) {
                            if (!e || e.length <= 1) return !0;
                            for (var t = th(e[0]), n = 1; n < e.length; n++)
                                if (th(e[n]) !== t) return !1;
                            return !0
                        }
                    }]), e
                }();
            eR.ERROR_ACTION_TYPE_NULL = r.tRICu, eR.ERROR_ACTION_TYPE_INVALID = "在track方法中，action_type参数只能包含字母、数字和下划线，且只能以字母开头，长度不能超过64个字符！", eR.ERROR_ACTION_PARAM_KEY_NULL = "在track方法中，action_param参数的key不能为空！", eR.ERROR_ACTION_PARAM_KEY_INVALID = "在track方法中，action_param参数的key只能包含字母、数字和下划线，且不能以数字开头，长度不能超过64个字符！", eR.WARN_ACTION_PARAM_KEY_RESERVED = "SDK内部预留参数的key均以'ams_reserved_'开头，该参数的值会被SDK内部覆盖，请不要使用！", eR.ERROR_ACTION_PARAM_VALUE_INVALID = "在track方法中，action_param参数的value必须是String/Number/Boolean/Array中的一种！[key=${0}, value=${1}]", eR.ERROR_ACTION_PARAM_VALUE_ARRAY_INVALID = "在track方法中，如果action_param参数中的某个元素的value是Array，那么这个Array中的每个元素必须是String/Number/Boolean中的一种！[key=${0}, value=${1}, 数组的第${2}个元素为${3}]", eR.ERROR_ACTION_PARAM_VALUE_ARRAY_TYPE_UNUNIQUE = "在track方法中，如果action_param参数中的某个元素的value是Array，那么这个Array中所有元素的类型必须是同一种！", eR.ERROR_ACTION_PARAM_IS_NOT_OBJECT = "action_param 参数不是Object";
            var eD = {
                exports: {}
            };
            eV = {
                    EXtcr: function(e, t) {
                        return e + t
                    }
                },
                function(e) {
                    function t(e, t) {
                        var n = (65535 & e) + (65535 & t);
                        return (e >> 16) + (t >> 16) + (n >> 16) << 16 | 65535 & n
                    }

                    function n(e, n, x, i, r, a) {
                        var s;
                        return t((s = t(t(n, e), t(i, a))) << r | s >>> 32 - r, x)
                    }

                    function x(e, t, x, i, r, a, s) {
                        return n(t & x | ~t & i, e, t, r, a, s)
                    }

                    function i(e, t, x, i, r, a, s) {
                        return n(t & i | x & ~i, e, t, r, a, s)
                    }

                    function r(e, t, x, i, r, a, s) {
                        return n(t ^ x ^ i, e, t, r, a, s)
                    }

                    function a(e, t, x, i, r, a, s) {
                        return n(x ^ (t | ~i), e, t, r, a, s)
                    }

                    function o(e, n) {
                        e[n >> 5] |= 128 << n % 32, e[14 + (n + 64 >>> 9 << 4)] = n;
                        var o, c, u, f, l, d = 0x67452301,
                            h = -0x10325477,
                            b = -0x67452302,
                            v = 0x10325476;
                        for (o = 0; o < e.length; o += 16) c = d, u = h, f = b, l = v, d = x(d, h, b, v, e[o], 7, -0x28955b88), v = x(v, d, h, b, e[o + 1], 12, -0x173848aa), b = x(b, v, d, h, e[o + 2], 17, 0x242070db), h = x(h, b, v, d, e[o + 3], 22, -0x3e423112), d = x(d, h, b, v, e[o + 4], 7, -0xa83f051), v = x(v, d, h, b, e[o + 5], 12, 0x4787c62a), b = x(b, v, d, h, e[o + 6], 17, -0x57cfb9ed), h = x(h, b, v, d, e[o + 7], 22, -0x2b96aff), d = x(d, h, b, v, e[o + 8], 7, 0x698098d8), v = x(v, d, h, b, e[o + 9], 12, -0x74bb0851), b = x(b, v, d, h, e[o + 10], 17, -42063), h = x(h, b, v, d, e[o + 11], 22, -0x76a32842), d = x(d, h, b, v, e[o + 12], 7, 0x6b901122), v = x(v, d, h, b, e[o + 13], 12, -0x2678e6d), b = x(b, v, d, h, e[o + 14], 17, -0x5986bc72), d = i(d, h = x(h, b, v, d, e[o + 15], 22, 0x49b40821), b, v, e[o + 1], 5, -0x9e1da9e), v = i(v, d, h, b, e[o + 6], 9, -0x3fbf4cc0), b = i(b, v, d, h, e[o + 11], 14, 0x265e5a51), h = i(h, b, v, d, e[o], 20, -0x16493856), d = i(d, h, b, v, e[o + 5], 5, -0x29d0efa3), v = i(v, d, h, b, e[o + 10], 9, 0x2441453), b = i(b, v, d, h, e[o + 15], 14, -0x275e197f), h = i(h, b, v, d, e[o + 4], 20, -0x182c0438), d = i(d, h, b, v, e[o + 9], 5, 0x21e1cde6), v = i(v, d, h, b, e[o + 14], 9, -0x3cc8f82a), b = i(b, v, d, h, e[o + 3], 14, -0xb2af279), h = i(h, b, v, d, e[o + 8], 20, 0x455a14ed), d = i(d, h, b, v, e[o + 13], 5, -0x561c16fb), v = i(v, d, h, b, e[o + 2], 9, -0x3105c08), b = i(b, v, d, h, e[o + 7], 14, 0x676f02d9), d = r(d, h = i(h, b, v, d, e[o + 12], 20, -0x72d5b376), b, v, e[o + 5], 4, -378558), v = r(v, d, h, b, e[o + 8], 11, -0x788e097f), b = r(b, v, d, h, e[o + 11], 16, 0x6d9d6122), h = r(h, b, v, d, e[o + 14], 23, -0x21ac7f4), d = r(d, h, b, v, e[o + 1], 4, -0x5b4115bc), v = r(v, d, h, b, e[o + 4], 11, 0x4bdecfa9), b = r(b, v, d, h, e[o + 7], 16, -0x944b4a0), h = r(h, b, v, d, e[o + 10], 23, -0x41404390), d = r(d, h, b, v, e[o + 13], 4, 0x289b7ec6), v = r(v, d, h, b, e[o], 11, -0x155ed806), b = r(b, v, d, h, e[o + 3], 16, -0x2b10cf7b), h = r(h, b, v, d, e[o + 6], 23, 0x4881d05), d = r(d, h, b, v, e[o + 9], 4, -0x262b2fc7), v = r(v, d, h, b, e[o + 12], 11, -0x1924661b), b = r(b, v, d, h, e[o + 15], 16, 0x1fa27cf8), d = a(d, h = r(h, b, v, d, e[o + 2], 23, -0x3b53a99b), b, v, e[o], 6, -0xbd6ddbc), v = a(v, d, h, b, e[o + 7], 10, 0x432aff97), b = a(b, v, d, h, e[o + 14], 15, -0x546bdc59), h = a(h, b, v, d, e[o + 5], 21, -0x36c5fc7), d = a(d, h, b, v, e[eV.EXtcr(o, 12)], 6, 0x655b59c3), v = a(v, d, h, b, e[o + 3], 10, -0x70f3336e), b = a(b, v, d, h, e[o + 10], 15, -1051523), h = a(h, b, v, d, e[o + 1], 21, -0x7a7ba22f), d = a(d, h, b, v, e[o + 8], 6, 0x6fa87e4f), v = a(v, d, h, b, e[o + 15], 10, -0x1d31920), b = a(b, v, d, h, e[o + 6], 15, -0x5cfebcec), h = a(h, b, v, d, e[o + 13], 21, 0x4e0811a1), d = a(d, h, b, v, e[o + 4], 6, -0x8ac817e), v = a(v, d, h, b, e[o + 11], 10, -0x42c50dcb), b = a(b, v, d, h, e[o + 2], 15, 0x2ad7d2bb), h = a(h, b, v, d, e[o + 9], 21, -0x14792c6f), d = t(d, c), h = t(h, u), b = t(b, f), v = t(v, l);
                        return [d, h, b, v]
                    }

                    function c(e) {
                        var t, n = "",
                            x = 32 * e.length;
                        for (t = 0; t < x; t += 8) n += String.fromCharCode(e[t >> 5] >>> t % 32 & 255);
                        return n
                    }

                    function u(e) {
                        var t, n = [];
                        for (n[(e.length >> 2) - 1] = void 0, t = 0; t < n.length; t += 1) n[t] = 0;
                        var x = 8 * e.length;
                        for (t = 0; t < x; t += 8) n[t >> 5] |= (255 & e.charCodeAt(t / 8)) << t % 32;
                        return n
                    }

                    function f(e) {
                        var t, n, x = "0123456789abcdef",
                            i = "";
                        for (n = 0; n < e.length; n += 1) t = e.charCodeAt(n), i += x.charAt(t >>> 4 & 15) + x.charAt(15 & t);
                        return i
                    }

                    function l(e) {
                        return unescape(encodeURIComponent(e))
                    }

                    function d(e) {
                        var t;
                        return c(o(u(t = l(e)), 8 * t.length))
                    }

                    function h(e, t) {
                        return function(e, t) {
                            var n, x, i = u(e),
                                r = [],
                                a = [];
                            for (r[15] = a[15] = void 0, i.length > 16 && (i = o(i, 8 * e.length)), n = 0; n < 16; n += 1) r[n] = 0x36363636 ^ i[n], a[n] = 0x5c5c5c5c ^ i[n];
                            return x = o(r.concat(u(t)), 512 + 8 * t.length), c(o(a.concat(x), 640))
                        }(l(e), l(t))
                    }

                    function b(e, t, n) {
                        return t ? n ? h(t, e) : f(h(t, e)) : n ? d(e) : f(d(e))
                    }
                    eD.exports ? eD.exports = b : e.md5 = b
                }(eA);
            var eB = tA(eD.exports),
                eU = "function" == ("u" < typeof btoa ? "undefined" : t._(btoa)),
                eF = "function" == typeof Buffer;
            "function" == ("u" < typeof TextDecoder ? "undefined" : t._(TextDecoder)) && new TextDecoder;
            var eG, eV, ej, eH = "function" == typeof TextEncoder ? new TextEncoder : void 0,
                ez = Array.prototype.slice.call("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=");
            ej = {}, ez.forEach(function(e, t) {
                return ej[e] = t
            });
            var eW = String.fromCharCode.bind(String);
            "function" == t._(Uint8Array.from) && Uint8Array.from.bind(Uint8Array);
            var eq = eU ? function(e) {
                    return btoa(e)
                } : eF ? function(e) {
                    return Buffer.from(e, "binary").toString("base64")
                } : function(e) {
                    for (var t, n, x, i, r = "", a = e.length % 3, o = 0; o < e.length;) {
                        if ((n = e.charCodeAt(o++)) > 255 || (x = e.charCodeAt(o++)) > 255 || (i = e.charCodeAt(o++)) > 255) throw TypeError("invalid character found");
                        r += ez[(t = n << 16 | x << 8 | i) >> 18 & 63] + ez[t >> 12 & 63] + ez[t >> 6 & 63] + ez[63 & t]
                    }
                    return a ? r.slice(0, a - 3) + "===".substring(a) : r
                },
                eJ = eF ? function(e) {
                    return Buffer.from(e).toString("base64")
                } : function(e) {
                    for (var t = [], n = 0, x = e.length; n < x; n += 4096) t.push(eW.apply(null, e.subarray(n, n + 4096)));
                    return eq(t.join(""))
                },
                eK = function(e) {
                    if (e.length < 2) return (t = e.charCodeAt(0)) < 128 ? e : t < 2048 ? eW(192 | t >>> 6) + eW(128 | 63 & t) : eW(224 | t >>> 12 & 15) + eW(128 | t >>> 6 & 63) + eW(128 | 63 & t);
                    var t = 65536 + 1024 * (e.charCodeAt(0) - 55296) + (e.charCodeAt(1) - 56320);
                    return eW(240 | t >>> 18 & 7) + eW(128 | t >>> 12 & 63) + eW(128 | t >>> 6 & 63) + eW(128 | 63 & t)
                },
                eY = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,
                eZ = eF ? function(e) {
                    return Buffer.from(e, "utf8").toString("base64")
                } : eH ? function(e) {
                    return eJ(eH.encode(e))
                } : function(e) {
                    return eq(e.replace(eY, eK))
                },
                eX = Object.defineProperty,
                eQ = Object.getOwnPropertyDescriptor,
                e$ = function(e, t, n, x) {
                    for (var i, r = x > 1 ? void 0 : x ? eQ(t, n) : t, a = e.length - 1; a >= 0; a--)(i = e[a]) && (r = (x ? i(t, n, r) : i(r)) || r);
                    return x && r && eX(t, n, r), r
                },
                e0 = function() {
                    function e(t) {
                        var n = this;
                        tb(this, e), this.cgiBatchSize = _.cgiBatchSize, this.reportThreshold = _.reportThreshold, this.reportDelay = _.reportDelay, this.triggerExecuteSend = function(e) {
                            var t, n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
                                x = [];
                            return function() {
                                for (var i = arguments.length, r = Array(i), a = 0; a < i; a++) r[a] = arguments[a];
                                return clearTimeout(t), t = setTimeout(function() {
                                    var t = e.apply(void 0, r);
                                    x.forEach(function(e) {
                                        return e(t)
                                    }), x = []
                                }, n), new Promise(function(e) {
                                    return x.push(e)
                                })
                            }
                        }(function() {
                            n.executeSend()
                        }, 1e3 * this.reportDelay), this.inspectDelay = _.inspectDelay, this.inspectTimer = void 0, this.isNeedContinueSend = !1, this.getBaseInfo = t.getBaseInfo, this.reportLog = t.reportLog, this.queueManager = t.queueManager, this.configManager = t.configManager, this.onReportComplete = t.onReportComplete, this.onReportFail = t.onReportFail, this.flushSend(), this.startInspectTimer()
                    }
                    return tp(e, [{
                        key: "batchSend",
                        value: function() {
                            var e, t = this.queueManager.getReportableActions(this.reportThreshold);
                            if (t.length >= this.reportThreshold) this.executeSend();
                            else {
                                var n = (null == (e = this.configManager) ? void 0 : e.getRealTimeActionList()) || _.realTimeActionList;
                                t.some(function(e) {
                                    return n.indexOf(e.action_type) > -1 && !e.is_retry
                                }) ? this.executeSend() : this.triggerExecuteSend()
                            }
                            this.startInspectTimer()
                        }
                    }, {
                        key: "flushSend",
                        value: function() {
                            this.executeSend()
                        }
                    }, {
                        key: "executeSend",
                        value: function() {
                            var t = this;
                            if (!ex.hasDirectGameMask)
                                if (e.currentRequestCount >= e.requestConcurrency) this.isNeedContinueSend = !0;
                                else {
                                    this.isNeedContinueSend = !1;
                                    var n = (e.requestConcurrency - e.currentRequestCount) * this.cgiBatchSize,
                                        x = this.queueManager.getReportableActions(n),
                                        i = this.getBaseInfo();
                                    if (i.openid || i.unionid || (X.warn("请尽快调用 setOpenId 或 setUnionId 方法设置用户ID！"), x = x.filter(function(e) {
                                            return null == e ? void 0 : e.ad_trace_id
                                        })), !(x.length <= 0)) {
                                        n < this.queueManager.getReportableActionsLength() && (this.isNeedContinueSend = !0), e.currentRequestCount += Math.ceil(x.length / this.cgiBatchSize);
                                        for (var r = [], a = 0; a < x.length; a += this.cgiBatchSize) {
                                            var o = this.generateActionReportParams(x.slice(a, a + this.cgiBatchSize));
                                            r.push(this.report(o))
                                        }
                                        Promise.all(r).then(function(e) {
                                            var n = e.some(function(e) {
                                                return e >= 0
                                            });
                                            t.isNeedContinueSend && n && t.executeSend()
                                        }).catch(function(e) {
                                            X.error(e), t.reportLog({
                                                message: "executeSend catch: ".concat(e.message),
                                                log_type: S,
                                                err_stack: e.stack
                                            })
                                        })
                                    }
                                }
                        }
                    }, {
                        key: "generateActionReportParams",
                        value: function(e) {
                            var t = [],
                                n = [],
                                x = this.getBaseInfo();
                            return e.forEach(function(e) {
                                n.push(e.action_id);
                                var x = Object.assign({}, e);
                                delete x.inner_status, t.push(x)
                            }), {
                                data: {
                                    info: x,
                                    actions: t
                                },
                                actionIdList: n
                            }
                        }
                    }, {
                        key: "dealSuccessData",
                        value: function(e, t, n) {
                            [51001, 51003].indexOf(null == e ? void 0 : e.code) > -1 ? this.queueManager.updateActionsForReportFail(t) : this.queueManager.removeActions(t), 0 !== (null == e ? void 0 : e.code) && (this.reportLog({
                                log_type: w,
                                code: null == e ? void 0 : e.code,
                                message: "trace_id: " ["concat"](null == e ? void 0 : e.trace_id, "，msg: ").concat(null == e ? void 0 : e.message)
                            }), X.error("上报失败：", e)), this.doTrackCallbackFn(this.onReportComplete, e, n), -1 === [0, 51001, 51003].indexOf(null == e ? void 0 : e.code) && this.doTrackCallbackFn(this.onReportFail, e, n)
                        }
                    }, {
                        key: "dealFailData",
                        value: function(e, t, n) {
                            this.queueManager.updateActionsForReportFail(t), this.reportLog({
                                log_type: w,
                                code: e.code,
                                message: e.message
                            }), X.error("上报失败：", e), this.doTrackCallbackFn(this.onReportComplete, e, n)
                        }
                    }, {
                        key: "report",
                        value: function(n) {
                            var x = {
                                    tFyCU: "sign error msg: "
                                },
                                i = this,
                                r = n.data,
                                a = n.actionIdList;
                            return this.queueManager.updateActionsForReporting(a), X.debug && (X.info("上报行为类型: ", "【" ["concat"](r.actions.map(function(e) {
                                return e.action_type
                            }).join("、"), "】")), X.info("上报请求参数: ", r)), new Promise(function(n) {
                                var o, c, u, f, l, d, h, b, v = Date.now();
                                try {
                                    var p = function(e) {
                                            var t = "",
                                                n = null == e ? void 0 : e.appid,
                                                x = null == e ? void 0 : e.secret_key,
                                                i = null == e ? void 0 : e.sdk_version,
                                                r = null == e ? void 0 : e.timestamp;
                                            if (!(n && x && i && r && 32 === x.length)) return t;
                                            for (var a = eB(i + n + r), o = 0; o < 32; o++) t += o % 2 == 0 ? x[o] : a[o];
                                            return t
                                        }({
                                            appid: null == (o = null == r ? void 0 : r.info) ? void 0 : o.appid,
                                            secret_key: null == (c = null == r ? void 0 : r.info) ? void 0 : c.secret_key,
                                            sdk_version: null == (u = null == r ? void 0 : r.info) ? void 0 : u.sdk_version,
                                            timestamp: v
                                        }),
                                        m = function(e) {
                                            return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? eZ(e).replace(/=/g, "").replace(/[+\/]/g, function(e) {
                                                return "+" == e ? "-" : "_"
                                            }) : eZ(e)
                                        }(JSON.stringify(r));
                                    h = {
                                        "Client-Time": v,
                                        "Sign-Value": eB(m + (null == (f = null == r ? void 0 : r.info) ? void 0 : f.user_action_set_id) + (null == (l = null == r ? void 0 : r.info) ? void 0 : l.secret_key) + p),
                                        "Sign-Version": _.signVersion,
                                        "content-type": "text/plain;charset=UTF-8"
                                    }, b = m
                                } catch (e) {
                                    h = {
                                        "Client-Time": v
                                    }, b = r, i.reportLog({
                                        log_type: P,
                                        message: x.tFyCU.concat(null == e ? void 0 : e.message),
                                        err_stack: null == e ? void 0 : e.stack
                                    }), X.error(e)
                                }
                                wx.request({
                                    url: "https://api.datanexus.qq.com/data-nexus-cgi/miniprogram",
                                    method: "POST",
                                    timeout: (null == (d = i.configManager) ? void 0 : d.getRequestTimeout()) || _.requestTimeout,
                                    header: h,
                                    data: b,
                                    success: function(x) {
                                        X.devLog("上报接口返回码:", null == (o = null == x ? void 0 : x.data) ? void 0 : o.code);
                                        var o, c, u = (null == (c = null == x ? void 0 : x.header) ? void 0 : c["Server-Time"]) || -1;
                                        if (F.revise(u), e.currentRequestCount -= 1, 200 === (null == x ? void 0 : x.statusCode)) return i.dealSuccessData(null == x ? void 0 : x.data, a, r), void n((null == x ? void 0 : x.data).code);
                                        var f = "";
                                        try {
                                            f = "object" == th(null == x ? void 0 : x.data) ? JSON.stringify(null == x ? void 0 : x.data) : null == x ? void 0 : x.data
                                        } catch (e) {
                                            X.error(e)
                                        }
                                        var l = {
                                            code: "number" == t._(null == x ? void 0 : x.statusCode) ? -1 * x.statusCode : -888,
                                            message: "statusCode: ".concat(null == x ? void 0 : x.statusCode, ", data: ").concat(f)
                                        };
                                        i.dealFailData(l, a, r), n(l.code)
                                    },
                                    fail: function(t) {
                                        X.devLog("上报失败:", t), e.currentRequestCount -= 1;
                                        var x = {
                                            code: "number" == typeof(null == t ? void 0 : t.errno) ? -1 * t.errno : -999,
                                            message: null == t ? void 0 : t.errMsg
                                        };
                                        i.dealFailData(x, a, r), n(x.code)
                                    }
                                })
                            })
                        }
                    }, {
                        key: "startInspectTimer",
                        value: function() {
                            var t = this;
                            clearTimeout(this.inspectTimer), this.inspectTimer = setTimeout(function() {
                                e.currentRequestCount >= e.requestConcurrency && (e.currentRequestCount = e.requestConcurrency - 1), t.executeSend(), t.startInspectTimer()
                            }, 1e3 * this.inspectDelay)
                        }
                    }, {
                        key: "doTrackCallbackFn",
                        value: function(e, n, x) {
                            if ("function" == (void 0 === e ? "undefined" : t._(e))) try {
                                for (var i = [], r = 0; r < x.actions.length; r++)
                                    if (!x.actions[r].is_sdk_auto_track) {
                                        var a = x.actions[r],
                                            o = a.action_type,
                                            c = a.action_param,
                                            u = a.action_id,
                                            f = a.action_time;
                                        i.push({
                                            action_type: o,
                                            action_param: c,
                                            action_id: u,
                                            action_time: f
                                        })
                                    } if (i.length) {
                                    var l = x.info,
                                        d = l.user_action_set_id,
                                        h = l.appid,
                                        b = l.openid,
                                        v = l.unionid,
                                        p = l.user_unique_id;
                                    e({
                                        code: null == n ? void 0 : n.code,
                                        message: null == n ? void 0 : n.message,
                                        data: {
                                            actions: i,
                                            info: {
                                                user_action_set_id: d,
                                                appid: h,
                                                openid: b,
                                                unionid: v,
                                                user_unique_id: p
                                            }
                                        }
                                    })
                                }
                            } catch (e) {
                                X.error("返回上报回调数据异常：", e)
                            }
                        }
                    }], [{
                        key: "setRequestConcurrency",
                        value: function(t) {
                            "number" == typeof t ? t < 1 ? X.error(n.hmoaU) : t > 10 ? X.error("网络请求最大并发量不能大于10") : e.requestConcurrency = t : X.error(n.YkqNa)
                        }
                    }]), e
                }();
            e0.currentRequestCount = 0, e0.requestConcurrency = _.requestConcurrency, e$([tI], e0.prototype, "batchSend", 1), e$([tI], e0.prototype, "flushSend", 1), e$([tI], e0.prototype, "executeSend", 1);
            var e1 = function() {
                    function e() {
                        tb(this, e)
                    }
                    return tp(e, [{
                        key: "install",
                        value: function(e, t) {
                            var n = function(t) {
                                eg.subscribe(t, function(t) {
                                    var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                    return function(x) {
                                        var i = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                                        ex.hasDirectGameMask || ("ENTER_FOREGROUND" === t && (ex.activeDuration = Date.now()), e.track(t, Object.assign(n || {}, i, ti(ti({}, te, !0), tn, x))))
                                    }
                                }(t))
                            };
                            n("TICKET"), n("START_APP"), n("ENTER_FOREGROUND"), n("ENTER_BACKGROUND"), "all" === t && (n("LOGIN"), n("ADD_TO_WISHLIST"), n("SHARE"), n("CREATE_GAME_CLUB"), n("TAP_GAME_CLUB"), n("CREATE_GAME_ROOM"), n("JOIN_GAME_ROOM"), n("START_PAY"), n("FINISH_PAY"))
                        }
                    }]), e
                }(),
                e4 = function() {
                    function e() {
                        tb(this, e), this.special_method_symbol = Symbol("special_method_symbol")
                    }
                    return tp(e, [{
                        key: "onPurchase",
                        value: function(e) {
                            return "number" != typeof e && X.warn("付费金额需要为数字"), e <= 0 && X.warn("付费金额需要大于0"), this.wrapTrack("PURCHASE", {
                                value: e
                            })
                        }
                    }, {
                        key: "onEnterForeground",
                        value: function() {
                            return this.wrapTrack("ENTER_FOREGROUND")
                        }
                    }, {
                        key: "onEnterBackground",
                        value: function() {
                            return this.wrapTrack("ENTER_BACKGROUND")
                        }
                    }, {
                        key: "onAppStart",
                        value: function() {
                            return this.wrapTrack("START_APP")
                        }
                    }, {
                        key: "onAppQuit",
                        value: function() {
                            return this.wrapTrack("APP_QUIT")
                        }
                    }, {
                        key: "onAddToWishlist",
                        value: function() {
                            return this.wrapTrack("ADD_TO_WISHLIST")
                        }
                    }, {
                        key: "wrapTrack",
                        value: function(e, t) {
                            return this.track(e, Object.assign(t || {}, ti({}, this.special_method_symbol, 1)))
                        }
                    }]), e
                }(),
                e2 = function() {
                    to(n, e4);
                    var e = tu(n);

                    function n() {
                        return tb(this, n), e.apply(this, arguments)
                    }
                    return tp(n, [{
                        key: "onRegister",
                        value: function() {
                            return this.wrapTrack("REGISTER")
                        }
                    }, {
                        key: "onCreateRole",
                        value: function(e) {
                            return e && "string" != (void 0 === e ? "undefined" : t._(e)) && X.warn("角色名称需要为字符串"), this.wrapTrack("CREATE_ROLE", e ? {
                                name: e
                            } : {})
                        }
                    }, {
                        key: "onTutorialFinish",
                        value: function() {
                            return this.wrapTrack("TUTORIAL_FINISH")
                        }
                    }]), n
                }(),
                e7 = "（如果确认无误，请忽略该提示）",
                e3 = (x = [], {
                    requestActionList: function() {
                        try {
                            ty({
                                conf_name: "data_nexus_common",
                                conf_key: "action_types"
                            }).then(function(e) {
                                j(e) && (x = e)
                            })
                        } catch (e) {
                            X.error(e)
                        }
                    },
                    getActionList: function() {
                        return x
                    }
                }),
                e6 = Object.defineProperty,
                e5 = Object.getOwnPropertyDescriptor,
                e8 = function(e, t, n, x) {
                    for (var i, r = x > 1 ? void 0 : x ? e5(t, n) : t, a = e.length - 1; a >= 0; a--)(i = e[a]) && (r = (x ? i(t, n, r) : i(r)) || r);
                    return x && r && e6(t, n, r), r
                },
                e9 = Symbol("initializedInstance"),
                te = Symbol("autoTrack"),
                tn = Symbol("actionTime"),
                tx = function() {
                    to(x, e2);
                    var e = tu(x);

                    function x(n) {
                        if (tb(this, x), (c = e.call(this)).env = "production", c.sdk_version = "1.5.6", c.sdk_name = "@dn-sdk/minigame", c.deviceInfo = {}, c.gameInfo = {}, c.session_id = "", c.log_id = 0, c.inited = !1, c.initErrMsg = "", null == wx || !wx.createCanvas) return c.initErrMsg = "不支持非微信小游戏中使用", X.error(c.initErrMsg), tf(c);
                        var i, r, a, o, c, u = _;
                        if (x[e9].length >= u.maxSdkInstance) return c.initErrMsg = "初始化超过上限", X.error(c.initErrMsg), tf(c);
                        var f = V(n) ? (function(e) {
                                var t = ["user_action_set_id", "secret_key", "appid", "openid", "unionid", "user_unique_id", "auto_track", "auto_attr", "on_report_fail", "on_report_complete"];
                                for (var n in e) t.includes(n) || X.warn("Invalid property '".concat(n, "' found in config"))
                            }(n), "number" != t._(n.user_action_set_id) ? "user_action_set_id 参数需为 number 类型" : n.user_action_set_id <= 0 ? "user_action_set_id 参数需大于 0" : "string" != t._(n.secret_key) ? "secret_key 参数需为 string 类型" : "" === n.secret_key.trim() ? "缺少 secret_key 参数" : 32 !== n.secret_key.length ? "secret_key 参数需为 32 位字符串" : "string" != typeof n.appid ? "appid 参数需为 string 类型" : "" !== n.appid.trim() || "缺少 appid") : "初始化参数需为 object 类型",
                            l = U();
                        if (!0 !== f) return c.initErrMsg = f, X.error(f), tf(c);
                        var d = null == l ? void 0 : l.appId;
                        if (d && d !== n.appid) return c.initErrMsg = "初始化传入的appid与当前小游戏appid不一致", X.error(c.initErrMsg), tf(c);
                        c.config = n, tT(n, "auto_track") || (c.config.auto_track = _.autoTrack), c.openid = n.openid, c.unionid = n.unionid, c.user_unique_id = n.user_unique_id, c.onReportComplete = n.on_report_complete, c.onReportFail = n.on_report_fail, c.saveValidOpenidToStorage();
                        var h = n.user_action_set_id;
                        return x[e9].includes(h) ? (c.initErrMsg = "同个数据源[".concat(h, "]只能初始化一次"), X.error(c.initErrMsg), c.reportLog({
                            log_type: S,
                            message: c.initErrMsg
                        })) : (c.reportLog = c.reportLog.bind(tl(c)), c.getTrackBaseInfo = c.getTrackBaseInfo.bind(tl(c)), ex.activeDuration = Date.now(), c.deviceInfo = N(), c.gameInfo = Q(), c.session_id = tk(), c.queueManage = new es({
                            userActionSetId: h,
                            maxLength: u.maxQueueLength,
                            ogEvents: ey
                        }), c.actionReporter = new e0({
                            getBaseInfo: c.getTrackBaseInfo,
                            reportLog: c.reportLog,
                            queueManager: c.queueManage,
                            configManager: eT,
                            onReportComplete: c.onReportComplete,
                            onReportFail: c.onReportFail
                        }), c.inited = !0, x[e9].push(h), c.useAutoTrack(), c.doReportOnEnterBackground(), "release" === (null == l ? void 0 : l.envVersion) ? X.info("初始化成功") : (r = (i = {
                            conf_name: "mini_game_sdk_common",
                            conf_key: "version",
                            sdk_version: c.sdk_version,
                            default_download_url: "https://sr-home-1257214331.cos.ap-guangzhou.myqcloud.com/sdk/dn-sdk-minigame/dn-sdk-minigame.zip",
                            fail_handler: function() {
                                c.inited = !1
                            }
                        }).sdk_version, a = i.default_download_url, o = i.fail_handler, ty({
                            conf_name: i.conf_name,
                            conf_key: i.conf_key
                        }).then(function(e) {
                            if (V(e)) {
                                var t = null == e ? void 0 : e.blackVersions,
                                    n = null == e ? void 0 : e.minVersion,
                                    x = null == e ? void 0 : e.bestVersion,
                                    i = null == e ? void 0 : e.downloadUrl,
                                    c = a;
                                return i && /^https/ ["test"](i) && (c = i), j(t) && (null == t ? void 0 : t.indexOf(r)) > -1 ? (null == o || o(), void X.error("初始化失败！当前SDK版本存在兼容问题，请尽快升级至最新版！下载地址：" ["concat"](c))) : n && 0 > Y(r, n) ? (null == o || o(), void X.error("初始化失败！当前SDK版本过低，请尽快升级至最新版！下载地址：".concat(c))) : (x && 0 > Y(r, x) && X.warn("新版本SDK已上线，强烈建议您升级至最新版，尽早享受新特性！下载地址：".concat(c)), void X.info("初始化成功"))
                            }
                            X.info("初始化成功")
                        })["catch"](function() {
                            X.info("初始化成功")
                        }), e3.requestActionList(), tN(n.openid))), tf(c)
                    }
                    return tp(x, [{
                        key: "getInitResult",
                        value: function() {
                            return {
                                inited: this.inited,
                                initErrMsg: this.initErrMsg
                            }
                        }
                    }, {
                        key: "track",
                        value: function(e, x) {
                            if (!this.inited || !this.queueManage) return X.error("上报失败，请先完成初始化"), {
                                code: 100,
                                message: "未完成初始化或重复初始化导致初始化失败，请先完成初始化"
                            };
                            var i, r, a = eR.validateActionType(e),
                                o = eR.validateActionParam(x);
                            if (a && o) {
                                this.openid || this.unionid || X.warn("缺少 openid 或 unionid");
                                var c = _.actionParamMaxLength;
                                if (JSON.stringify(x || {}).length > c) return X.error("监测到超过".concat(c, "的上报日志：").concat(e, " ").concat(x)), {
                                    code: 102,
                                    message: "action_param 参数过大，不能超过 ".concat(c, " 字符")
                                };
                                var u = !(null == x || !x[te]),
                                    f = this.createAction(e, x || {}, u);
                                "release" !== (null == (i = U()) ? void 0 : i.envVersion) && function(e, x) {
                                    try {
                                        e.is_sdk_auto_track || (function(e) {
                                            try {
                                                var t = e3.getActionList();
                                                if (!t.includes(e)) {
                                                    var x, i = function(e) {
                                                        var t = "u" > typeof Symbol && e[Symbol.iterator] || e["@@iterator"];
                                                        if (!t) {
                                                            if (Array.isArray(e) || (t = ta(e))) {
                                                                t && (e = t);
                                                                var n = 0,
                                                                    x = function() {};
                                                                return {
                                                                    s: x,
                                                                    n: function() {
                                                                        return n >= e.length ? {
                                                                            done: !0
                                                                        } : {
                                                                            done: !1,
                                                                            value: e[n++]
                                                                        }
                                                                    },
                                                                    e: function(e) {
                                                                        throw e
                                                                    },
                                                                    f: x
                                                                }
                                                            }
                                                            throw TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
                                                        }
                                                        var i, r = !0,
                                                            a = !1;
                                                        return {
                                                            s: function() {
                                                                t = t.call(e)
                                                            },
                                                            n: function() {
                                                                var e = t.next();
                                                                return r = e.done, e
                                                            },
                                                            e: function(e) {
                                                                a = !0, i = e
                                                            },
                                                            f: function() {
                                                                try {
                                                                    r || null == t["return"] || t["return"]()
                                                                } finally {
                                                                    if (a) throw i
                                                                }
                                                            }
                                                        }
                                                    }(t);
                                                    try {
                                                        for (i.s(); !(x = i.n()).done;) {
                                                            var r = x.value;
                                                            if (n.AtpbJ(tO, r, e) <= parseInt((.3 * r.length).toString())) {
                                                                X.warn("通过SDK上报的".concat(e, "行为名称可能有误，请检查该行为类型是否为腾讯广告提供的标准行为！").concat(e7));
                                                                break
                                                            }
                                                        }
                                                    } catch (e) {
                                                        i.e(e)
                                                    } finally {
                                                        i.f()
                                                    }
                                                }
                                            } catch (e) {
                                                X.error(e)
                                            }
                                        }(e.action_type), "minigame" === x ? function(e, t) {
                                            var n, x, i;
                                            try {
                                                ["PURCHASE", "ADD_TO_CART"].includes(e.action_type) && e.action_param && tT(e.action_param, "value") && ("number" != typeof(null == (n = e.action_param) ? void 0 : n.value) ? X.warn("通过SDK上报的" ["concat"](e.action_type, "行为携带的金额参数需要为数字！")) : (null == (x = e.action_param) ? void 0 : x.value) <= 0 ? X.warn("通过SDK上报的".concat(e.action_type, "行为携带的金额参数需要大于0！")) : "minigame" === t && (null == (i = e.action_param) ? void 0 : i.value) < 100 && X.warn("通过SDK上报的".concat(e.action_type, "行为携带的金额参数可能有误，金额的单位为‘分’，请检查金额是否正确！").concat(e7)))
                                            } catch (e) {
                                                X.error(e)
                                            }
                                        }(e, x) : "miniprogram" === x && function(e) {
                                            try {
                                                var n = null == e ? void 0 : e.action_type,
                                                    x = (null == e ? void 0 : e.action_param) || {};
                                                "PURCHASE" === n && tT(x, "value") && ("number" != t._(null == x ? void 0 : x.value) ? X.warn("通过SDK上报的".concat(n, "行为携带的金额参数需要为数字！")) : (null == x ? void 0 : x.value) <= 0 && X.warn("通过SDK上报的".concat(n, "行为携带的金额参数需要大于0！")))
                                            } catch (e) {
                                                X.error(e)
                                            }
                                        }(e))
                                    } catch (e) {
                                        X.error(e)
                                    }
                                }(f, "minigame");
                                var l = this.queueManage.addAction(f);
                                return null == (r = this.actionReporter) || r.batchSend(), l
                            }
                            return {
                                code: 101,
                                message: "action_type 或 action_param 参数错误"
                            }
                        }
                    }, {
                        key: "flush",
                        value: function() {
                            var e;
                            null == (e = this.actionReporter) || e.flushSend()
                        }
                    }, {
                        key: "setOpenId",
                        value: function(e) {
                            if (e && "string" == typeof e) return this.openid = e, this.gameInfo.ad_trace_id && !O.getSync(g) && eg.publish("START_APP"), this.flush(), this.saveValidOpenidToStorage(), "release" !== (null == (t = U()) ? void 0 : t.envVersion) && tN(e), {
                                code: 0,
                                message: "成功"
                            };
                            var t, n = "openid 格式错误";
                            return X.error(n), {
                                code: 101,
                                message: n
                            }
                        }
                    }, {
                        key: "setUnionId",
                        value: function(e) {
                            if (e && "string" == (void 0 === e ? "undefined" : t._(e))) return this.unionid = e, this.flush(), {
                                code: 0,
                                message: "成功"
                            };
                            var n = "unionid 格式错误";
                            return X.error(n), {
                                code: 101,
                                message: n
                            }
                        }
                    }, {
                        key: "setUserUniqueId",
                        value: function(e) {
                            if (e && "string" == typeof e) return this.user_unique_id = e, {
                                code: 0,
                                message: "成功"
                            };
                            var t = "user_unique_id 格式错误";
                            return X.error(t), {
                                code: 101,
                                message: t
                            }
                        }
                    }, {
                        key: "doReportOnEnterBackground",
                        value: function() {
                            var e = this;
                            wx.onHide(function() {
                                var t, n;
                                null == (t = e.actionReporter) || t.flushSend(), null == (n = e.queueManage) || n.reportLostNum()
                            })
                        }
                    }, {
                        key: "getTrackBaseInfo",
                        value: function() {
                            var e, t, n = U();
                            return Object.assign({}, this.deviceInfo, (e = this.config, t = {}, ["user_action_set_id", "appid", "openid", "secret_key", "user_unique_id", "unionid"].forEach(function(n) {
                                tT(e, n) && (t[n] = e[n])
                            }), t), {
                                local_id: R(),
                                sdk_name: this.sdk_name,
                                sdk_version: this.sdk_version,
                                openid: this.openid || B(),
                                unionid: this.unionid,
                                user_unique_id: this.user_unique_id,
                                inner_param: {
                                    app_env_version: n.envVersion,
                                    app_version: n.version
                                }
                            })
                        }
                    }, {
                        key: "createAction",
                        value: function(e, t) {
                            for (var n = "1|0|5|3|2|4".split("|"), x = 0;;) {
                                switch (n[x++]) {
                                    case "0":
                                        null != t && t[te] && delete t[te];
                                        continue;
                                    case "1":
                                        var i = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
                                        continue;
                                    case "2":
                                        var r = {
                                            action_id: tk(),
                                            action_param: t,
                                            action_time: a,
                                            action_type: e,
                                            is_retry: !1,
                                            is_sdk_auto_track: i,
                                            retry_count: 0,
                                            revised_action_time: F.getRevisedcurrentTimeMillis(),
                                            log_id: ++this.log_id,
                                            session_id: this.session_id,
                                            pkg_channel_id: this.gameInfo.pkg_channel_id,
                                            source_scene: this.gameInfo.source_scene,
                                            network_type: D(),
                                            ad_trace_id: this.gameInfo.ad_trace_id,
                                            channel: this.getChannelByActionType(e)
                                        };
                                        continue;
                                    case "3":
                                        null != t && t[tn] && (a = null == t ? void 0 : t[tn], delete t[tn]);
                                        continue;
                                    case "4":
                                        return null != t && t[this.special_method_symbol] && (this.addActionInnerParam(r, "is_special_method", !0), delete t[this.special_method_symbol]), eT.getChannelClaimActionList().indexOf(e) > -1 && this.gameInfo.launch_options && this.addActionInnerParam(r, "launch_options", this.gameInfo.launch_options), r;
                                    case "5":
                                        var a = Date.now();
                                        continue
                                }
                                break
                            }
                        }
                    }, {
                        key: "addActionInnerParam",
                        value: function(e, t, n) {
                            e.inner_param && V(e.inner_param) ? e.inner_param[t] = n : e.inner_param = ti({}, t, n)
                        }
                    }, {
                        key: "getChannelByActionType",
                        value: function(e) {
                            var t = "";
                            return eT.getChannelClaimActionList().indexOf(e) > -1 ? t = this.gameInfo.channel || "" : eT.getNoClaimActionList().indexOf(e) > -1 && (t = "UNKNOWN"), t
                        }
                    }, {
                        key: "reportLog",
                        value: function(e) {
                            var t, n, x = {
                                user_action_set_id: null == (t = this.config) ? void 0 : t.user_action_set_id,
                                appid: null == (n = this.config) ? void 0 : n.appid,
                                session_id: this.session_id
                            };
                            tg(Object.assign(x, e))
                        }
                    }, {
                        key: "useAutoTrack",
                        value: function() {
                            var e;
                            if (null != (e = this.config) && e.auto_track) {
                                var t = !0,
                                    n = O.getSync(p);
                                (null == n ? void 0 : n.ap) === L ? t = !0 : (null == n ? void 0 : n.ap) === E && (t = !1), "devtools" === N().wx_platform && (t = !0), new e1().install(this, t ? "all" : "lifecycle"), eI(), t && eE(), this.getAutoProxyRemoteConfig()
                            }
                        }
                    }, {
                        key: "getAutoProxyRemoteConfig",
                        value: function() {
                            var e, t, n, x = N();
                            x.os && x.os_version && null != (t = this.config) && t.user_action_set_id && (e = {
                                conf_name: "MG",
                                conf_param: {
                                    user_action_set_id: null == (n = this.config) ? void 0 : n.user_action_set_id,
                                    sdk_version: this.sdk_version,
                                    os_type: (null == x ? void 0 : x.os) || "",
                                    os_version: Z(x.os_version),
                                    device_brand: (null == x ? void 0 : x.device_brand) || "",
                                    weixin_lib_version: (null == x ? void 0 : x.wx_lib_version) || "",
                                    weixin_version: (null == x ? void 0 : x.wx_version) || ""
                                }
                            }, new Promise(function(t) {
                                wx.request({
                                    method: "POST",
                                    url: "https://api.datanexus.qq.com/data-nexus-config/v1/sdk/minigame/get",
                                    data: e,
                                    timeout: _.requestTimeout,
                                    success: function(e) {
                                        t_(e, t, "minigame/get"), tw(e)
                                    },
                                    fail: function(e) {
                                        tS(e, "minigame/get")
                                    }
                                })
                            })).then(function(e) {
                                V(e) && O.setSync(p, e)
                            })
                        }
                    }, {
                        key: "saveValidOpenidToStorage",
                        value: function() {
                            var e;
                            this.openid && (e = this.openid, /^[a-zA-Z0-9_-]{28,30}$/ ["test"](e)) && O.setSync(g, this.openid)
                        }
                    }], [{
                        key: "setRequestConcurrency",
                        value: function(e) {
                            e0.setRequestConcurrency(e)
                        }
                    }, {
                        key: "setDebug",
                        value: function(e) {
                            X.debug = e
                        }
                    }]), x
                }();
            tx[e9] = [], e8([tI], tx.prototype, "track", 1), e8([tI, function(e, t, n) {
                var x = n.value;
                return n.value = function() {
                    if (this.inited) {
                        for (var e = arguments.length, t = Array(e), n = 0; n < e; n++) t[n] = arguments[n];
                        return x.apply(this, t)
                    }
                    X.error("上报失败，请先完成初始化")
                }, n
            }], tx.prototype, "flush", 1), e8([tI], tx.prototype, "setOpenId", 1), e8([tI], tx.prototype, "setUnionId", 1), e8([tI], tx.prototype, "setUserUniqueId", 1), e8([tI], tx.prototype, "doReportOnEnterBackground", 1), e8([tI], tx.prototype, "getTrackBaseInfo", 1), e8([tI], tx.prototype, "useAutoTrack", 1), a.exports = {
                DnSdk: tx
            }, window.DnSdk = tx
        }

        function ti(e, t, n) {
            return (t = tm(t)) in e ? Object.defineProperty(e, t, {
                value: n,
                enumerable: !0,
                configurable: !0,
                writable: !0
            }) : e[t] = n, e
        }

        function tr(e) {
            return function(e) {
                if (Array.isArray(e)) return ts(e)
            }(e) || function(e) {
                if ("undefined" != ("u" < typeof Symbol ? "undefined" : t._(Symbol)) && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e)
            }(e) || ta(e) || function() {
                throw TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
            }()
        }

        function ta(e, n) {
            if (e) {
                if ("string" == (void 0 === e ? "undefined" : t._(e))) return ts(e, n);
                var x = Object.prototype.toString.call(e).slice(8, -1);
                return "Object" === x && e.constructor && (x = e.constructor.name), "Map" === x || "Set" === x ? Array.from(e) : "Arguments" === x || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(x) ? ts(e, n) : void 0
            }
        }

        function ts(e, t) {
            (null == t || t > e.length) && (t = e.length);
            for (var n = 0, x = Array(t); n < t; n++) x[n] = e[n];
            return x
        }

        function to(e, t) {
            if ("function" != typeof t && null !== t) throw TypeError("Super expression must either be null or a function");
            e.prototype = Object.create(t && t.prototype, {
                constructor: {
                    value: e,
                    writable: !0,
                    configurable: !0
                }
            }), Object.defineProperty(e, "prototype", {
                writable: !1
            }), t && tc(e, t)
        }

        function tc(e, t) {
            return (tc = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(e, t) {
                return e.__proto__ = t, e
            })(e, t)
        }

        function tu(e) {
            var n = function() {
                if ("undefined" == ("u" < typeof Reflect ? "undefined" : t._(Reflect)) || !Reflect.construct || Reflect.construct.sham) return !1;
                if ("function" == ("u" < typeof Proxy ? "undefined" : t._(Proxy))) return !0;
                try {
                    return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {})), !0
                } catch (e) {
                    return !1
                }
            }();
            return function() {
                var t, x = td(e);
                if (n) {
                    var i = td(this).constructor;
                    t = Reflect.construct(x, arguments, i)
                } else t = x.apply(this, arguments);
                return tf(this, t)
            }
        }

        function tf(e, t) {
            if (t && ("object" === th(t) || "function" == typeof t)) return t;
            if (void 0 !== t) throw TypeError("Derived constructors may only return object or undefined");
            return tl(e)
        }

        function tl(e) {
            if (void 0 === e) throw ReferenceError("this hasn't been initialised - super() hasn't been called");
            return e
        }

        function td(e) {
            return (td = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
                return e.__proto__ || Object.getPrototypeOf(e)
            })(e)
        }

        function th(e) {
            return (th = "function" == ("u" < typeof Symbol ? "undefined" : t._(Symbol)) && "symbol" == t._(Symbol.iterator) ? function(e) {
                return void 0 === e ? "undefined" : t._(e)
            } : function(e) {
                return e && "function" == ("u" < typeof Symbol ? "undefined" : t._(Symbol)) && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : void 0 === e ? "undefined" : t._(e)
            })(e)
        }

        function tb(t, n) {
            if (!e._(t, n)) throw TypeError("Cannot call a class as a function")
        }

        function tv(e, t) {
            for (var n = 0; n < t.length; n++) {
                var x = t[n];
                x.enumerable = x.enumerable || !1, x.configurable = !0, "value" in x && (x.writable = !0), Object.defineProperty(e, tm(x.key), x)
            }
        }

        function tp(e, t, n) {
            return t && tv(e.prototype, t), n && tv(e, n), Object.defineProperty(e, "prototype", {
                writable: !1
            }), e
        }

        function tm(e) {
            var t = function(e, t) {
                if ("object" !== th(e) || null === e) return e;
                var n = e[Symbol.toPrimitive];
                if (void 0 !== n) {
                    var x = n.call(e, t);
                    if ("object" !== th(x)) return x;
                    throw TypeError("@@toPrimitive must return a primitive value.")
                }
                return String(e)
            }(e, "string");
            return "symbol" === th(t) ? t : String(t)
        }

        function tg(e, n) {
            try {
                var x = N(),
                    i = U(),
                    r = {
                        sdk_version: "1.5.6",
                        sdk_name: "@dn-sdk/minigame",
                        device_brand: null == x ? void 0 : x.device_brand,
                        device_model: null == x ? void 0 : x.device_model,
                        wx_version: null == x ? void 0 : x.wx_version,
                        wx_lib_version: null == x ? void 0 : x.wx_lib_version,
                        wx_platform: null == x ? void 0 : x.wx_platform,
                        os: null == x ? void 0 : x.os,
                        os_version: null == x ? void 0 : x.os_version,
                        local_id: R(),
                        env_version: null == i ? void 0 : i.envVersion,
                        appid: null == i ? void 0 : i.appId
                    },
                    a = Object.assign(r, e);
                wx.request({
                    url: "https://api.datanexus.qq.com/data-nexus-trace/log",
                    data: a,
                    method: "POST",
                    timeout: _.requestTimeout,
                    success: function(e) {
                        "function" == (void 0 === n ? "undefined" : t._(n)) && 200 === (null == e ? void 0 : e.statusCode) && n()
                    }
                })
            } catch (e) {
                X.error(e)
            }
        }

        function ty(e) {
            return new Promise(function(t, n) {
                wx.request({
                    method: "POST",
                    url: "https://api.datanexus.qq.com/data-nexus-config/v1/sdk/config/get",
                    data: e,
                    timeout: _.requestTimeout,
                    success: function(e) {
                        t_(e, t, "config/get", n), tw(e)
                    },
                    fail: function(e) {
                        tS(e, "config/get", n)
                    }
                })
            })
        }

        function t_(e, n, x, i) {
            var r, a, o, c, u = null == e ? void 0 : e.statusCode,
                f = null == (r = null == e ? void 0 : e.data) ? void 0 : r.code;
            if (200 !== u || 0 !== f) {
                var l = f;
                200 !== u && (l = "number" == (void 0 === u ? "undefined" : t._(u)) ? -1 * u : -888), tg({
                    log_type: k,
                    message: "cgiName: ".concat(x, ", statusCode: ").concat(u, ", code: ").concat(f, ", traceid: ").concat(null == (o = null == e ? void 0 : e.data) ? void 0 : o.trace_id),
                    code: l
                }), null == i || i(null == (c = null == e ? void 0 : e.data) ? void 0 : c.data)
            } else n(null == (a = e.data) ? void 0 : a.data)
        }

        function tS(e, n, x) {
            tg({
                log_type: k,
                message: "cgiName: ".concat(n, " , message: ").concat(null == e ? void 0 : e.errMsg, " "),
                code: "number" == t._(null == e ? void 0 : e.errno) ? -1 * e.errno : -999
            }), null == x || x(e)
        }

        function tw(e) {
            var t, n = +(null == (t = null == e ? void 0 : e.header) ? void 0 : t["Server-Time"]);
            n > 17266752e5 && F.revise(n)
        }

        function tk() {
            var e = new Date().getTime(),
                t = Math.abs(1e3 * (e - z));
            return "xxxxxxxxxxxx4xxxyxxxxxxxxxxxxxxx".replace(/[xy]/g, function(n) {
                var x = 16 * Math.random();
                return e > 0 ? (x = (e + x) % 16 | 0, e = Math.floor(e / 16)) : (x = (t + x) % 16 | 0, t = Math.floor(t / 16)), ("x" === n ? x : 3 & x | 8).toString(16).replace(/-/g, "")
            })
        }

        function tT(e, t) {
            return Object.prototype.hasOwnProperty.call(e, t)
        }

        function tI(e, t, n) {
            var x = n.value;
            return n.value = function() {
                for (var n = arguments.length, i = Array(n), r = 0; r < n; r++) i[r] = arguments[r];
                try {
                    return x.apply(this, i)
                } catch (n) {
                    try {
                        X.error.apply(X, ["calling ".concat(e.constructor.name, ".").concat(t, " error with arguments")].concat(i)), X.error(n);
                        var a = {
                            log_type: S,
                            message: "[safeExcutable] ".concat(e.constructor.name, ".").concat(t, ": ").concat(null == n ? void 0 : n.message),
                            err_stack: null == n ? void 0 : n.stack
                        };
                        H(this.reportLog) ? this.reportLog(a) : tg(a)
                    } catch (e) {}
                }
            }, n
        }

        function tA(e) {
            return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e["default"] : e
        }

        function tP(e, t, n, x) {
            try {
                if (!em || null == e || !e[t]) return;
                e[t] = new em(e[t], {
                    apply: function(e, t, i) {
                        x && tE(function() {
                            return x.apply(void 0, tr(i))
                        });
                        var r, a, o = !!(null != (r = i[0]) && r.success || null != (a = i[0]) && a.fail);
                        o && ["success", "fail"].forEach(function(e) {
                            if (i[0][e]) try {
                                i[0][e] = new em(i[0][e], {
                                    apply: function(t, x, r) {
                                        return tE(function() {
                                            return n.apply(void 0, [e, i[0]].concat(tr(r)))
                                        }), t.apply(x, r)
                                    }
                                })
                            } catch (e) {
                                tM(e)
                            }
                        });
                        var c = e.apply(t, i);
                        return !o && c && "[object Promise]" === Object.prototype.toString.call(c) ? c.then(function(e) {
                            return tE(function() {
                                return n("success", i[0], e)
                            }), e
                        }).catch(function(e) {
                            throw tE(function() {
                                return n("fail", i[0], e)
                            }), e
                        }) : c
                    }
                })
            } catch (e) {
                tM(e)
            }
        }

        function tC(e, t, n) {
            try {
                if (!em || null == e || !e[t]) return;
                e[t] = new em(e[t], {
                    apply: function(e, t, x) {
                        var i = "function" == typeof x[0];
                        if (i) try {
                            x[0] = new em(x[0], {
                                apply: function(e, t, x) {
                                    var i = e.call.apply(e, [t].concat(tr(x)));
                                    return tE(function() {
                                        return n(i)
                                    }), i
                                }
                            })
                        } catch (e) {
                            tM(e)
                        }
                        var r = e.call.apply(e, [t].concat(tr(x)));
                        return i || tE(function() {
                            return n(r)
                        }), r
                    }
                })
            } catch (e) {
                tM(e)
            }
        }

        function tL(e) {
            var t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "",
                n = arguments.length > 2 ? arguments[2] : void 0,
                x = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [],
                i = arguments.length > 4 ? arguments[4] : void 0;
            try {
                if (!em || null == e || !e[t]) return;
                e[t] = new em(e[t], {
                    apply: function(e, r, a) {
                        var o = e.call.apply(e, [r].concat(tr(a)));
                        return n && eC[t] || (tE(function() {
                            return null == i ? void 0 : i(o)
                        }), x.forEach(function(e) {
                            var t = e.eventName,
                                n = e.isAsync,
                                x = e.proxyEvent;
                            n ? tP(o, t, x) : tC(o, t, x)
                        })), n && (eC[t] = !0), o
                    }
                })
            } catch (e) {
                tM(e)
            }
        }

        function tE(e) {
            try {
                e()
            } catch (e) {
                tM(e)
            }
        }

        function tM(e) {
            tg({
                log_type: I,
                message: null == e ? void 0 : e.message,
                err_stack: null == e ? void 0 : e.stack
            })
        }

        function tO(e, t) {
            try {
                if (0 === e.length) return t.length;
                if (0 === t.length) return e.length;
                for (var n = [], x = 0; x <= t.length; x++) n[x] = [x];
                for (var i = 0; i <= e.length; i++) n[0][i] = i;
                for (var r = 1; r <= t.length; r++)
                    for (var a = 1; a <= e.length; a++) t.charAt(r - 1) === e.charAt(a - 1) ? n[r][a] = n[r - 1][a - 1] : n[r][a] = Math.min(n[r - 1][a - 1] + 1, n[r][a - 1] + 1, n[r - 1][a] + 1);
                return n[t.length][e.length]
            } catch (e) {
                X.error(e)
            }
        }

        function tN(e) {
            try {
                e && !/^[a-zA-Z0-9_\-]+$/ ["test"](e) && X.warn("通过SDK上报的openid：".concat(e, "可能有误，请检查openid是否正确！").concat(e7))
            } catch (e) {
                X.error(e)
            }
        }
    }(), __export("default", a.exports), a.exports.DnSdk
}, {})
