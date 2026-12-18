// @ts-nocheck
import * as __m0 from 'cc';
import * as __m1 from './GameApp';
import * as __m2 from './CfigEnv';
import * as __m3 from './platform';
import * as __m4 from './platform-const';
let __exp_SubscribeUtil;
export {
    __exp_SubscribeUtil as SubscribeUtil
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SubscribeUtil":
            __exp_SubscribeUtil = v;
            break;
    }
    return v;
}
var t, n, x, i, r;
void 0, __export("SubscribeUtil", function() {
    function e() {}
    e.getInstance = function() {
        return e.instance || (e.instance = new e), e.instance
    };
    var t = e.prototype;
    return t.requestAllSceneSubscribe = function(e) {
        var t = this;
        this.isSupportSubscribe() && tt.canIUse("checkFeedSubscribeStatus.object.allScene") ? (__m3.platform.trackEvent("subscription", {
            type: "allScene_request",
            message: "全场景订阅请求"
        }), tt.requestFeedSubscribe({
            allScene: !0,
            type: "play",
            success: function(n) {
                console.log("全场景订阅1", n), n.success ? (__m3.platform.trackEvent("subscription", {
                    step: "allScene_complete"
                }), t.requestSubscribeSuccess(function(t) {
                    e(t)
                })) : (__m3.platform.trackEvent("subscription", {
                    step: "allScene_refuse"
                }), console.log("失败：", n), console.log(n.errMsg), e(!1))
            },
            fail: function(t) {
                __m3.platform.trackEvent("subscription", {
                    type: "allScene_fail",
                    message: "全场景订阅失败：" + (t ? JSON.stringify(t) : "")
                }), console.log("全场景订阅失败"), console.log("失败fail：", t), console.log(t.errMsg), e(!1)
            }
        })) : e(!1)
    }, t.isSupportSubscribe = function() {
        return !!(__m3.platform.string() == __m4.PlatformCode.Bytedance && 0 !== __m2.getSubscribeContentIds().length && tt.requestFeedSubscribe && tt.checkFeedSubscribeStatus && tt.reportScene) && (!__m3.platform.isHarmonyOS() || (console.log("鸿蒙设备不支持订阅"), !1))
    }, t.requestSubscribeSuccess = function(e) {
        var t = {
            KQxZv: "error"
        };
        if (this.isSupportSubscribe()) {
            var r = [].concat(__m2.getSubscribeContentIds());
            __m1.GameApp.http.postAsyncByArraybuffer("subscribe/add", {
                cnt: 1,
                contentIds: r
            }).then(function(t) {
                if (t.isSucc) {
                    var n = t.res;
                    n && 0 == n.errcode && n.data ? (console.log("通知服务器订阅-成功", t), e && e(!0)) : (__m3.platform.trackEvent("error", {
                        type: "subscribe_add",
                        message: "通知服务器订阅-失败：" + t
                    }), console.log("通知服务器订阅-失败1", t), e && e(!1))
                } else __m3.platform.trackEvent("error", {
                    type: "subscribe_add",
                    message: "通知服务器订阅-失败：" + t
                }), console.log("通知服务器订阅-失败2", t), e && e(!1)
            })["catch"](function(n) {
                console.log("通知服务器订阅-失败3", n), __m3.platform.trackEvent(t.KQxZv, {
                    type: "subscribe_add",
                    message: "通知服务器订阅-失败：" + n
                }), e && e(!1)
            })
        } else e && e(!1)
    }, e
}()).instance = void 0, void 0
