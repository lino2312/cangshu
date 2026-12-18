// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './AnalyticsConfig';
import * as __m2 from './ThinkingData';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_GlobalErrorReporter, __exp_globalErrorReporter;
export {
    __exp_GlobalErrorReporter as GlobalErrorReporter, __exp_globalErrorReporter as globalErrorReporter
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "GlobalErrorReporter":
            __exp_GlobalErrorReporter = v;
            break;
        case "globalErrorReporter":
            __exp_globalErrorReporter = v;
            break;
    }
    return v;
}
var n, x, i;

function r(e, t) {
    try {
        return null == e ? void 0 : e[t]
    } catch (e) {
        return
    }
}

function a(e, n) {
    if (null == e) return "";
    try {
        if ("object" == (void 0 === e ? "undefined" : t._(e))) {
            var x, i = new Set,
                r = 40;
            return (null != (x = JSON.stringify(e, function(e, x) {
                if (--r < 0) return "[truncated]";
                if ("string" == (void 0 === x ? "undefined" : t._(x))) return x.slice(0, n);
                if (x && "object" == (void 0 === x ? "undefined" : t._(x))) {
                    if (i.has(x)) return "[circular]";
                    i.add(x)
                }
                return x
            })) ? x : String(e)).slice(0, n)
        }
        return String(e).slice(0, n)
    } catch (e) {
        return "[unserializable error]"
    }
}
void 0;
var o = __export("GlobalErrorReporter", function() {
    function e(e, t) {
        void 0 === e && (e = __m2.thinkingData), void 0 === t && (t = Date.now), this.installed = !1, this.reporting = !1, this.sent = 0, this.suppressed = 0, this.recent = [], this.fingerprints = new Map, this.sink = e, this.now = t
    }
    var n = e.prototype;
    return n.install = function(e, n) {
        var i = this;
        if (void 0 === e && (e = globalThis), !this.installed && __m1.globalErrorConfig.enabled && this.sink.enabled) {
            this.installed = !0;
            for (var a = [], o = !1, c = !1, u = 0, f = ["tt", "wx", "ks", "my", "qg"]; u < f.length; u++) ! function() {
                var t = f[u],
                    n = r(e, t);
                !n || a.includes(n) || (a.push(n), o = i.listen(n, "onError", function(e) {
                    return i.report(e, t + ".onError")
                }) || o, c = i.listen(n, "onUnhandledRejection", function(e) {
                    var n;
                    return i.report(null != (n = r(e, "reason")) ? n : e, t + ".onUnhandledRejection", "unhandled_rejection")
                }) || c)
            }();
            if (!o || !c) {
                var l = "function" == typeof r(e, "addEventListener") ? e : r(e, "window"),
                    d = r(l, "addEventListener");
                if ("function" == (void 0 === d ? "undefined" : t._(d))) {
                    if (!o) try {
                        d.call(l, "error", function(e) {
                            var t;
                            return i.report(null != (t = r(e, "error")) ? t : e, "window.error", "uncaught_exception", e)
                        })
                    } catch (e) {}
                    if (!c) try {
                        d.call(l, "unhandledrejection", function(e) {
                            var t;
                            return i.report(null != (t = r(e, "reason")) ? t : e, "window.unhandledrejection", "unhandled_rejection")
                        })
                    } catch (e) {}
                }
            }
            this.installCocosHook(n)
        }
    }, n.listen = function(e, n, x) {
        try {
            var i = r(e, n);
            return "function" == (void 0 === i ? "undefined" : t._(i)) && (i.call(e, x), !0)
        } catch (e) {
            return !1
        }
    }, n.installCocosHook = function(e) {
        var n = r(e, "_throw");
        if ("function" == (void 0 === n ? "undefined" : t._(n))) {
            var x = this;
            try {
                e._throw = function() {
                    for (var e = arguments.length, t = Array(e), i = 0; i < e; i++) t[i] = arguments[i];
                    return x.report(t[0], "cocos._throw", "cocos_exception"), n.apply(this, t)
                }
            } catch (e) {}
        }
    }, n.report = function(e, n, i, o) {
        if (void 0 === i && (i = "uncaught_exception"), !this.reporting) {
            this.reporting = !0;
            try {
                if (!__m1.globalErrorConfig.enabled || !this.sink.enabled) return;
                if (this.sent >= __m1.globalErrorConfig.maxPerSession) return void this.suppressed++;
                var c, u, f, l, d, h, b = this.now();
                if (this.recent = this.recent.filter(function(e) {
                        return b - e < __m1.globalErrorConfig.windowMs
                    }), this.recent.length >= __m1.globalErrorConfig.maxPerWindow) return void this.suppressed++;
                var v = a(null != (c = null != (u = r(e, "message")) ? u : r(e, "errMsg")) ? c : e, __m1.globalErrorConfig.maxMessageLength) || "Unknown error",
                    p = a(null != (f = r(e, "stack")) ? f : "string" == (void 0 === e ? "undefined" : t._(e)) && e.includes("\n") ? e : "", __m1.globalErrorConfig.maxStackLength),
                    m = {
                        type: i,
                        source: n,
                        msg: v,
                        stack: p,
                        error_name: a(r(e, "name"), 100) || "Error",
                        filename: a(null != (l = r(o, "filename")) ? l : r(e, "filename"), 500),
                        lineno: Number(null != (d = r(o, "lineno")) ? d : r(e, "lineno")) || 0,
                        colno: Number(null != (h = r(o, "colno")) ? h : r(e, "colno")) || 0
                    },
                    g = JSON.stringify([m.error_name, v, p].concat(p ? [] : [m.filename, m.lineno, m.colno])),
                    y = this.fingerprints.get(g);
                if (void 0 !== y && b - y < __m1.globalErrorConfig.dedupeWindowMs) return void this.suppressed++;
                this.fingerprints.set(g, b), this.recent.push(b), this.sent++, m.suppressed_count = this.suppressed, this.sink.track("error", m)
            } catch (e) {} finally {
                this.reporting = !1
            }
        }
    }, e
}());
__export("globalErrorReporter", new o), void 0
