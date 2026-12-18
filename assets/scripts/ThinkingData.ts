// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './env';
import * as __m3 from './CfigEnv';
import * as __m4 from './Config';
import * as __m5 from './AnalyticsConfig';
import * as __m6 from './AnalyticsKeys';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_ThinkingDataService, __exp_thinkingData;
export {
    __exp_ThinkingDataService as ThinkingDataService, __exp_thinkingData as thinkingData
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ThinkingDataService":
            __exp_ThinkingDataService = v;
            break;
        case "thinkingData":
            __exp_thinkingData = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c, u, f, l, d, h;
void 0;
var b = __export("ThinkingDataService", function() {
    var e = {
        TCBqQ: function(e, t) {
            return e != t
        }
    };

    function r() {
        this.initialized = !1, this.accountId = "", this.requestedIdentity = "", this.pending = [], this.context = function() {
            return {}
        }, this.storage = null, this.environment = {}
    }
    var b = r.prototype;
    return b.init = function() {
        if (this.initialized) return !0;
        if (!this.enabled || "u" < typeof TDAnalytics) return !1;
        try {
            this.environment = this.readEnvironment(), TDAnalytics.init(__m5.analyticsConfig), TDAnalytics.setSuperProperties(__m0.extends({}, this.baseProperties(), this.environment)), this.initialized = !0, this.applyIdentity();
            for (var e, t = this.pending.splice(0), i = __m0.createForOfIteratorHelperLoose(t); !(e = i()).done;) {
                var r = e.value;
                this.send(r)
            }
            return !0
        } catch (e) {
            return console.warn("[ThinkingData] initialization failed", e), !1
        }
    }, b.setContextProvider = function(e) {
        this.context = e
    }, b.attachStorage = function(e) {
        this.storage = e;
        try {
            var t, n = (null == e ? void 0 : e.get(__m4.STORAGE_KEY.USER_ID, "")) || (null == e || null == (t = e.getJson(__m4.STORAGE_KEY.USER_DATA_BACKUPS, null)) ? void 0 : t.uuid);
            n && this.login(String(n))
        } catch (e) {}
    }, b.login = function(e) {
        e && this.enabled && (this.requestedIdentity = String(e), this.init() && this.applyIdentity())
    }, b.applyIdentity = function() {
        if (this.requestedIdentity && this.accountId !== this.requestedIdentity) try {
            var e;
            TDAnalytics.login(this.requestedIdentity), this.accountId = this.requestedIdentity, null == (e = this.storage) || e.set(__m4.STORAGE_KEY.USER_ID, this.accountId)
        } catch (e) {
            console.warn("[ThinkingData] identity update failed", e)
        }
    }, b.track = function(e, t, n) {
        void 0 === t && (t = {}), void 0 === n && (n = Date.now()), this.enqueue({
            method: "track",
            event: e,
            properties: t,
            at: n
        })
    }, b.userSet = function(e) {
        this.enqueue({
            method: "userSet",
            properties: e,
            at: Date.now()
        })
    }, b.userSetOnce = function(e) {
        e && this.enqueue({
            method: "userSetOnce",
            properties: e,
            at: Date.now()
        })
    }, b.flush = function() {
        if (this.initialized) try {
            TDAnalytics.flush()
        } catch (e) {}
    }, b.enqueue = function(e) {
        if (this.enabled) try {
            var t = this.init();
            this.prepareCall(e), t ? this.send(e) : this.pending.length < 100 && this.pending.push(e)
        } catch (e) {
            console.warn("[ThinkingData] recording failed", e)
        }
    }, b.prepareCall = function(e) {
        Object.keys(this.environment).length || (this.environment = this.readEnvironment());
        var x = {};
        try {
            x = this.context()
        } catch (e) {}
        e.properties = __m0.extends({}, this.baseProperties(), this.environment, x, e.properties), "string" == t._(e.properties.type) && (e.properties.type = __m6.normalizeAnalyticsPropType(e.properties.type)), "error" === e.event && e.properties.message && !e.properties.msg && (e.properties.msg = e.properties.message)
    }, b.logLocalDevelopmentCall = function(e) {
        try {
            this.prepareCall(e);
            var t = Object.fromEntries(Object.entries(e.properties).filter(function(e) {
                return null != e[1]
            }));
            console.log("[ThinkingData] 本地开发模式上报", {
                method: e.method,
                event: e.event,
                properties: t,
                time: new Date(e.at)
            })
        } catch (e) {
            console.warn("[ThinkingData] 本地开发上报日志失败", e)
        }
    }, b.send = function(t) {
        try {
            var n = Object.fromEntries(Object.entries(t.properties).filter(function(t) {
                return e.TCBqQ(null, t[1])
            }));
            "track" === t.method ? TDAnalytics.track({
                eventName: t.event,
                properties: n,
                time: new Date(t.at)
            }) : TDAnalytics[t.method]({
                properties: n,
                time: new Date(t.at)
            })
        } catch (e) {
            console.warn("[ThinkingData] SDK call failed", e)
        }
    }, b.baseProperties = function() {
        return {
            game: __m3.default.config.projectName,
            version: __m3.default.config.version,
            operator: __m3.default.config.operator,
            is_test: !!__m3.default.config.isTest
        }
    }, b.readEnvironment = function() {
        var e, t, n, x, i, r, o, c, f, l, d, h, b, v, p = globalThis,
            m = null != (n = null != (x = null != (i = null != (r = p.tt) ? r : p.wx) ? i : p.ks) ? x : p.my) ? n : p.qg,
            g = {},
            y = {};
        try {
            g = null != (e = null == m || null == m.getSystemInfoSync ? void 0 : m.getSystemInfoSync()) ? e : {}
        } catch (e) {}
        try {
            y = null != (t = null == m || null == m.getLaunchOptionsSync ? void 0 : m.getLaunchOptionsSync()) ? t : {}
        } catch (e) {}
        return {
            platform: null != (c = ((o = {})[__m1.sys.Platform.WECHAT_GAME] = p.KSGameGlobal ? "ks" : "wechat", o[__m1.sys.Platform.BYTEDANCE_MINI_GAME] = "DY", o[__m1.sys.Platform.ALIPAY_MINI_GAME] = "alipay", o)[__m1.sys.platform]) ? c : __m1.sys.isBrowser ? "H5" : String(__m1.sys.platform),
            scene: String(null != (f = y.scene) ? f : 0),
            appName: null != (l = g.appName) ? l : __m1.sys.isBrowser ? "web" : __m3.default.config.package,
            platform_ver: null != (d = g.version) ? d : "",
            platform_sdk: null != (h = g.SDKVersion) ? h : "",
            device_model: null != (b = g.model) ? b : "",
            system: null != (v = g.system) ? v : ""
        }
    }, __m0.createClass(r, [{
        key: "enabled",
        get: function() {
            return !(!__m5.analyticsConfig.enabled || __m2.EDITOR || __m1.sys.isBrowser) && !(!__m5.analyticsConfig.enableInPreview && __m2.DEBUG)
        }
    }, {
        key: "startupEnabled",
        get: function() {
            return this.enabled && __m3.default.config.operator === __m3.EOperator.Kampfire
        }
    }]), r
}());
__export("thinkingData", new b), void 0
