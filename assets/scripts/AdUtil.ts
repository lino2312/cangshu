// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './EventConfig';
import * as __m4 from './platform';
import * as __m5 from './platform-const';
import * as __m6 from './user-data';
import * as __m7 from './CfigEnv';
import * as __m8 from './GameModel';
import * as __m9 from './TouchBlockManager';
import * as __m10 from './PackageSdk';
import * as __m11 from './ReportHelper';
import * as __m12 from './Analytics';
import * as __m13 from './events';
import * as __m14 from './RewardVideoUtil';
import * as __m15 from './GameUIConfig';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_watchRewardVideo;
export {
    __exp_watchRewardVideo as watchRewardVideo
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "watchRewardVideo":
            __exp_watchRewardVideo = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k;
__export("watchRewardVideo", function(e, t, n, x) {
    return I.apply(this, arguments)
}), void 0;
var T = !1;

function I() {
    return (I = __m0.asyncToGenerator(function(e, t, x, I) {
        var A, P, C, L, E, M, O, N, R, D;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (A = __m14.traceRewardVideo({
                            videoSource: e,
                            item: t
                        }, function(e, t) {
                            return __m12.analytics.track(e, t)
                        }), null != I && I.isActive && !I.isActive()) return [2, (A.blocked("request_guard", "closed_view"), !1)];
                    if (T) return [2, (A.blocked("request_guard", "request_pending"), !1)];
                    if (!(P = __m7.default.config.isTest && __m6.userData.simulateAdFailure) && (__m6.userData.noAd || __m4.platform.string() === __m5.PlatformCode.Web || __m7.default.config.isTest && __m7.default.config.operator == __m7.EOperator.Kampfire)) return [2, (A.context({
                        reason: __m6.userData.noAd ? "no_ad_entitlement" : __m4.platform.string() === __m5.PlatformCode.Web ? "web" : "test_mode"
                    }), A.result("skipped"), !0)];
                    T = !0, C = function() {}, L = __m7.isTyPackage(), E = !1, M = !1, O = !1, N = function() {
                        O && (O = !1, __m14.runAdSideEffect("video end", function() {
                            return __m13.adEvent.emit(__m5.AdEvent.VIDEO_END)
                        }))
                    }, n.label = 1;
                case 1:
                    if (n.trys.push([1, 10, 15, 16]), A.stage("acquire_block"), !1 !== (null == I ? void 0 : I.blockInput) && (C = __m9.touchBlockManager.acquireBlock(L && !P ? "正在准备激励视频" : void 0)), !P) return [3, 6];
                    E = !0, O = !0, A.context({
                        sdk: "mock",
                        simulated: !0
                    }), A.stage("simulated_load"), __m14.runAdSideEffect("simulated video start", function() {
                        return __m13.adEvent.emit(__m5.AdEvent.VIDEO)
                    }), !1 !== (null == I ? void 0 : I.blockInput) && __m14.runAdSideEffect("simulated loading", function() {
                        return __m4.platform.showLoading()
                    }), n.label = 2;
                case 2:
                    return n.trys.push([2, , 4, 5]), [4, new Promise(function(e) {
                        return setTimeout(e, 800)
                    })];
                case 3:
                    return n.sent(), [3, 5];
                case 4:
                    return !1 !== (null == I ? void 0 : I.blockInput) && __m14.runAdSideEffect("simulated loading end", function() {
                        return __m4.platform.hideLoading()
                    }), [7];
                case 5:
                    throw A.fail("simulated_load", __m5.VideoFailCode.NO_AD, "gm_simulated_failure"), __m5.VideoFailCode.NO_AD;
                case 6:
                    if (!L) return [3, 8];
                    return A.context({
                        sdk: "ty",
                        level: __m6.userData.getLevel()
                    }), O = !0, __m14.runAdSideEffect("video start", function() {
                        return __m13.adEvent.emit(__m5.AdEvent.VIDEO)
                    }), A.stage("ty_show_video"), E = !0, A.display(), [4, __m10.tySdk.showVideoAd({
                        name: e
                    })];
                case 7:
                    return [2, null != (R = n.sent()) && R.isEnded ? (A.result("completed", R), console.log("播放完成，发放奖励"), !0) : (A.result("canceled", R), console.log("提前关闭了，不发奖励"), !1)];
                case 8:
                    return A.stage("platform_call"), E = !0, [4, __m4.platform.doWatchAD({
                        showLoading: !1 !== (null == I ? void 0 : I.blockInput),
                        adTrace: A,
                        videoSource: e,
                        videoDuration: __m5.VideoUnitType.RANDOM,
                        item: t,
                        onShown: function() {
                            M = !0, C()
                        }
                    })];
                case 9:
                    return [2, (n.sent(), A.result("completed"), __m7.default.config.operator != __m7.EOperator.Zy && __m7.default.config.operator != __m7.EOperator.Zy_1 || __m14.runAdSideEffect("reward report", function() {
                        return __m11.reporter.reportAdRwd(__m8.gameModel.getCurLevel(), e)
                    }), !0)];
                case 10:
                    if ((D = n.sent()) === __m5.VideoFailCode.REQUEST_PENDING) return [2, (A.blocked("request_guard", "request_pending"), !1)];
                    if (D === __m5.VideoFailCode.CANCELED ? A.result("canceled") : A.failCurrent(D), null != I && I.isActive && !I.isActive()) return [2, !1];
                    if (D !== __m5.VideoFailCode.CANCELED) return [3, 11];
                    return __m2.GameApp.Layer.toast(x), [3, 14];
                case 11:
                    if (!(E && !M && D !== __m5.VideoFailCode.IS_AUDIT && D !== __m5.VideoFailCode.LOW_SDK_VERSION && (__m4.platform.string() === __m5.PlatformCode.Bytedance || __m4.platform.string() === __m5.PlatformCode.Wechat) && __m4.platform.shareForReward)) return [3, 13];
                    return C(), N(), [4, __m2.GameApp.Layer.has(__m15.ViewName.ReminderCommonPopup) ? (__m2.GameApp.Layer.toast("暂无视频可看"), Promise.resolve(!1)) : new Promise(function(n) {
                        var x = !1,
                            o = !1,
                            c = "reward-share-fallback",
                            u = function() {
                                return __m2.GameApp.event.off(__m3.EventMessage.SCENE_LOAD_ERROR, c)
                            },
                            f = function(e) {
                                o || (o = !0, u(), n(e))
                            },
                            l = function() {
                                __m2.GameApp.Layer.toast("分享失败，请重试"), f(!1)
                            };
                        try {
                            __m2.GameApp.event.on(__m3.EventMessage.SCENE_LOAD_ERROR, c, function(e) {
                                (null == e ? void 0 : e.uuid) === __m15.ViewName.ReminderCommonPopup && (__m2.GameApp.Layer.toast("暂无视频可看"), f(!1))
                            }), __m2.GameApp.Layer.open(__m15.ViewName.ReminderCommonPopup, {
                                reminderContent: "暂无广告可以播放\n请分享后获得游戏奖励",
                                fSure: function() {
                                    if (!x && !o) {
                                        x = !0, u();
                                        try {
                                            Promise.resolve(__m4.platform.shareForReward(e, t)).then(function(e) {
                                                "shared" === e || "returned" === e ? f(!0) : "canceled" === e ? (__m2.GameApp.Layer.toast("分享取消"), f(!1)) : l()
                                            }, l)
                                        } catch (e) {
                                            l()
                                        }
                                    }
                                },
                                fExit: function() {
                                    x || o || (x = !0, f(!1))
                                }
                            }, {
                                onRemoved: function() {
                                    x || f(!1)
                                }
                            })
                        } catch (e) {
                            console.error("[RewardShare] confirmation failed", e), f(!1)
                        }
                    })];
                case 12:
                    return [2, n.sent()];
                case 13:
                    D === __m5.VideoFailCode.NO_AD && __m2.GameApp.Layer.toast("暂无视频可看"), n.label = 14;
                case 14:
                    return [2, !1];
                case 15:
                    return T = !1, C(), N(), [7];
                case 16:
                    return [2]
            }
        })
    })).apply(this, arguments)
}
void 0
