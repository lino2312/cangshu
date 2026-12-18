// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './platform';
import * as __m3 from './common';
import * as __m4 from './platform-const';
import * as __m5 from './user-data';
import * as __m6 from './GameApp';
import * as __m7 from './TimeUtils';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_DefaultShareTxt, __exp_default;
export {
    __exp_DefaultShareTxt as DefaultShareTxt, __exp_default as
    default
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "DefaultShareTxt":
            __exp_DefaultShareTxt = v;
            break;
        case "default":
            __exp_default = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A;
void 0;
var P, C, L, E, M, O, N, R, D, B, U, F, G, V, j, H, z, W, q, J, K, Y, Z, X, Q, $, ee, et, en, ex, ei, er, ea = __m1._decorator.ccclass,
    es = __m1._decorator.property,
    eo = __m1._decorator.requireComponent,
    ec = __m1._decorator.disallowMultiple,
    eu = __m1._decorator.menu,
    ef = __export("DefaultShareTxt", "defaultShare");
__export("default", (P = eo(__m1.Button), C = eu("button/VideoShareButton"), L = es(__m1.CCString), E = es({
    type: __m1.Enum(__m4.VideoUnitType)
}), M = es({
    type: __m1.Enum(__m4.PropGetWayType)
}), O = es([__m1.EventHandler]), N = es([__m1.EventHandler]), R = es(__m1.CCString), D = es(__m1.Sprite), B = es(__m1.SpriteFrame), U = es(__m1.SpriteFrame), F = es(__m1.CCString), G = es(__m1.CCString), V = es(__m1.CCBoolean), j = es(__m1.CCBoolean), H = es(__m1.CCBoolean), ea(z = P(z = ec(z = C((q = __m0.applyDecoratedDescriptor((W = function(e) {
    function t() {
        for (var t, n = arguments.length, x = Array(n), a = 0; a < n; a++) x[a] = arguments[a];
        return t = Reflect.construct(e, x, this.constructor) || this, __m0.initializerDefineProperty(t, "videoSource", q, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "videoDuration", J, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "propGetWayType", K, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "onWatchEndEvent", Y, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "onWatchFailEvent", Z, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "curItem", X, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "icon", Q, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "videoSpFrame", $, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "shareSpFrame", ee, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "shareTitle", et, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "shareUrl", en, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "forceShare", ex, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "forceVideo", ei, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "regClick", er, __m0.assertThisInitialized(t)), t.cancelText = "", t.data = null, t.currIndex = 0, t.noAdFailCount = 0, t.beforeWatchCheckHandler = null, t
    }
    __m0.inheritsLoose(t, e);
    var o = t.prototype;
    return o.onLoad = function() {
        this.regClick && this.node.on("click", this.onClick, this), this.forceVideo = !0, this.forceVideo && (this.propGetWayType = __m4.PropGetWayType.Video), this.setShareInfo("我阿嫲，没戴老花镜，找的都比你快", "https://ares.kampfiregames.cn/look_picture_idiom/share/share1.png"), this.updateStatus()
    }, o.onDestroy = function() {
        this.regClick && this.node.off("click", this.onClick, this)
    }, o.updateStatus = function() {
        this.refreshUI()
    }, o.setCurItem = function(e) {
        this.curItem = e
    }, o.setCancelText = function(e) {
        this.cancelText = e
    }, o.refreshUI = function() {
        this.icon && (this.shareSpFrame && this.propGetWayType == __m4.PropGetWayType.Share ? this.icon.spriteFrame = this.shareSpFrame : this.videoSpFrame && this.propGetWayType == __m4.PropGetWayType.Video && (this.icon.spriteFrame = this.videoSpFrame))
    }, o.onClick = function(e) {
        var t = this;
        if ((!e || e.interactable) && null != this.onWatchEndEvent && (null == this.beforeWatchCheckHandler || this.beforeWatchCheckHandler()))
            if (console.log("click--videoSource=", this.videoSource), __m5.userData.noAd || __m2.platform.string() == __m4.PlatformCode.Web) this.onWatchEndEvent && (__m1.EventHandler.emitEvents(this.onWatchEndEvent), this.updateStatus());
            else {
                var x = __m3.tempDisableButton(e, 1);
                console.log("this.propGetWayType", this.propGetWayType), this.propGetWayType == __m4.PropGetWayType.Video ? __m2.platform.doWatchAD({
                    videoSource: this.videoSource,
                    videoDuration: this.videoDuration,
                    item: this.curItem
                }).then(function() {
                    x(), t.noAdFailCount = 0, t.onWatchEndEvent && (__m1.EventHandler.emitEvents(t.onWatchEndEvent, t.propGetWayType), t.updateStatus())
                }).catch(__m0.asyncToGenerator(function(e) {
                    return n._(this, function(n) {
                        return x(), e === __m4.VideoFailCode.NO_AD ? (__m6.GameApp.Layer.toast("暂无视频可看"), t.noAdFailCount += 1, t.noAdFailCount > 2 && (t.propGetWayType = __m4.PropGetWayType.Share, t.refreshUI())) : e === __m4.VideoFailCode.CANCELED && "" != t.cancelText && __m6.GameApp.Layer.toast(t.cancelText), t.onWatchFailEvent && __m1.EventHandler.emitEvents(t.onWatchFailEvent, t.propGetWayType), [2]
                    })
                })) : this.onWatchEndEvent && ("" != this.shareTitle && "" != this.shareUrl ? __m2.platform.share(this.shareTitle, this.shareUrl, "type=game", this.videoSource).then(function(e) {
                    if (e) {
                        t.videoSource != ef && (__m2.platform.string(), __m4.PlatformCode.Wechat), t.currIndex++, t.currIndex >= 2 && (__m2.platform.string(), __m4.PlatformCode.Bytedance);
                        var n = __m7.TimeUtil.getTodayTimestamp(__m6.GameApp.timer.getServerTime());
                        if (__m6.GameApp.storage.getNumber("share_video_num", 0) == n) return t.toastShareFail(), void(t.onWatchFailEvent && __m1.EventHandler.emitEvents(t.onWatchFailEvent, t.propGetWayType));
                        __m6.GameApp.storage.set("share_video_num", n), t.updateStatus(), __m1.EventHandler.emitEvents(t.onWatchEndEvent, t.propGetWayType)
                    } else t.toastShareFail(), console.log("分享失败1"), t.onWatchFailEvent && __m1.EventHandler.emitEvents(t.onWatchFailEvent, t.propGetWayType)
                })["catch"](function() {
                    t.toastShareFail(), console.log("分享失败2"), t.onWatchFailEvent && __m1.EventHandler.emitEvents(t.onWatchFailEvent, t.propGetWayType)
                }) : (this.toastShareFail(), console.log("分享失败3"), this.onWatchFailEvent && __m1.EventHandler.emitEvents(this.onWatchFailEvent, this.propGetWayType))), __m2.platform.clearMemory()
            }
    }, o.toastShareFail = function() {
        console.log("toastShareFail videoSource=", this.videoSource);
        var e = "分享失败";
        if (__m2.platform.string() === __m4.PlatformCode.Bytedance) e = "分享失败";
        else {
            var t = ["分享失败，请分享到多人群", "分享失败，请不要重复分享到同一个群", "分享失败，请分享到20人以上的群"];
            e = t[__m1.math.randomRangeInt(0, t.length)] || "分享失败"
        }
        this.videoSource != ef && __m6.GameApp.Layer.toast(e)
    }, o.setBeforeWatchCheckHandler = function(e) {
        this.beforeWatchCheckHandler = e
    }, o.setShareInfo = function(e, t) {
        this.shareTitle = e, this.shareUrl = t
    }, o.setPropGetWayType = function(e) {
        console.log("setPropGetWayType", e), this.forceVideo || (this.propGetWayType = e)
    }, t
}(__m1.Component)).prototype, "videoSource", [L], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return ""
    }
}), J = __m0.applyDecoratedDescriptor(W.prototype, "videoDuration", [E], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return __m4.VideoUnitType.RANDOM
    }
}), K = __m0.applyDecoratedDescriptor(W.prototype, "propGetWayType", [M], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return __m4.PropGetWayType.Video
    }
}), Y = __m0.applyDecoratedDescriptor(W.prototype, "onWatchEndEvent", [O], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return []
    }
}), Z = __m0.applyDecoratedDescriptor(W.prototype, "onWatchFailEvent", [N], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return []
    }
}), X = __m0.applyDecoratedDescriptor(W.prototype, "curItem", [R], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return ""
    }
}), Q = __m0.applyDecoratedDescriptor(W.prototype, "icon", [D], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), $ = __m0.applyDecoratedDescriptor(W.prototype, "videoSpFrame", [B], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), ee = __m0.applyDecoratedDescriptor(W.prototype, "shareSpFrame", [U], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), et = __m0.applyDecoratedDescriptor(W.prototype, "shareTitle", [F], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return ""
    }
}), en = __m0.applyDecoratedDescriptor(W.prototype, "shareUrl", [G], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return ""
    }
}), ex = __m0.applyDecoratedDescriptor(W.prototype, "forceShare", [V], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), ei = __m0.applyDecoratedDescriptor(W.prototype, "forceVideo", [j], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !1
    }
}), er = __m0.applyDecoratedDescriptor(W.prototype, "regClick", [H], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !0
    }
}), z = W)) || z) || z) || z) || z)), void 0
