// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_TTJumpWXEvent, __exp_TTJumpWXMgr;
export {
    __exp_TTJumpWXEvent as TTJumpWXEvent, __exp_TTJumpWXMgr as TTJumpWXMgr
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "TTJumpWXEvent":
            __exp_TTJumpWXEvent = v;
            break;
        case "TTJumpWXMgr":
            __exp_TTJumpWXMgr = v;
            break;
    }
    return v;
}
var x, i, r;
void 0;
var a, o = __export("TTJumpWXEvent", ((a = {}).Active = "active", a.GameAddiction = "game_addiction", a));
__export("TTJumpWXMgr", function() {
    function e() {
        this.api = null, this.getPlugin = null, this.storage = void 0, this.query = {}, this.context = null, this.states = new Map, this.pending = new Map, this.queue = Promise.resolve()
    }
    var r, a, c = e.prototype;
    return c.init = function(e, t, n) {
        var i;
        this.api || (this.query = __m0.extends({}, null == (i = e.getLaunchOptionsSync()) ? void 0 : i.query), this.api = e, this.getPlugin = t, this.storage = n)
    }, c.isDouyinNewUser = function(e) {
        return !!this.api && !!this.clickid(this.query) && !0 === e
    }, c.onLogin = function(e, t) {
        if (!this.api || null == (n = e.openid) || !n.trim() || null == (x = t.appid) || !x.trim()) return this.context = null, Promise.resolve("not_attributed");
        var n, x, i = this.bind(e, t);
        return this.clickid(i.state.query) ? i.state.activePending ? this.activate(i) : Promise.resolve(i.state.activeReported ? "already_reported" : "not_douyin_new_user") : Promise.resolve("not_attributed")
    }, r = __m0.asyncToGenerator(function(e, t) {
        return n._(this, function(n) {
            return [2, this.isDouyinNewUser(e.isNew) ? (this.validate(e, t), this.activate(this.bind(e, t))) : Promise.resolve("not_douyin_new_user")]
        })
    }), c.reportActive = function(e, t) {
        return r.apply(this, arguments)
    }, c.onAdClick = function() {
        var e = this.context;
        e && this.clickid(e.state.query) && (e.state.clicks++, this.save(e))
    }, c.onAdComplete = function() {
        var e = this,
            t = this.context;
        if (!t || !this.clickid(t.state.query)) return Promise.resolve("not_attributed");
        t.state.completed++, this.save(t);
        var x = {
            clicks: t.state.clicks,
            completed: t.state.completed
        };
        return this.enqueue(__m0.asyncToGenerator(function() {
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        return e.validate(t.login, t.config), [4, e.send(t, o.GameAddiction, x)];
                    case 1:
                        return [2, (n.sent(), "reported")]
                }
            })
        }))
    }, c.bind = function(e, t) {
        var n = "tt_jump_wx_v1:" + JSON.stringify([t.appid, e.openid]),
            i = this.states.get(n);
        i || (i = this.read(n), this.states.set(n, i)), !this.clickid(i.query) && this.clickid(this.query) && (i.query = __m0.extends({}, this.query)), this.isDouyinNewUser(e.isNew) && !i.activeReported && (i.activePending = !0);
        var r = {
            key: n,
            state: i,
            login: __m0.extends({}, e),
            config: __m0.extends({}, t)
        };
        return this.context = r, this.save(r), r
    }, c.activate = function(e) {
        var t = this;
        if (e.state.activeReported) return Promise.resolve("already_reported");
        var x = this.pending.get(e.key);
        if (x) return x;
        var r = {
                clicks: e.state.clicks,
                completed: e.state.completed
            },
            a = this.enqueue(__m0.asyncToGenerator(function() {
                return n._(this, function(n) {
                    switch (n.label) {
                        case 0:
                            return t.validate(e.login, e.config), [4, t.send(e, o.Active, r)];
                        case 1:
                            return [2, (n.sent(), e.state.activeReported = !0, e.state.activePending = !1, t.save(e), "reported")]
                    }
                })
            }));
        return this.pending.set(e.key, a), a.then(function() {
            return t.pending["delete"](e.key)
        }, function() {
            return t.pending["delete"](e.key)
        }), a
    }, c.enqueue = function(e) {
        var t = this.queue.then(e);
        return this.queue = t.catch(function() {}), t
    }, c.clickid = function(e) {
        var n = "string" == t._(e.clickid) ? e.clickid.trim() : "";
        return "null" === n || "undefined" === n ? "" : n
    }, c.validate = function(e, t) {
        var n, x, i, r;
        if (!(null != (n = e.openid) && n.trim() && null != (x = t.appid) && x.trim() && null != (i = t.sign) && i.trim() && null != (r = t.useType) && r.trim())) throw Error("[TTJumpWX] 缺少 openid/appid/sign/useType，尚不能上报归因")
    }, c.read = function(e) {
        var n = {
            query: {},
            clicks: 0,
            completed: 0,
            activePending: !1,
            activeReported: !1
        };
        try {
            var i, r, a, o, c = JSON.parse((null == (o = this.storage) ? void 0 : o.get(e, "")) || "null");
            if (!c || "object" != (void 0 === c ? "undefined" : t._(c))) return n;
            var u = function(e) {
                    return "number" == (void 0 === e ? "undefined" : t._(e)) && Number.isSafeInteger(e) && e >= 0 ? e : 0
                },
                f = c.query && "object" == t._(c.query) && !Array.isArray(c.query) ? c.query : {};
            return {
                query: (i = __m0.extends, r = {}, a = f, i(r, a)),
                clicks: u(c.clicks),
                completed: u(c.completed),
                activePending: !0 === c.activePending,
                activeReported: !0 === c.activeReported
            }
        } catch (e) {
            return n
        }
    }, c.save = function(e) {
        try {
            var t;
            null == (t = this.storage) || t.set(e.key, JSON.stringify(e.state))
        } catch (e) {
            console.warn("[TTJumpWX] 归因存储失败，本次运行继续使用内存状态")
        }
    }, a = __m0.asyncToGenerator(function(e, t, i) {
        var r, a, o, c, u, f, l, d, h, b, v, p, m, g;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    r = 0, n.label = 1;
                case 1:
                    if (!(r < 2)) return [3, 18];
                    a = "9|5|0|3|8|2|1|6|7|4".split("|"), o = 0, n.label = 2;
                case 2:
                    switch (a[o++]) {
                        case "0":
                            return [3, 3];
                        case "1":
                            return [3, 6];
                        case "2":
                            return [3, 7];
                        case "3":
                            return [3, 8];
                        case "4":
                            return [3, 9];
                        case "5":
                            return [3, 10];
                        case "6":
                            return [3, 11];
                        case "7":
                            return [3, 13];
                        case "8":
                            return [3, 14];
                        case "9":
                            return [3, 15]
                    }
                    return [3, 16];
                case 3:
                    return [4, this.getLoginCode()];
                case 4:
                    return c = n.sent(), [4, this.withTimeout(g.getUserLabel({
                        labelId: "iaa_feature",
                        reportData: JSON.stringify({
                            gift_value: i.clicks,
                            gift_value_success: i.completed
                        })
                    }))];
                case 5:
                    return u = n.sent(), [3, 2];
                case 6:
                    return console.log("[TTJumpWX] 归因上报", f), [3, 2];
                case 7:
                    return f = __m0.extends({}, d, {
                        jl_channel: "dy",
                        appid: e.config.appid,
                        sign: e.config.sign,
                        openid: e.login.openid,
                        code: c,
                        clickid: this.clickid(e.state.query),
                        event_type: t,
                        use_type: e.config.useType,
                        ipu: i.completed,
                        encryptedData: u.encryptedData,
                        iv: u.iv
                    }), [3, 2];
                case 8:
                    if (null == u || !u.encryptedData || !u.iv) throw Error("[TTJumpWX] 插件未返回 encryptedData/iv");
                    return [3, 2];
                case 9:
                    if (-1 !== l.code || 1 === r) throw Error("[TTJumpWX] 归因接口未确认成功，code=" + String(l.code));
                    return [3, 2];
                case 10:
                    if (null == g || !g.getUserLabel) throw Error("[TTJumpWX] MiniGameCommon 插件未就绪");
                    return [3, 2];
                case 11:
                    return [4, this.post(null != (m = e.config.conversionUrl) ? m : "https://api.devourad.com/Wechat/dyConversion", f)];
                case 12:
                    return l = n.sent(), [3, 2];
                case 13:
                    if (1 === l.code) return [2];
                    return [3, 2];
                case 14:
                    for (d = {}, h = 0, b = Object.keys(e.state.query); h < b.length; h++) d["jl_" + (v = b[h])] = e.state.query[v];
                    return [3, 2];
                case 15:
                    return g = null == (p = this.getPlugin) ? void 0 : p.call(this), [3, 2];
                case 16:
                    return [3, 17];
                case 17:
                    return r++, [3, 1];
                case 18:
                    return [2]
            }
        })
    }), c.send = function(e, t, n) {
        return a.apply(this, arguments)
    }, c.withTimeout = function(e) {
        var t = {
            GZpcO: function(e, t) {
                return e(t)
            }
        };
        return new Promise(function(n, x) {
            var i = setTimeout(function() {
                return x(Error("[TTJumpWX] 归因调用超时"))
            }, 1e4);
            e.then(function(e) {
                clearTimeout(i), n(e)
            }, function(e) {
                t.GZpcO(clearTimeout, i), x(e)
            })
        })
    }, c.getLoginCode = function() {
        var e = this;
        return this.withTimeout(new Promise(function(t, n) {
            e.api.login({
                success: function(e) {
                    return e.code ? t(e.code) : n(Error("[TTJumpWX] 微信未返回 code"))
                },
                fail: function() {
                    return n(Error("[TTJumpWX] 微信归因登录失败"))
                }
            })
        }))
    }, c.post = function(e, n) {
        var x = this;
        return this.withTimeout(new Promise(function(i, r) {
            x.api.request({
                url: e,
                method: "POST",
                header: {
                    "content-type": "application/json"
                },
                data: n,
                timeout: 1e4,
                success: function(e) {
                    var n = e.data;
                    e.statusCode >= 200 && e.statusCode < 300 && "number" == t._(null == n ? void 0 : n.code) ? i({
                        code: n.code
                    }) : r(Error("[TTJumpWX] 归因接口 HTTP 状态或响应格式异常"))
                },
                fail: function() {
                    return r(Error("[TTJumpWX] 归因请求失败"))
                }
            })
        }))
    }, e
}()), void 0
