// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_WECHAT_PENDING_TRUE_REGISTER, __exp_WechatDirectPlayAnalytics;
export {
    __exp_WECHAT_PENDING_TRUE_REGISTER as WECHAT_PENDING_TRUE_REGISTER, __exp_WechatDirectPlayAnalytics as WechatDirectPlayAnalytics
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "WECHAT_PENDING_TRUE_REGISTER":
            __exp_WECHAT_PENDING_TRUE_REGISTER = v;
            break;
        case "WechatDirectPlayAnalytics":
            __exp_WechatDirectPlayAnalytics = v;
            break;
    }
    return v;
}
var t, n;
void 0;
var x = __export("WECHAT_PENDING_TRUE_REGISTER", "wechat_pending_true_register");
__export("WechatDirectPlayAnalytics", function() {
    function e(e) {
        var t = this;
        this.api = null, this.inDirectPlay = !1, this.confirmed = !1, this.loginReady = !1, this.loginEnd = null, this.trueLoginEndSent = !1, this.completing = !1, this.onStatusChange = function(e) {
            t.api && (!0 === (null == e ? void 0 : e.isInDirectGameAd) ? t.confirmed || (t.inDirectPlay = !0) : t.inDirectPlay && !1 === (null == e ? void 0 : e.isInMask) && !1 === e.isInDirectGameAd && !1 === e.isEndByAbnormal && t.confirmRealPlayer())
        }, this.dependencies = e
    }
    var n = e.prototype;
    return n.start = function(e, t) {
        this.dispose(), this.api = e, this.inDirectPlay = 1387 === Number(null == t ? void 0 : t.scene), this.confirmed = !1, this.loginReady = !1, this.loginEnd = null, this.trueLoginEndSent = !1;
        try {
            null == e.onDirectAdStatusChange || e.onDirectAdStatusChange(this.onStatusChange)
        } catch (e) {
            console.warn("[WechatDirectPlayAnalytics] subscribe failed", e)
        }
        this.refreshStatus()
    }, n.onShow = function(e, t) {
        if (this.api) {
            var n = Number(null == e ? void 0 : e.scene);
            !t && Number.isFinite(n) && n > 0 && 1387 !== n && this.confirmRealPlayer(), this.refreshStatus()
        }
    }, n.refreshStatus = function() {
        try {
            var e, t = null == (e = this.api) || null == e.getDirectAdStatusSync ? void 0 : e.getDirectAdStatusSync();
            !0 !== (null == t ? void 0 : t.isInDirectGameAd) || this.confirmed || (this.inDirectPlay = !0)
        } catch (e) {
            console.warn("[WechatDirectPlayAnalytics] query failed", e)
        }
    }, n.confirmRealPlayer = function() {
        this.confirmed = !0, this.inDirectPlay = !1, this.completeConversion()
    }, n.onLoginReady = function() {
        this.api && (this.loginReady = !0, this.completeConversion())
    }, n.track = function(e, n) {
        var i = !this.inDirectPlay;
        "register" !== e || i || this.dependencies.storage.set(x, !0), this.dependencies.emit(e, __m0.extends({}, n, {
            is_true: i
        })), "register" === e && i && this.dependencies.storage.remove(x), "login" === e && "end" === n.step && (this.loginEnd = __m0.extends({}, n), this.trueLoginEndSent = i), this.completeConversion()
    }, n.completeConversion = function() {
        if (!this.inDirectPlay && this.loginReady && !this.completing) {
            this.completing = !0;
            try {
                this.dependencies.storage.getBoolean(x) && (this.dependencies.emit("register", __m0.extends({}, this.dependencies.registerProperties(), {
                    is_true: !0
                })), this.dependencies.storage.remove(x)), this.loginEnd && !this.trueLoginEndSent && (this.dependencies.emit("login", __m0.extends({}, this.loginEnd, this.dependencies.loginProperties(), {
                    step: "end",
                    is_true: !0
                })), this.trueLoginEndSent = !0)
            } catch (e) {
                console.warn("[WechatDirectPlayAnalytics] conversion reporting failed", e)
            } finally {
                this.completing = !1
            }
        }
    }, n.dispose = function() {
        var e = this.api;
        this.api = null;
        try {
            null == e || null == e.offDirectAdStatusChange || e.offDirectAdStatusChange(this.onStatusChange)
        } catch (e) {
            console.warn("[WechatDirectPlayAnalytics] unsubscribe failed", e)
        }
    }, e
}()), void 0
