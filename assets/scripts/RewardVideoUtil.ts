// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './platform-const';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_getRewardVideoContext, __exp_playRewardVideo, __exp_runAdSideEffect, __exp_serializeAdValue, __exp_traceRewardVideo, __exp_RewardVideoTrace;
export {
    __exp_getRewardVideoContext as getRewardVideoContext, __exp_playRewardVideo as playRewardVideo, __exp_runAdSideEffect as runAdSideEffect, __exp_serializeAdValue as serializeAdValue, __exp_traceRewardVideo as traceRewardVideo, __exp_RewardVideoTrace as RewardVideoTrace
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "getRewardVideoContext":
            __exp_getRewardVideoContext = v;
            break;
        case "playRewardVideo":
            __exp_playRewardVideo = v;
            break;
        case "runAdSideEffect":
            __exp_runAdSideEffect = v;
            break;
        case "serializeAdValue":
            __exp_serializeAdValue = v;
            break;
        case "traceRewardVideo":
            __exp_traceRewardVideo = v;
            break;
        case "RewardVideoTrace":
            __exp_RewardVideoTrace = v;
            break;
    }
    return v;
}
var n, x, i, r;
__export({
    getRewardVideoContext: function() {
        var e, t;
        return null != (e = null == (t = o) ? void 0 : t.getDiagnosticContext()) ? e : {
            ad_pending: !1
        }
    },
    playRewardVideo: function(e, t) {
        var n;
        return new Promise(function(x, i) {
            var a, o = !1,
                c = function(e) {
                    var x, i;
                    null == (x = t.trace) || x.stage("on_close"), null == (i = t.trace) || i.result(!0 === (null == e ? void 0 : e.isEnded) ? "completed" : "canceled", e), n(!0 === (null == e ? void 0 : e.isEnded))
                },
                u = function(e) {
                    return n(!1, !0, e, "on_error")
                };
            n = function(n, a, f, d) {
                var h;
                void 0 === a && (a = !1), o || (o = !0, a && (null == (h = t.trace) || h.fail(d, f)), l("offClose", function() {
                    return e.offClose(c)
                }), l("offError", function() {
                    return e.offError(u)
                }), l("hideLoading", t.hideLoading), n ? x() : i(a ? __m2.VideoFailCode.NO_AD : __m2.VideoFailCode.CANCELED), a && l("ad error", function() {
                    return null == t.onError ? void 0 : t.onError(f)
                }), n && l("ad complete", t.onComplete))
            };
            try {
                null == (f = t.trace) || f.stage("subscribe_close"), e.onClose(c), null == (d = t.trace) || d.stage("subscribe_error"), e.onError(u), l("showLoading", t.showLoading), null == (h = t.trace) || h.stage("show");
                var f, d, h, b = e.show();
                Promise.resolve(b).then(function() {
                    var e;
                    o || ("function" == typeof(null == b ? void 0 : b.then) && (null == (e = t.trace) || e.display()), l("hideLoading", t.hideLoading), l("ad show", t.onShow))
                }, function(e) {
                    return n(!1, !0, e, "show_reject")
                })
            } catch (e) {
                null == (a = t.trace) || a.failCurrent(e), n(!1, !0, e)
            }
        })
    },
    runAdSideEffect: l,
    serializeAdValue: u,
    traceRewardVideo: function(e, t, x) {
        void 0 === x && (x = {});
        var i, r = null != (i = e.adTrace) ? i : new f(t, __m0.extends({
            video_source: e.videoSource,
            type: e.videoSource,
            item: e.item
        }, x));
        return r.context(x), r
    }
}), void 0;
var a = 0,
    o = null;

function c(e, t) {
    try {
        return null == e ? void 0 : e[t]
    } catch (e) {
        return
    }
}

function u(e) {
    var n = new Set;
    return JSON.stringify(function e(i) {
        if (void 0 === i) return "[undefined]";
        if (null === i) return null;
        if ("object" != (void 0 === i ? "undefined" : t._(i))) return ("number" != typeof i || Number.isFinite(i)) && ["string", "number", "boolean"].includes(void 0 === i ? "undefined" : t._(i)) ? i : String(i);
        if (n.has(i)) return "[Circular]";
        n.add(i);
        for (var r = Array.isArray(i) ? [] : Object.create(null), a = new Set(Object.getOwnPropertyNames(i)), o = 0, c = ["name", "message", "stack", "type", "msg", "code", "errCode", "errMsg", "errno", "cause"]; o < c.length; o++) {
            var u = c[o];
            u in i && a.add(u)
        }
        for (var f, l = __m0.createForOfIteratorHelperLoose(a); !(f = l()).done;) {
            var d = f.value;
            if (!Array.isArray(i) || "length" !== d) try {
                r[d] = e(i[d])
            } catch (e) {
                r[d] = "[Unreadable]"
            }
        }
        return n["delete"](i), r
    }(e))
}
var f = __export("RewardVideoTrace", function() {
    var e = {
        kajYF: "name"
    };

    function x(e, t) {
        this.startedAt = Date.now(), this.requestId = this.startedAt + "-" + ++a + "-" + Math.random().toString(36).slice(2, 10), this.settled = !1, this.displayed = !1, this.currentStage = "request", this.details = void 0, this.track = e, this.details = __m0.extends({}, t), o || (o = this), this.report({
            step: "request"
        })
    }
    var i = x.prototype;
    return i.getDiagnosticContext = function() {
        return {
            ad_pending: !0,
            request_id: this.requestId,
            ad_stage: this.currentStage,
            ad_elapsed_ms: Math.max(0, Date.now() - this.startedAt),
            video_source: this.details.video_source,
            item: this.details.item,
            sdk: this.details.sdk
        }
    }, i.context = function(e) {
        Object.assign(this.details, e)
    }, i.stage = function(e) {
        function t(t) {
            return e.apply(this, arguments)
        }
        return t.toString = function() {
            return e.toString()
        }, t
    }(function(e) {
        this.currentStage = e
    }), i.display = function() {
        this.settled || this.displayed || (this.displayed = !0, this.report({
            step: "display",
            success: !0
        }))
    }, i.result = function(e, t) {
        var x = arguments,
            i = this;
        this.settled || (this.settled = !0, o === this && (o = null), l("ad result report", function() {
            return i.report(__m0.extends({
                step: "completed" === e ? "complete" : "result",
                result: e
            }, x.length > 1 ? {
                result_raw: u(t)
            } : {}))
        }))
    }, i.fail = function(n, x, i) {
        var r = this;
        this.settled || (this.settled = !0, o === this && (o = null), this.stage(n), l("ad error report", function() {
            var n, a, o, f, l, d, h;
            r.report({
                step: "result",
                result: "error",
                reason: i,
                error_type: null != (n = null != (a = c(x, "type")) ? a : c(x, e.kajYF)) ? n : void 0 === x ? "undefined" : t._(x),
                error_code: null != (o = null != (f = c(x, "errCode")) ? f : c(x, "errno")) ? o : c(x, "code"),
                error_msg: null != (l = null != (d = null != (h = c(x, "errMsg")) ? h : c(x, "message")) ? d : c(x, "msg")) ? l : "string" == (void 0 === x ? "undefined" : t._(x)) ? x : void 0,
                error_raw: u(x)
            })
        }))
    }, i.failCurrent = function(e, t) {
        this.fail(this.currentStage, e, t)
    }, i.blocked = function(e, t) {
        this.settled || (this.stage(e), this.context({
            reason: t
        }), this.result("blocked"))
    }, i.report = function(e) {
        var t = this;
        l("ad lifecycle track", function() {
            return t.track("video", __m0.extends({}, t.details, e, {
                request_id: t.requestId,
                stage: t.currentStage,
                elapsed_ms: Date.now() - t.startedAt
            }))
        })
    }, x
}());

function l(e, t) {
    if (t) try {
        Promise.resolve(t())["catch"](function(t) {
            return console.error("[RewardVideo] " + e, t)
        })
    } catch (t) {
        console.error("[RewardVideo] " + e, t)
    }
}
void 0
