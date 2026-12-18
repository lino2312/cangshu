// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './EncryptUtil';
import * as __m4 from './TimeUtils';
import * as __m5 from './CfigEnv';
import * as __m6 from './VibrateManager';
import * as __m7 from './ThinkingData';
import * as __m8 from './MemoryWarningReporter';
import * as __m9 from './WechatDirectPlayAnalytics';
import * as __m10 from './TTJumpWXMgr';
import * as __m11 from './TTJumpWXConfig';
import * as __m12 from './common';
import * as __m13 from './events';
import * as __m14 from './platform';
import * as __m15 from './PackageSdk';
import * as __m16 from './user-data';
import * as __m17 from './RewardVideoUtil';
import * as __m18 from './platform-const';
import {
    _type_of as t
} from './_swc_runtime';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_WeChatPlatform;
export {
    __exp_WeChatPlatform as WeChatPlatform
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "WeChatPlatform":
            __exp_WeChatPlatform = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G, V, j, H, z, W;
var q = {
    ixpuy: "CpsCBgAAoXkpQY9YKrIh-0gK",
    NwFZT: function(e, t) {
        return e !== t
    }
};
void 0;
var J = "谁能这么乱，你也来试试！",
    K = new Map([
        ["wx_zjkx", {
            imageUrl: "https://mmocgame.qpic.cn/wechatgame/Y3w6SN2Eicc0L3sf6EFnqSMe8iaoHuJBDEF0pGI0tqayyZ84mVmEZaGhLRlxic9lgibf/0",
            imageUrlId: "Tl0WmAO0TluGdc1l4kTHxA=="
        }],
        ["wx_fkszw", {
            imageUrl: "https://mmocgame.qpic.cn/wechatgame/uoXTJibkvdibz9u9KJ3Qe5TvZvahRnaAZU4ZzMg5zHuRHAFcNmptzBRYIeNqFcPqRu/0",
            imageUrlId: "J9taea5JQFKsMEwhXEuNXw=="
        }],
        ["wx_yzcyg", {
            imageUrl: "https://mmocgame.qpic.cn/wechatgame/uoXTJibkvdibz9u9KJ3Qe5TvZvahRnaAZU4ZzMg5zHuRHAFcNmptzBRYIeNqFcPqRu/0",
            imageUrlId: "hsmaGEmCSaufIeeZKItbzA=="
        }]
    ]);
__export("WeChatPlatform", function() {
    var e, o, Y, Z, X, Q = {
        geZUF: "default",
        Coqrx: "restore recommendations",
        gKuty: function(e, t) {
            return e == t
        }
    };

    function $() {
        this.directPlayAnalytics = null, this.directPlayEntry = !1, this.ttJumpWX = null, this.systemInfoCache = void 0, this.videoCheckedMap = {}, this.videoCheckedLastT = {}, this.videoMap = {}, this.videoLoadingMap = {}, this.videoLoadErrorMap = {}, this.videoLoadStageMap = {}, this.rewardVideoPending = !1, this.isSharing = !1, this.isLoading = !1, this.isLoggedIn = !1, this.menuBounding = void 0, this.onHideTime = 0, this._share_time = 0, this._share_callback = null, this._share_fail_count = 0, this.cancelPendingShare = null, this.customAd = null, this.customAdMinHeight = null, this.uniqueInterstitiaAdUnitId = "adunit-82570e39b6816bba", this.interstitiaAd = null, this.interstitiaAd_close_fun_temp = null, this.intersitiaAd_type = "", this.gameId = "d3g3ZjU4YWU0NzljNzdkZmZi", this.isLoadGame = "U2FsdGVkX1/iGSEO+1svpBEaINA3Z2u2y7YVqFDHa2k=", this.wechatGame = "-jayce", this.isShowInterstitialAd = !1, this.interstitialDisplayConfirmed = !1, this.benchmarkLevel = 50, this.pageManager = null, this.initPage = !1, this.isDestroyingPage = !1, this.pendingShowPage = !1, this.showPage = !1, this.showPage_type = 0, this.is_show_cps_recommend = 0, this.cps_id_list = ["CpsCBgAAoXkpQY9YKrIh-0gO", "CpsCBgAAoXkpQY9YKrIh-0gM", "CpsCBgAAoXkpQY9YKrIh-0gL", q.ixpuy, "CpsCBgAAoXkpQY9YKrIh-0gJ"], this.current_cps_id = "", this.is_show_cps_home_this_login = !1, this.wxBtn = null, this.shareList = [], this.wxDnSdk = null, this.zsSdkInited = !1, this.zsSdkInitPromise = null, this.zsLoadStartTime = Date.now(), this.zsPendingEvents = [], this.isShowUserInfoBtn = !1
    }
    var ee = $.prototype;
    return ee.string = function() {
        return __m18.PlatformCode.Wechat
    }, ee.isWxDirectPlay = function() {
        if (this.directPlayEntry) return !0;
        if (this.directPlayEntry = 1387 === Number(__m16.userData.getLaunchParam("scene", 0)), !this.directPlayEntry) try {
            var e;
            this.directPlayEntry = !0 === (null == wx.getDirectAdStatusSync || null == (e = wx.getDirectAdStatusSync()) ? void 0 : e.isInDirectGameAd)
        } catch (e) {
            console.warn("[WeChatPlatform] query direct-play entry failed", e)
        }
        return this.directPlayEntry
    }, ee.canUse = function(e) {
        return __m12.compareVersion(this.getSystemData().SDKVersion, e) >= 0
    }, ee.initSDK = function() {
        var e, n = this;
        console.log("wechat initSDK"), this.initCommonSetting(), this.isWxDirectPlay(), this.ttJumpWX || __m5.default.config.operator !== __m5.EOperator.Zy && __m5.default.config.operator !== __m5.EOperator.Zy_1 || __m17.runAdSideEffect("抖跳微初始化", function() {
            var e = new __m10.TTJumpWXMgr;
            e.init(wx, function() {
                return "undefined" != ("u" < typeof GameGlobal ? "undefined" : t._(GameGlobal)) ? GameGlobal.miniGameCommon : void 0
            }, __m2.GameApp.storage), n.ttJumpWX = e
        }), null == (e = this.directPlayAnalytics) || e.dispose(), this.directPlayAnalytics = new __m9.WechatDirectPlayAnalytics({
            storage: __m2.GameApp.storage,
            emit: function(e, t) {
                return n.sendAnalyticsEvent(e, t)
            },
            registerProperties: function() {
                return {
                    register_ver: __m2.GameApp.config.game.config.version,
                    channel: String(__m16.userData.getLaunchParam("channel", "")),
                    register_scene: String(__m16.userData.getLaunchParam("scene", 0)),
                    register_platform: n.string(),
                    register_time: __m4.TimeUtil.formatTimestamp(Date.now())
                }
            },
            loginProperties: function() {
                return {
                    scene: String(__m16.userData.getLaunchParam("scene", 0)),
                    level_num: __m16.userData.getLevel(),
                    status: __m16.userData.isRegisterToday() ? "new" : "old"
                }
            }
        }), this.directPlayAnalytics.start(wx, __m16.userData.launchOption), this.initWechatListener(), __m16.userData.is_nw = !0
    }, ee.dispose = function() {
        var e, t;
        null == (e = this.cancelPendingShare) || e.call(this), null == (t = this.directPlayAnalytics) || t.dispose()
    }, ee.initWechatListener = function() {
        var e = this;
        wx.onShow(function(t) {
            var n, x = Date.now();
            console.log(__m18.LogTag, "on show打开页面", x), __m16.userData.syncLaunchOption(t), null == (n = e.directPlayAnalytics) || n.onShow(t, e.isSharing), __m13.platformEvent.emit({
                onShow: !0,
                isSharing: e.isSharing
            }), e.isSharing, null == e._share_callback || e._share_callback(), __m2.GameApp.storage.getBoolean("is_cps_click") && (e.trackEvent("CPSReturn", {
                type: 1 == e.showPage_type ? "single" : "multiple"
            }), __m2.GameApp.storage.remove("is_cps_click"))
        }), wx.onHide(function() {
            e.onHideTime = Date.now(), console.log(__m18.LogTag, "on hide", e.onHideTime), __m13.platformEvent.emit({
                onHide: !0
            })
        }), wx.onError(function(e) {
            __m2.GameApp.config.game.config.isTest && __m2.GameApp.Layer.toast("异常报错,请联系技术！" + e.message + " " + e.stack)
        }), wx.onShareAppMessage(function() {
            return {
                title: J,
                imageUrlId: "TlljymcoS4K59B9L75pcqQ==",
                imageUrl: "https://ares.kampfiregames.cn/5/zjkx/share/share.png",
                query: "type=default"
            }
        }), wx.showShareMenu({
            withShareTicket: !0,
            menus: ["shareAppMessage", "shareTimeline"]
        }), __m8.memoryWarningReporter.install(wx, "wx");
        var t = wx.getUpdateManager();
        t.onCheckForUpdate(function(e) {
            console.log(__m18.LogTag, "update checked, hasUpdate=" + e.hasUpdate)
        }), t.onUpdateFailed(function() {
            console.log(__m18.LogTag, "update failed")
        }), t.onUpdateReady(function() {
            wx.showModal({
                title: "更新提示",
                content: "新版本已经准备好，是否重启游戏？",
                success: function(e) {
                    e.confirm && t.applyUpdate()
                }
            })
        }), wx.onAddToFavorites && wx.onAddToFavorites(function() {
            e.GameMiniTrack("ADD_TO_WISHLIST", {
                type: Q.geZUF
            })
        }), null == wx.onShareTimeline || wx.onShareTimeline(function() {
            return {}
        })
    }, ee.initCommonSetting = function() {
        var e = this;
        if (wx.getLaunchOptionsSync && __m16.userData.syncLaunchOption(wx.getLaunchOptionsSync()), wx.getAccountInfoSync) {
            var t = wx.getAccountInfoSync();
            this.gameId = t ? t.miniProgram.appId : __m3.EncryptUtil.base64Decode(this.gameId)
        } else this.gameId = __m3.EncryptUtil.base64Decode(this.gameId);
        wx.getDeviceBenchmarkInfo && wx.getDeviceBenchmarkInfo({
            success: function(t) {
                console.log("获取到设备基准信息", t), e.benchmarkLevel = t.benchmarkLevel, t.modelLevel && 3 == t.modelLevel && (e.benchmarkLevel = 20)
            }
        }), wx.setKeepScreenOn && wx.setKeepScreenOn({
            keepScreenOn: !0
        })
    }, ee.initTDAnalytics = function() {
        __m7.thinkingData.login(__m16.userData.getUUID())
    }, ee.initPlatformSDK = function() {
        var e = this;
        return __m5.default.config.operator == __m5.EOperator.Zs ? this.initZsSdk() : new Promise(function(t, n) {
            if (e.wxDnSdk) t();
            else {
                try {
                    var x = __m15.getTencentSdk();
                    if (!x) throw Error("当前构建未内置腾讯广告 SDK");
                    x.setDebug(__m2.GameApp.config.game.config.isTest), __m5.default.config.operator == __m5.EOperator.Kampfire ? e.wxDnSdk = new x({
                        user_action_set_id: 0x48fb947b,
                        secret_key: "c75cd44cebc0ed896da654741a93e6c9",
                        appid: e.gameId
                    }) : __m5.default.config.operator == __m5.EOperator.Zy ? e.wxDnSdk = new x({
                        user_action_set_id: 0x48fb7c91,
                        secret_key: "050f6c43491ae6ef7a937d2471f746c3",
                        appid: e.gameId
                    }) : __m5.default.config.operator == __m5.EOperator.Zy_1 ? e.wxDnSdk = new x({
                        user_action_set_id: 0x48fc101e,
                        secret_key: "c5a9400639b2809b578283351d351545",
                        appid: e.gameId
                    }) : __m5.default.config.operator == __m5.EOperator.Kxbxt && (e.wxDnSdk = new x({
                        user_action_set_id: 0x48ff50b4,
                        secret_key: "739e73081bbb2b03ffa58617ac020527",
                        appid: e.gameId
                    }));
                    var i = e.wxDnSdk.getInitResult();
                    i.inited ? console.log("微信小程序打点上报初始化成功：", e.gameId) : console.error("微信小程序打点上报初始化失败：", i.initErrMsg), e.GameMiniTrack("onAppStart")
                } catch (e) {
                    console.error("微信小程序打点上报初始化失败：", e)
                }
                t()
            }
        })
    }, ee.initZsSdk = function() {
        var e = this;
        if (this.zsSdkInited) return Promise.resolve();
        if (this.zsSdkInitPromise) return this.zsSdkInitPromise;
        var t = new Promise(function(t) {
            var n = !1,
                x = function(e, x) {
                    n || (n = !0, clearTimeout(i), e || console.error("指色 SDK 初始化失败：", x), t())
                },
                i = setTimeout(function() {
                    x(!1, "初始化超时")
                }, 8e3);
            try {
                var r = window.seeg;
                if (!r || "function" != typeof r.initSdk) return void x(!1, "seeg.initSdk 未加载");
                r.initSdk({
                    success: function() {
                        e.zsSdkInited || (e.zsSdkInited = !0, console.log("指色 SDK 初始化成功"), e.GameMiniTrack("onAppStart"), e.flushZsPendingEvents()), x(!0)
                    }
                })
            } catch (e) {
                x(!1, e)
            }
        });
        return this.zsSdkInitPromise = t, t.finally(function() {
            e.zsSdkInitPromise == t && (e.zsSdkInitPromise = null)
        }), t
    }, ee.setGameWxDnSdk = (e = __m0.asyncToGenerator(function() {
        var e;
        return n._(this, function(t) {
            return __m5.default.config.operator != __m5.EOperator.Zs ? this.wxDnSdk ? (this.wxDnSdk.setOpenId(__m16.userData.basic.openId), __m16.userData.isNewUser) ? this.GameMiniTrack("onRegister") : __m16.userData.basic.isReactive && (e = __m16.userData.basic.envConf.reactiveDay, this.GameMiniTrack("RE_ACTIVE", {
                backFlowDay: e
            })) : __m16.userData.basic.prop && __m16.userData.basic.prop.adEnterT && __m16.userData.basic.prop.adEnterT > 0 && __m2.GameApp.storage.set("is_support_auto_track", !0) : !__m16.userData.isNewUser && __m16.userData.basic.isReactive && this.GameMiniTrack("RE_ACTIVE", {
                backFlowDay: __m16.userData.basic.envConf.reactiveDay
            }), [2]
        })
    }), function() {
        return e.apply(this, arguments)
    }), ee.wechatLogin = function() {
        return new Promise(function(e, t) {
            wx.login({
                success: function(n) {
                    n && n.code ? (console.log("微信登陆成功：", n.code), e(n.code)) : (console.warn("微信登陆失败：empty code"), t({
                        errMsg: "empty code",
                        errno: -1
                    }))
                },
                fail: function(e) {
                    var n = "";
                    null != e && null != e.errMsg && (n = e.errMsg), console.warn("微信登陆失败：", n), t(e)
                }
            })
        })
    }, ee.login = function() {
        var e = this;
        return new Promise(__m0.asyncToGenerator(function(t, r) {
            return n._(this, function(a) {
                switch (a.label) {
                    case 0:
                        return [4, __m12.to(e.initPlatformSDK())];
                    case 1:
                        return a.sent(), e.wechatLogin().then(function(a) {
                            __m16.userData.login(a).then(__m0.asyncToGenerator(function(x) {
                                var r, a;
                                return n._(this, function(n) {
                                    switch (n.label) {
                                        case 0:
                                            __m17.runAdSideEffect("抖跳微登录归因", function() {
                                                if (e.ttJumpWX) {
                                                    if (!__m11.ttJumpWXPackageConfig || __m11.ttJumpWXPackageConfig.appid !== e.gameId) throw Error("[TTJumpWX] 未注入归因配置或配置 appid 与当前微信包不匹配");
                                                    var t = !0 === __m16.userData.basic.isNew;
                                                    return e.ttJumpWX.onLogin({
                                                        isNew: t,
                                                        openid: __m16.userData.basic.openId
                                                    }, __m0.extends({}, __m11.ttJumpWXPackageConfig, {
                                                        useType: t ? "新用户" : "老用户"
                                                    }))
                                                }
                                            }), n.label = 1;
                                        case 1:
                                            return n.trys.push([1, 3, , 4]), [4, e.setGameWxDnSdk()];
                                        case 2:
                                            return n.sent(), [3, 4];
                                        case 3:
                                            return a = n.sent(), console.error("微信 SDK 设置用户信息失败：", a), [3, 4];
                                        case 4:
                                            return null == (r = e.directPlayAnalytics) || r.onLoginReady(), t(null), [2]
                                    }
                                })
                            }))["catch"](function(e) {
                                r()
                            })
                        }).catch(function(e) {
                            __m14.platform.trackEvent("error", {
                                type: "login",
                                message: "wechatLogin error " + JSON.stringify(e)
                            }), r()
                        }), [2]
                }
            })
        }))
    }, ee.getStorage = function(e) {
        try {
            return JSON.parse(wx.getStorageSync(e))
        } catch (e) {
            return null
        }
    }, ee.setStorage = function(e, t) {
        try {
            wx.setStorageSync(e, JSON.stringify(t))
        } catch (e) {}
    }, ee.clearStorage = function() {
        try {
            wx.clearStorageSync()
        } catch (e) {}
    }, ee.removeStorage = function(e) {
        try {
            wx.removeStorageSync(e)
        } catch (e) {}
    }, ee.preloadVideo = function(e) {
        var t = this;
        return !(!this.canUse("2.0.4") || !e) && (!(!this.videoCheckedMap[e] || !this.videoMap[e]) || (__m17.runAdSideEffect("preload", function() {
            return t.ensureRewardVideoReady(e)
        }), !1))
    }, ee.ensureRewardVideoReady = function(e, t) {
        var n = this;
        if (!this.canUse("2.0.4") || !e) return null == t || t.fail("load_guard", void 0, e ? "sdk_version_unsupported" : "missing_ad_unit"), Promise.resolve(!1);
        if (this.videoCheckedMap[e] && null != this.videoMap[e]) return Promise.resolve(!0);
        if (this.videoLoadingMap[e]) return this.videoLoadingMap[e];
        var x = this.videoCheckedLastT[e],
            i = Date.now();
        if (!1 === this.videoCheckedMap[e] && null != x && i - x < __m18.VideoCoolTime) return null == t || t.context({
            previous_error_stage: this.videoLoadStageMap[e]
        }), null == t || t.fail("load_cooldown", this.videoLoadErrorMap[e], "load_cooldown"), Promise.resolve(!1);
        var r = this.videoMap[e];
        if (null == r) {
            try {
                null == t || t.stage("create"), r = wx.createRewardedVideoAd({
                    adUnitId: e,
                    multiton: !0
                })
            } catch (n) {
                if (null == t || t.fail("create", n), __m5.default.config.operator != __m5.EOperator.Zs) throw n;
                return this.videoCheckedMap[e] = !1, this.videoCheckedLastT[e] = Date.now(), this.videoLoadErrorMap[e] = n, this.videoLoadStageMap[e] = "create", Promise.resolve(!1)
            }
            if (r || null == t || t.fail("create", r, "create_returned_empty"), !r && __m5.default.config.operator == __m5.EOperator.Zs) return this.videoCheckedMap[e] = !1, this.videoCheckedLastT[e] = Date.now(), this.videoLoadErrorMap[e] = "createRewardedVideoAd returned empty", this.videoLoadStageMap[e] = "create", Promise.resolve(!1);
            this.videoMap[e] = r
        }
        var a = Promise.resolve().then(function() {
            return new Promise(function(t) {
                var x = !1,
                    i = function(i) {
                        x || (x = !0, __m17.runAdSideEffect("offLoad", function() {
                            return null == r.offLoad ? void 0 : r.offLoad(a)
                        }), __m17.runAdSideEffect("offError", function() {
                            return null == r.offError ? void 0 : r.offError(o)
                        }), delete n.videoLoadingMap[e], t(i))
                    },
                    a = function() {
                        x || (console.log("<<<< preload video success"), n.videoCheckedMap[e] = !0, n.videoCheckedLastT[e] = Date.now(), delete n.videoLoadErrorMap[e], delete n.videoLoadStageMap[e], i(!0))
                    },
                    o = function(t, a) {
                        void 0 === a && (a = "load_on_error"), x || (console.log("<<<< preload video err: ", t), n.videoMap[e] === r && (n.videoMap[e] = null), n.videoCheckedMap[e] = !1, n.videoCheckedLastT[e] = Date.now(), n.videoLoadErrorMap[e] = t, n.videoLoadStageMap[e] = a, i(!1), __m17.runAdSideEffect("destroy unloaded ad", function() {
                            return null == r.destroy ? void 0 : r.destroy()
                        }))
                    },
                    c = "subscribe_load";
                try {
                    r.onLoad(a), c = "subscribe_load_error", r.onError(o), c = "load", Promise.resolve(r.load())["catch"](function(e) {
                        return o(e, "load_reject")
                    })
                } catch (e) {
                    o(e, c)
                }
            })
        });
        return this.videoLoadingMap[e] = a, a
    }, ee.doWatchAD = (o = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a, o, c, u, f, l, d, h;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (t = {
                            TOWyT: function(e, t) {
                                return e !== t
                            }
                        }, i = this, r = __m18.VideoUnit[null != (x = e.videoDuration) ? x : 6], a = __m17.traceRewardVideo(e, function(e, t) {
                            return i.trackEvent(e, t)
                        }, {
                            sdk: "wechat",
                            unit: r,
                            level: __m16.userData.getLevel()
                        }), this.rewardVideoPending) throw a.blocked("request_guard", "request_pending"), __m18.VideoFailCode.REQUEST_PENDING;
                    this.rewardVideoPending = !0, o = this.showPage, c = this.showPage_type, __m17.runAdSideEffect("抖跳微广告点击", function() {
                        var e;
                        return null == (e = i.ttJumpWX) ? void 0 : e.onAdClick()
                    }), __m17.runAdSideEffect("video start", function() {
                        return __m13.adEvent.emit(__m18.AdEvent.VIDEO)
                    }), __m17.runAdSideEffect("ad click report", function() {
                        var t = {
                            ad_placement_name: i.getTypeSource(e.videoSource)
                        };
                        __m5.default.config.operator == __m5.EOperator.Zs && (t.ad_unit_id = r, t.position_tag = e.videoSource), i.GameMiniTrack("AD_CLICK", t)
                    }), n.label = 1;
                case 1:
                    return n.trys.push([1, 4, 5, 6]), a.stage("load"), [4, this.ensureRewardVideoReady(r, a)];
                case 2:
                    if (u = n.sent(), f = this.videoMap[r], !u || !f) throw d = this.videoLoadErrorMap[r], a.fail(null != (l = this.videoLoadStageMap[r]) ? l : "load", d, "video_not_ready"), __m17.runAdSideEffect("ad load failure report", function() {
                        var t, n, x, a, o;
                        return i.trackZsOnly("AD_LOAD_FAIL", {
                            ad_unit_id: r,
                            position_tag: e.videoSource,
                            error_code: null != (t = null != (n = null != (x = null == d ? void 0 : d.errCode) ? x : null == d ? void 0 : d.errno) ? n : null == d ? void 0 : d.code) ? t : -1,
                            error_message: null != (a = null != (o = null == d ? void 0 : d.errMsg) ? o : null == d ? void 0 : d.message) ? a : String(d || "rewarded video is not ready")
                        })
                    }), __m18.VideoFailCode.NO_AD;
                    return o && __m17.runAdSideEffect("hide recommendations", function() {
                        return i.closeGameRecommendAd()
                    }), [4, __m17.playRewardVideo(f, {
                        trace: a,
                        showLoading: function() {
                            t.TOWyT(!1, e.showLoading) && i.showLoading()
                        },
                        hideLoading: function() {
                            !1 !== e.showLoading && i.hideLoading()
                        },
                        onShow: function() {
                            __m17.runAdSideEffect("release ad display block", e.onShown)
                        },
                        onComplete: function() {
                            __m17.runAdSideEffect("抖跳微广告看完", function() {
                                var e;
                                return null == (e = i.ttJumpWX) ? void 0 : e.onAdComplete()
                            }), __m17.runAdSideEffect("ad finish report", function() {
                                var t = {
                                    ad_placement_name: i.getTypeSource(e.videoSource)
                                };
                                __m5.default.config.operator == __m5.EOperator.Zs && (t.ad_unit_id = r, t.position_tag = e.videoSource), i.GameMiniTrack("AD_VIDEO_FINISH", t)
                            }), __m17.runAdSideEffect("video reward", function() {
                                return __m13.adEvent.emit(__m18.AdEvent.VIDEO_SUC)
                            })
                        },
                        onError: function(t) {
                            console.warn("[RewardVideo] WeChat error", t), i.videoMap[r] === f && (i.videoMap[r] = null, i.videoCheckedMap[r] = !1, i.videoCheckedLastT[r] = Date.now()), __m17.runAdSideEffect("destroy ad", function() {
                                return f.destroy()
                            }), __m17.runAdSideEffect("ad show failure report", function() {
                                var n, x, a, o;
                                return i.trackZsOnly("AD_SHOW_FAIL", {
                                    ad_unit_id: r,
                                    position_tag: e.videoSource,
                                    error_code: null != (n = null != (x = null == t ? void 0 : t.errCode) ? x : null == t ? void 0 : t.errno) ? n : null == t ? void 0 : t.code,
                                    error_message: null != (a = null != (o = null == t ? void 0 : t.errMsg) ? o : null == t ? void 0 : t.message) ? a : String(t)
                                })
                            })
                        }
                    })];
                case 3:
                    return n.sent(), [3, 6];
                case 4:
                    throw (h = n.sent()) === __m18.VideoFailCode.CANCELED ? a.result("canceled") : a.failCurrent(h), h === __m18.VideoFailCode.CANCELED && __m17.runAdSideEffect("ad cancel report", function() {
                        return i.trackZsOnly("AD_VIDEO_CANCEL", {
                            ad_unit_id: r,
                            position_tag: e.videoSource
                        })
                    }), h;
                case 5:
                    return this.rewardVideoPending = !1, __m17.runAdSideEffect("video end", function() {
                        return __m13.adEvent.emit(__m18.AdEvent.VIDEO_END)
                    }), o && __m17.runAdSideEffect(Q.Coqrx, function() {
                        return i.showGameRecommendAd(c)
                    }), [7];
                case 6:
                    return [2]
            }
        })
    }), function(e) {
        return o.apply(this, arguments)
    }), ee.especiallyDispose = function(e) {
        return __m3.EncryptUtil.decryptData(this.gameId + this.wechatGame, e)
    }, ee.itsYou = function() {
        return "1" == this.especiallyDispose(this.isLoadGame)
    }, ee.doShare = function(e) {
        return null
    }, ee.getSystemData = function() {
        if (null == this.systemInfoCache) try {
            var e = wx.getAppBaseInfo(),
                t = wx.getDeviceInfo(),
                n = wx.getWindowInfo();
            if (e && t && n) {
                console.log("使用新版微信加载设备信息");
                var x = {
                    system: "iOS 16.3",
                    platform: "iOS",
                    brand: "Apple",
                    model: "iPhone 14 Pro",
                    version: "6.6.3",
                    appName: "Wechat",
                    SDKVersion: "1.0.0",
                    screenWidth: 1170,
                    screenHeight: 2532,
                    windowWidth: 1170,
                    windowHeight: 2400,
                    pixelRatio: 3,
                    statusBarHeight: 47,
                    safeArea: {
                        left: 0,
                        right: 1170,
                        top: 47,
                        bottom: 2400,
                        width: 1170,
                        height: 2353
                    }
                };
                for (var i in x) {
                    var r = e[i];
                    r || (r = t[i]), r || (r = n[i]), r && (x[i] = r)
                }
                this.systemInfoCache = x, console.log("设备信息：", this.systemInfoCache)
            } else this.systemInfoCache = wx.getSystemInfoSync(), this.systemInfoCache.appName = "Wechat"
        } catch (e) {
            return __m18.DefaultSystemInfo
        }
        return this.systemInfoCache
    }, ee.vibrate = function(e) {
        __m6.VibrateManager.getInstance().switcg_vibrate && (e == __m18.VibrateType.SHORT ? (console.log("[WechatPlatform] vibrateShort 调用"), wx.vibrateShort({
            type: "light",
            success: function(e) {
                console.log("[WechatPlatform] vibrateShort light 成功", e)
            },
            fail: function(e) {
                console.warn("[WechatPlatform] vibrateShort light 失败，尝试默认短震", e), wx.vibrateShort({
                    success: function(e) {
                        console.log("[WechatPlatform] vibrateShort 默认短震成功", e)
                    },
                    fail: function(e) {
                        console.warn("[WechatPlatform] vibrateShort 默认短震失败", e)
                    }
                })
            }
        })) : e == __m18.VibrateType.LONG && wx.vibrateLong({
            success: function(e) {},
            fail: function(e) {}
        }))
    }, ee.refreshGame = function() {
        wx.exitMiniProgram()
    }, ee.showLoading = function() {
        this.canUse("1.1.0") && (this.isLoading = !0, wx.showLoading({
            title: "加载中",
            mask: !0
        }))
    }, ee.hideLoading = function() {
        this.canUse("1.1.0") && this.isLoading && (wx.hideLoading(), this.isLoading = !1)
    }, ee.showModal = function(e) {
        return new Promise(function(t) {
            wx.showModal(__m0.extends({}, e, {
                success: function(e) {
                    e.confirm ? t(!0) : e.cancel && t(!1)
                },
                fail: function(e) {
                    t(!1)
                }
            }))
        })
    }, ee.log = function(e) {}, ee.getMenuBounding = function() {
        if (null == this.menuBounding)
            if (this.canUse("2.1.0")) {
                var e = wx.getMenuButtonBoundingClientRect(),
                    t = this.getSystemData(),
                    n = __m1.screen.windowSize,
                    x = n.width / t.screenWidth,
                    i = n.height / t.screenHeight;
                this.menuBounding = __m1.rect(e.left * x, e.top * i, e.width * x, e.height * i)
            } else this.menuBounding = new __m1.Rect(650, 0, 100, 50);
        return this.menuBounding
    }, ee.waitForShareReturn = function(e, t) {
        var n = this;
        return this.isSharing ? Promise.resolve("failed") : (this.isSharing = !0, new Promise(function(x) {
            var i = null,
                r = function() {
                    null != i || (i = Date.now())
                },
                a = function() {
                    return o("reward" === e || null !== i && Date.now() - i > 4e3 ? "returned" : "failed")
                },
                o = function(t) {
                    n.isSharing && n.cancelPendingShare === c && (n.cancelPendingShare = null, n.isSharing = !1, "home" === e && __m17.runAdSideEffect("share offHide", function() {
                        return wx.offHide(r)
                    }), __m17.runAdSideEffect("share offShow", function() {
                        return wx.offShow(a)
                    }), __m17.runAdSideEffect("share end", function() {
                        return __m13.adEvent.emit(__m18.AdEvent.SHARE_END)
                    }), x(t))
                },
                c = function() {
                    return o("failed")
                };
            n.cancelPendingShare = c;
            try {
                "home" === e && wx.onHide(r), wx.onShow(a), __m17.runAdSideEffect("share start", function() {
                    return __m13.adEvent.emit(__m18.AdEvent.SHARE)
                }), t()
            } catch (e) {
                console.error("[Share] WeChat share failed", e), c()
            }
        }))
    }, ee.shareFromHome = function() {
        var e = {
                LdvdJ: function(e, t, n, x) {
                    return e(t, n, x)
                }
            },
            t = K.get(__m5.default.config.projectName);
        return t ? this.waitForShareReturn("home", function() {
            return wx.shareAppMessage(e.LdvdJ(__m0.extends, {}, t, {
                title: J,
                query: "type=game&source=main"
            }))
        }) : Promise.resolve("failed")
    }, ee.shareForReward = function(e, t) {
        var n = this;
        return this.waitForShareReturn("reward", function() {
            var x = n.getAllDefaultShareTemplate(),
                r = x[Math.floor(Math.random() * x.length)];
            wx.shareAppMessage(__m0.extends({}, null != r && r.title ? {
                title: r.title
            } : {}, null != r && r.imageUrl ? {
                imageUrl: /^https?:\/\// ["test"](r.imageUrl) ? r.imageUrl : "https://res.kampfiregames.cn" + r.imageUrl
            } : {}, {
                query: "type=game&source=ad_fallback&video_source=" + encodeURIComponent(e) + "&item=" + encodeURIComponent(t)
            }))
        })
    }, Y = __m0.asyncToGenerator(function(e, t, x, i) {
        var r, a, o;
        return n._(this, function(n) {
            return a = this, [2, ((o = (r = "miniGame2battle" === i ? this.getAllPKShareTemplate() : "hzcgTeamInvitation" === i ? this.getAllTeamShareTemplate() : this.getAllDefaultShareTemplate())[Math.floor(Math.random() * r.length)]) && (e = o.title, t = "https://res.kampfiregames.cn" + o.imageUrl), new Promise(function(n) {
                __m13.adEvent.emit(__m18.AdEvent.SHARE), wx.shareAppMessage({
                    title: e,
                    imageUrl: t,
                    query: x
                }), a._share_time = Date.now(), a._share_callback = function() {
                    var e = Date.now() - a._share_time >= 2e3 && (__m1.math.random() > .3 || a._share_fail_count >= 2);
                    a._share_fail_count = e ? 0 : a._share_fail_count + 1, a._share_callback = null, a._share_time = 0, n(e), __m13.adEvent.emit(__m18.AdEvent.SHARE_END)
                }
            }))]
        })
    }), ee.share = function(e, t, n, x) {
        return Y.apply(this, arguments)
    }, ee.createShareImage = function(e) {
        return null
    }, ee.showInterstitialAD = function(e) {
        return null
    }, ee.getSubscribeCnt = function(e) {
        return null
    }, ee.subscribe = function(e) {
        return null
    }, ee.startVideoRecord = function() {}, ee.pauseVideoRecord = function() {}, ee.resumeVideoRecord = function() {}, ee.stopVideoRecord = function() {}, ee.hasVideoRecord = function() {
        return !1
    }, ee.shareVideoRecord = function() {}, ee.addShortcut = function() {}, ee.getUserProfile = function(e, t) {
        t && t()
    }, ee.postMessage = function(e, t) {
        console.log("postMessage....event", e), console.log("postMessage....value", t);
        var n = this.GetOpenDataContext();
        null != n && n.postMessage({
            event: e,
            value: t
        })
    }, ee.GetOpenDataContext = function() {
        return null != wx.getOpenDataContext ? wx.getOpenDataContext() : null
    }, ee.setUserCloudStorage = function(e) {
        var t = e.key;
        delete e.key;
        var n = JSON.stringify(__m0.extends({}, e));
        console.log("上传数据:", n), wx.setUserCloudStorage({
            KVDataList: [{
                key: t,
                value: n
            }],
            success: function(e) {
                console.log("setUserCloudStorage...success......")
            },
            fail: function(e) {
                console.log("setUserCloudStorage....fail.....")
            }
        })
    }, ee.trackUserSet = function(e) {
        __m7.thinkingData.userSet(e)
    }, ee.trackUserSetOnce = function(e) {
        __m7.thinkingData.userSetOnce(e)
    }, ee.trackEvent = function(e, t) {
        !this.directPlayAnalytics || q.NwFZT("login", e) && "register" !== e ? this.sendAnalyticsEvent(e, t) : this.directPlayAnalytics.track(e, t)
    }, ee.sendAnalyticsEvent = function(e, t) {
        __m5.default.config.operator == __m5.EOperator.Zs && this.trackZsAnalyticsEvent(e, t), __m7.thinkingData.track(e, t)
    }, ee.trackZsAnalyticsEvent = function(e, t) {
        "restartLevel" == e ? this.GameMiniTrack("LEVEL_REPLAY", {
            level_id: Number(null == t ? void 0 : t.level) || __m16.userData.getLevel(),
            replay_type: "manual"
        }) : "useProp" == e && null != t && t.type && this.GameMiniTrack("LEVEL_PROP_USE", {
            prop: String(t.type)
        })
    }, ee.navigateToMiniProgram = function(e, t) {
        return new Promise(function(n) {
            wx.navigateToMiniProgram({
                appId: e,
                path: t,
                success: function(e) {
                    n(!0)
                },
                fail: function() {
                    n(!1)
                }
            })
        })
    }, ee.getCustomAd = function(e) {
        var t = this,
            n = e.callback;
        if (n) n({
            customAd: null,
            customAdMinHeight: 0
        });
        else {
            var x = wx.getWindowInfo();
            if (console.log("getCustomAd----\x3e"), this.customAd) n && n({
                customAd: this.customAd,
                customAdMinHeight: this.customAdMinHeight
            });
            else {
                var i = x.screenWidth,
                    r = x.screenHeight;
                console.log("screenWidth", i), console.log("screenHeight", r);
                var a, o = 0,
                    c = __m1.view.getVisibleSize(),
                    u = r / c.height,
                    f = i / c.width;
                console.log("rateHeight", u), console.log("rateWidth", f);
                var d = 375;
                u <= .6 ? d = i : o = (i - d) / 2;
                var h = d / (d / 120);
                console.log("adHeight", r), console.log("adWidth", d);
                var b = x.screenHeight;
                console.log("safeBottom", b), console.log("screenHeight", r), a = b - h - 10, this.customAdMinHeight = c.height - a / u, console.log("getCustomAd---->leftNumber,topNumber", o, a), console.log("getCustomAd---->customAdMinHeight", this.customAdMinHeight);
                var v = wx.createCustomAd({
                    adUnitId: "adunit-3a3fe5c3b08e01c1",
                    adIntervals: 30,
                    style: {
                        left: o,
                        top: a,
                        width: d,
                        fixed: !0
                    }
                });
                v.onError(function(e) {
                    console.log("customAd Error", e.errMsg), n && n({
                        customAd: null,
                        customAdMinHeight: t.customAdMinHeight
                    })
                }), v.onLoad(function() {
                    console.log("customAd onLoad"), n && n({
                        customAd: t.customAd,
                        customAdMinHeight: t.customAdMinHeight
                    })
                }), this.customAd = v
            }
        }
    }, ee.preloadInterstitialAD = function(e) {
        var t = this;
        return void 0 === e && (e = this.uniqueInterstitiaAdUnitId), new Promise(function(n, x) {
            t.isHarmonyOS() ? n(!1) : t.interstitiaAd ? n(!0) : (t.interstitiaAd = wx.createInterstitialAd({
                adUnitId: e
            }), t.interstitiaAd.onLoad(function() {
                console.log("interstitialAd onLoad success:", t.intersitiaAd_type), n(!0)
            }), t.interstitiaAd.onError(function(e) {
                console.log("interstitialAd onError:", e), t.destroyInterstitialAD(), n(!1)
            }), t.interstitiaAd.onClose(function(x) {
                var i;
                console.log("interstitialAd onClose:", t.intersitiaAd_type), t.trackEvent("interstitial", {
                    step: "display",
                    type: t.intersitiaAd_type
                }), t.interstitialDisplayConfirmed && t.trackZsOnly("AD_INTERSTITIAL_CANCEL", {
                    ad_unit_id: e,
                    position_tag: String(null != (i = t.intersitiaAd_type) ? i : "interstitial")
                }), t.destroyInterstitialAD(), n(!1)
            }))
        })
    }, ee.showInterAd = (Z = __m0.asyncToGenerator(function(e, t, x) {
        var i;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (i = this, this.interstitiaAd_close_fun_temp = t, this.intersitiaAd_type = e, !this.isHarmonyOS()) return [3, 1];
                    return this.interstitiaAd_close_fun_temp && (this.interstitiaAd_close_fun_temp(), this.interstitiaAd_close_fun_temp = null), [3, 4];
                case 1:
                    if (this.interstitiaAd) return [3, 3];
                    return console.log("no interstitialAd"), [4, this.preloadInterstitialAD()];
                case 2:
                    return [2, void(n.sent() ? this.showInterAd(e, t, x) : this.interstitiaAd_close_fun_temp && (this.interstitiaAd_close_fun_temp(), this.interstitiaAd_close_fun_temp = null))];
                case 3:
                    this.isShowInterstitialAd = !1, this.interstitialDisplayConfirmed = !1, setTimeout(function() {
                        if (!i.isShowInterstitialAd) {
                            var e, t = null != i.interstitiaAd;
                            i.destroyInterstitialAD(), t && (console.log("interstitialAd timeout"), i.trackZsOnly("AD_SHOW_FAIL", {
                                placement: "interstitial",
                                ad_unit_id: i.uniqueInterstitiaAdUnitId,
                                position_tag: String(null != (e = i.intersitiaAd_type) ? e : "interstitial"),
                                error_code: -1,
                                error_message: "interstitial show timeout"
                            }))
                        }
                    }, 3e3), this.interstitiaAd.show().then(function() {
                        i.isShowInterstitialAd = !0, i.interstitialDisplayConfirmed = !0, console.log("interstitialAd show success:", i.intersitiaAd_type), i.trackEvent("interstitial", {
                            step: "complete",
                            type: i.intersitiaAd_type
                        });
                        var e, t = {
                            ad_type: 2
                        };
                        __m5.default.config.operator == __m5.EOperator.Zs && (t.ad_unit_id = i.uniqueInterstitiaAdUnitId, t.position_tag = String(null != (e = i.intersitiaAd_type) ? e : "interstitial")), i.GameMiniTrack("AD_IMPRESSION", t), x && x()
                    })["catch"](function(e) {
                        var t, n, x, r, a;
                        __m5.default.config.operator == __m5.EOperator.Zs && i.isShowInterstitialAd || (console.log("interstitialAd show error:", e), i.trackZsOnly("AD_SHOW_FAIL", {
                            placement: "interstitial",
                            ad_unit_id: i.uniqueInterstitiaAdUnitId,
                            position_tag: String(null != (t = i.intersitiaAd_type) ? t : "interstitial"),
                            error_code: null != (n = null != (x = null == e ? void 0 : e.errCode) ? x : null == e ? void 0 : e.errno) ? n : null == e ? void 0 : e.code,
                            error_message: null != (r = null != (a = null == e ? void 0 : e.errMsg) ? a : null == e ? void 0 : e.message) ? r : String(e)
                        }), i.destroyInterstitialAD())
                    }), n.label = 4;
                case 4:
                    return [2]
            }
        })
    }), function(e, t, n) {
        return Z.apply(this, arguments)
    }), ee.destroyInterstitialAD = function() {
        var e = this;
        if (console.log("interstitialAd destroyInterstitialAD"), this.isShowInterstitialAd = !0, this.interstitialDisplayConfirmed = !1, this.interstitiaAd) {
            if (__m5.default.config.operator == __m5.EOperator.Zs) {
                var t = this.interstitiaAd;
                this.interstitiaAd = null, t.destroy()
            } else this.interstitiaAd.destroy(), this.interstitiaAd = null;
            setTimeout(function() {
                e.preloadInterstitialAD()
            }, 61e3)
        }
        return !!this.interstitiaAd_close_fun_temp && (this.interstitiaAd_close_fun_temp(), this.interstitiaAd_close_fun_temp = null, !0)
    }, ee.isClound = function() {
        return !1
    }, ee.cloudAdd = function(e, t) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, ee.cloudUpdate = function(e, t) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, ee.cloudGet = function(e) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, ee.cloudRemove = function(e) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, ee.restartMiniProgramSync = function() {
        var e = this;
        try {
            wx.showModal({
                title: "友情提示",
                content: "网络原因，加载游戏错误，可调整网络后重启小游戏",
                success: function(t) {
                    t.confirm && (__m16.userData.isError ? (e.showLoading(), __m1.assetManager.cacheManager.clearCache(), setTimeout(function() {
                        e.hideLoading(), wx.restartMiniProgram()
                    }, 1e3)) : wx.restartMiniProgram())
                }
            }), __m16.userData.isError && __m2.GameApp.storage.set("isError", !0)
        } catch (e) {
            __m14.platform.trackEvent("error", {
                type: "restar",
                message: "restartMiniProgramSync调用失败 " + e
            }), console.error("restartMiniProgramSync调用失败", e)
        }
    }, ee.clearMemory = function() {
        wx.triggerGC && wx.triggerGC()
    }, ee.getDeviceBenchmarkInfo = function() {
        return this.benchmarkLevel <= 0 ? 50 : this.benchmarkLevel
    }, ee.isHarmonyOS = function() {
        if (console.log("isHarmonyOS"), !wx.getSystemInfoSync) return console.log("not wx.getSystemInfoSync"), !1;
        var e = wx.getSystemInfoSync();
        if (!e) return console.log("not systemInfo"), !1;
        var t = e.platform;
        return t ? (console.log("platform", t), "ohos" === t) : (console.log("not platform"), !1)
    }, ee.showGameRecommendAd = function(e) {
        var t = this;
        if (void 0 === e && (e = 1), "wx_jjwxr" == __m2.GameApp.config.game.config.projectName)
            if (this.isHarmonyOS()) console.log("cps recommend component isHarmonyOS");
            else if (wx.createPageManager)
            if (this.is_show_cps_recommend < 0) console.log("cps recommend component is_show_cps_recommend < 0");
            else if (0 != this.is_show_cps_recommend)
            if (this.showPage = !0, this.showPage_type = e, this.initPage) console.log("cps initPage ", this.initPage);
            else {
                if (this.initPage = !0, this.pageManager) return console.log("cps 页面管理器已存在"), this.isDestroyingPage && (this.pendingShowPage = !0), void(this.initPage = !1);
                if (1 == this.showPage_type) {
                    if (console.log("cps 主页"), 8 > __m16.userData.getLevel()) return console.log("cps 未通关8关"), void(this.initPage = !1);
                    if (!this.is_show_cps_home_this_login) return console.log("cps 主页未显示过"), this.initPage = !1, void(this.is_show_cps_home_this_login = !0)
                } else if (2 == this.showPage_type) {
                    console.log("结算页面");
                    var n = __m2.GameApp.storage.getNumber("time_type2"),
                        x = __m4.TimeUtil.getTodayTimestamp();
                    if (!n) return __m2.GameApp.storage.set("time_type2", x), console.log("cps 时间不存在2"), void(this.initPage = !1);
                    if (n != x) return __m2.GameApp.storage.set("time_type2", x), console.log("cps 时间不一致2"), void(this.initPage = !1)
                }
                var i = wx.createPageManager(),
                    r = {
                        id: "idxxxx",
                        left: 0,
                        top: 100,
                        isVertical: !1
                    };
                if (1 == this.showPage_type) {
                    var a = Math.floor(Math.random() * this.cps_id_list.length);
                    this.cps_id_list[a] == this.current_cps_id && (a = (a + 1) % this.cps_id_list.length), this.current_cps_id = this.cps_id_list[a], console.log("cps 主页", this.current_cps_id), r.id = this.current_cps_id, r.left = this.systemInfoCache.safeArea.right, r.top = .5 * this.systemInfoCache.screenHeight - 50
                } else if (2 == this.showPage_type) {
                    r.id = "CpsCBgAAoXkpQY9YKrIh-0gN";
                    var o = this.systemInfoCache.screenWidth / 414,
                        c = 312 * o,
                        u = 112 * o;
                    console.log("wscreenWidth:", this.systemInfoCache.screenWidth), console.log("ratio:", o), console.log("ad_width:", c), console.log("ad_height:", u), r.top = this.systemInfoCache.screenHeight - u - 10, r.left = .5 * (this.systemInfoCache.screenWidth - c), console.log("top:", r.top), console.log("left:", r.left)
                }
                i.on("show", function() {
                    console.log("cps recommend component show."), t.pageManager = i, t.initPage = !1, t.showPage ? t.trackEvent("displayCPS", {
                        type: 1 == t.showPage_type ? "single" : "multiple"
                    }) : t.closeGameRecommendAd()
                }), i.on("clickgame", function(e) {
                    console.log("cps recommend component click", e.targetAppName), t.trackEvent("clickCPS", {
                        type: 1 == t.showPage_type ? "single" : "multiple",
                        targetAppName: e.targetAppName
                    }), __m2.GameApp.storage.set("is_cps_click", !0)
                }), i.on("destroy", function(e) {
                    console.log("cps recommend component destroy", e), t.pageManager == i && (t.pageManager = null);
                    var n = t.isDestroyingPage && t.pendingShowPage && t.showPage;
                    t.isDestroyingPage = !1, t.pendingShowPage = !1, t.initPage = !1, n && t.showGameRecommendAd(t.showPage_type)
                }), i.on("error", function(e) {
                    console.log("cps recommend component error", e), t.initPage = !1
                }), i.show({
                    openlink: "wFFX1cDJnwJCet72QGUJJvBpa9z9lfAob-7EYHwzFENHJ_tNECj5LquvJqnbm82RktAcRyg7gORaUSh0yRSiuYF21JvF84j7-SgazajvTW-ScbwFiQccq8FWsrzHVPox1dr90HHv_CTrgRJD4HOdiRJFeLNRrDu0Pj3vsIGuonI",
                    query: r
                }), console.log("cps 加载推荐组件")
            }
        else {
            var f = {
                game: __m2.GameApp.config.game.config.projectName,
                platform: this.string(),
                ver: __m2.GameApp.config.game.config.version
            };
            __m2.GameApp.http.get("switch", function(n) {
                n && n.isSucc && n.res && n.res.data && (n.res.data.close_cps ? (console.log("cps  close_cps"), t.is_show_cps_recommend = -1) : (console.log("cps  open_cps"), t.is_show_cps_recommend = 1, t.showGameRecommendAd(e)))
            }, f)
        } else console.log("cps recommend component not wx.createPageManager")
    }, ee.closeGameRecommendAd = function() {
        console.log("cps 关闭推荐组件1"), this.showPage = !1, this.pendingShowPage = !1, this.pageManager && (this.isDestroyingPage ? console.log("cps 推荐组件正在关闭") : (console.log("cps 关闭推荐组件2"), this.isDestroyingPage = !0, this.pageManager.destroy()))
    }, ee.addDesktop = function() {}, ee.isAddDesktop = function() {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(!1), [2]
            })
        }))
    }, ee.createWorker = function() {
        return null
    }, ee.destroyWorker = function() {}, ee.initUserInfo = function(e, t) {
        var n = this;
        this.isShowUserInfoBtn || (this.isShowUserInfoBtn = !0, wx.getSetting({
            success: function(x) {
                if (n.isShowUserInfoBtn)
                    if (console.log("initUserInfo:", x, !x.authSetting["scope.userInfo"]), x.authSetting["scope.userInfo"]) n.getUserInfo();
                    else {
                        n.destroyWxBtn();
                        var i = n.authUersInfo(e, t);
                        if (!i) return void console.log("initUserInfo wxBtn 是空的！！！");
                        i.onTap(function(e) {
                            if (n.isShowUserInfoBtn)
                                if (console.log("initUserInfo wxBtn 点击了！！！"), "getUserInfo:ok" == e.errMsg) {
                                    if (__m16.userData.setUserInfo(e.userInfo), n.destroyWxBtn(), i) try {
                                        i.destroy()
                                    } catch (e) {
                                        console.error("initUserInfo wxBtn 销毁失败", e)
                                    }
                                } else n.destroyWxBtn(), __m2.GameApp.Layer.toast("授权失败");
                            else if (n.trackEvent("initUserInfo", {
                                    type: "wxBtn_null"
                                }), n.destroyWxBtn(), i) try {
                                i.destroy()
                            } catch (e) {
                                console.error("initUserInfo wxBtn 销毁失败", e)
                            }
                        }), n.wxBtn = i
                    }
            }
        }))
    }, ee.getUserInfo = function() {
        wx.getUserInfo({
            success: function(e) {
                __m16.userData.setUserInfo(e.userInfo)
            },
            fail: function(e) {
                console.error("getUserInfo 失败", e)
            }
        })
    }, ee.authUersInfo = function(e, t) {
        if (!this.isShowUserInfoBtn) return null;
        var n = wx.getSystemInfoSync(),
            x = n.screenWidth,
            i = n.screenHeight;
        if (!e || !__m1.isValid(e)) return console.warn("authUserInfo: 无效节点"), null;
        var r = __m1.view.getDesignResolutionSize(),
            a = x / r.width,
            o = t || e.worldPosition,
            c = .5 * (__m1.view.getVisibleSize().height - r.height),
            u = e.getComponent(__m1.UITransform),
            f = (o.x - .5 * u.width) * a,
            d = i - (o.y + .5 * u.height + c) * a,
            v = u.width * a,
            p = u.height * a,
            m = {
                left: f,
                top: d,
                width: v,
                height: p,
                lineHeight: p,
                backgroundColor: "#00000000",
                color: "#ffffff",
                textAlign: "center",
                fontSize: 16,
                borderRadius: 4
            };
        return wx.createUserInfoButton({
            type: "text",
            text: "",
            style: m
        })
    }, ee.destroyWxBtn = function() {
        this.wxBtn && (this.wxBtn.destroy(), this.wxBtn = null)
    }, ee.clearUserInfo = function() {
        this.isShowUserInfoBtn = !1, this.destroyWxBtn()
    }, ee.joinDouyinGroup = function() {}, ee.getFriendGold = function() {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(e) {
                return [2]
            })
        }))
    }, ee.restar = function() {
        wx.restartMiniProgram()
    }, ee.isSearchEnter = function() {
        var e = __m16.userData.getLaunchParam("scene", 0);
        return 1005 == e || 1006 == e || 1042 == e || 1053 == e || 1106 == e || 1183 == e || 1233 == e || 1244 == e || 1297 == e || 1300 == e || 1301 == e
    }, ee.getFriendProfile = function(e) {
        var t = this;
        wx.getSetting({
            success: function(n) {
                n.authSetting["scope.WxFriendInteraction"] ? e(!0) : 0 == n.authSetting["scope.WxFriendInteraction"] ? t.showRefuseTip(e, "申请使用您的微信好友信息，展示好友排名。", "scope.WxFriendInteraction") : wx.authorize({
                    scope: "scope.WxFriendInteraction",
                    success: function() {
                        e(!0)
                    },
                    fail: function(t) {
                        console.log(t), e(!1)
                    }
                })
            }
        })
    }, ee.showRefuseTip = (X = __m0.asyncToGenerator(function(e, t, x) {
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return [4, this.showModal({
                        title: "友情提示",
                        content: t,
                        confirmText: "允许",
                        cancelText: "拒绝"
                    })];
                case 1:
                    return n.sent() ? wx.openSetting({
                        success: function(t) {
                            console.log(t.authSetting), t.authSetting[x] && e(!0)
                        },
                        fail: function(t) {
                            e(!1)
                        }
                    }) : e(!1), [2]
            }
        })
    }), function(e, t, n) {
        return X.apply(this, arguments)
    }), ee.requestShareList = function() {
        var e = this,
            t = {
                platform: this.string()
            };
        __m2.GameApp.http.get("game/res/share_config", function(t) {
            if (console.log("请求分享列表成功", t), t.isSucc) {
                var n = t.res.data;
                n && (console.log("分享列表", n), e.shareList = n)
            }
        }, t)
    }, ee.getAllDefaultShareTemplate = function() {
        for (var e, t = [], n = __m0.createForOfIteratorHelperLoose(this.shareList); !(e = n()).done;) {
            var x = e.value;
            "default" == x.type && t.push(x)
        }
        return t
    }, ee.getAllPKShareTemplate = function() {
        for (var e, t = [], n = __m0.createForOfIteratorHelperLoose(this.shareList); !(e = n()).done;) {
            var x = e.value;
            "pk" == x.type && t.push(x)
        }
        return t
    }, ee.getAllTeamShareTemplate = function() {
        for (var e, t = [], n = __m0.createForOfIteratorHelperLoose(this.shareList); !(e = n()).done;) {
            var x = e.value;
            "team" == x.type && t.push(x)
        }
        return t
    }, ee.getApiObject = function() {
        return wx
    }, ee.adaptSafeArea = function() {}, ee.GameMiniTrack = function(e, t) {
        if (__m5.default.config.operator == __m5.EOperator.Zs) return this.zsSdkInited ? void this.trackZsEvent(e, t, Date.now()) : void this.enqueueZsEvent(e, t);
        if (this.wxDnSdk) {
            console.log("GameMiniTrack", e, JSON.stringify(t));
            try {
                "onRegister" == e ? this.wxDnSdk.onRegister() : "onTutorialFinish" == e ? this.wxDnSdk.onTutorialFinish() : "onAddToWishlist" == e ? this.wxDnSdk.onAddToWishlist() : "onAppStart" == e ? this.wxDnSdk.onAppStart() : this.wxDnSdk.track(e, t)
            } catch (e) {
                console.error("GameMiniTrack error", e)
            }
        }
    }, ee.trackZsOnly = function(e, t) {
        __m5.default.config.operator == __m5.EOperator.Zs && this.GameMiniTrack(e, t)
    }, ee.enqueueZsEvent = function(e, n) {
        this.zsPendingEvents.length >= 50 && this.zsPendingEvents.shift(), this.zsPendingEvents.push({
            actionType: e,
            actionParam: n && "object" == (void 0 === n ? "undefined" : t._(n)) ? __m0.extends({}, n) : n,
            eventTime: Date.now()
        })
    }, ee.flushZsPendingEvents = function() {
        if (this.zsSdkInited && 0 != this.zsPendingEvents.length)
            for (var e, t = this.zsPendingEvents.splice(0), n = __m0.createForOfIteratorHelperLoose(t); !(e = n()).done;) {
                var x = e.value;
                this.trackZsEvent(x.actionType, x.actionParam, x.eventTime)
            }
    }, ee.trackZsEvent = function(e, t, n) {
        void 0 === n && (n = Date.now());
        var x = window.seeg;
        if (this.zsSdkInited && x) {
            var r = t || {},
                a = {
                    placement: "interstitial" == r.placement ? "interstitial" : "rewarded",
                    adUnitId: r.ad_unit_id,
                    positionTag: r.position_tag,
                    dn: r
                },
                o = Number(r.error_code);
            console.log("ZsTrack", e, JSON.stringify(r));
            try {
                switch (e) {
                    case "LOAD_FINISH":
                        x.trackLoadComplete({
                            duration: Math.ceil((n - this.zsLoadStartTime) / 1e3)
                        });
                        break;
                    case "LEVEL_ENTER":
                        var c, u, f, l, d, h, b, v, p, m, g = null != (m = r.level_id) ? m : __m16.userData.getLevel(),
                            y = r.mode || "主玩法";
                        x.trackLevelStart({
                            level: g,
                            mode: y,
                            name: r.enter_level_name,
                            dn: r
                        }), x.reportUserInfo("user_set", {
                            level_id: g,
                            level_mode: y
                        });
                        break;
                    case "LEVEL_PROGRESS":
                        x.trackLevelProgress({
                            level: null != (c = r.level_id) ? c : __m16.userData.getLevel(),
                            progress: null != (u = r.progress) ? u : 0,
                            useTime: r.duration
                        });
                        break;
                    case "LEVEL_LOSE":
                        x.trackLevelLose({
                            level: null != (f = r.level_id) ? f : __m16.userData.getLevel(),
                            progress: r.progress,
                            useTime: r.duration,
                            rvCount: r.ad_cnt,
                            reviveCount: r.revive_count,
                            isReviveShow: !0 === r.is_revive_show,
                            extra: r.lose_reason ? {
                                lose_reason: r.lose_reason
                            } : void 0,
                            dn: r
                        });
                        break;
                    case "LEVEL_REVIVE":
                        x.trackLevelRevive({
                            level: null != (l = r.level_id) ? l : __m16.userData.getLevel(),
                            progress: r.progress,
                            useTime: r.duration,
                            rvCount: r.ad_cnt,
                            reviveCount: r.revive_count
                        });
                        break;
                    case "LEVEL_PASS":
                        x.trackLevelPass({
                            level: null != (d = r.level_id) ? d : __m16.userData.getLevel(),
                            progress: r.progress,
                            useTime: r.duration,
                            rvCount: r.ad_cnt,
                            reviveCount: r.revive_count,
                            dn: r
                        });
                        break;
                    case "LEVEL_EXIT":
                        x.trackLevelQuit({
                            level: null != (h = r.level_id) ? h : __m16.userData.getLevel(),
                            progress: r.progress,
                            useTime: r.duration,
                            rvCount: r.ad_cnt,
                            reviveCount: r.revive_count,
                            quitType: r.quit_type,
                            dn: r
                        });
                        break;
                    case "LEVEL_REPLAY":
                        x.trackLevelReplay({
                            level: null != (b = r.level_id) ? b : __m16.userData.getLevel(),
                            progress: r.progress,
                            useTime: r.duration,
                            rvCount: r.ad_cnt,
                            reviveCount: r.revive_count,
                            replayType: r.replay_type || "manual"
                        });
                        break;
                    case "LEVEL_PROP_USE":
                        x.trackLevelPropUse({
                            prop: String(r.prop)
                        });
                        break;
                    case "TUTORIAL_START":
                        x.trackGuideStart({
                            id: 1,
                            first: !0,
                            dn: r
                        });
                        break;
                    case "onTutorialFinish":
                        x.trackGuideEnd({
                            id: 1,
                            last: !0,
                            dn: r
                        });
                        break;
                    case "AD_CLICK":
                        x.trackAdStart(a);
                        break;
                    case "AD_VIDEO_FINISH":
                        x.trackAdEnd(a);
                        break;
                    case "AD_VIDEO_CANCEL":
                    case "AD_INTERSTITIAL_CANCEL":
                        x.trackAdCancel(a);
                        break;
                    case "AD_LOAD_FAIL":
                        x.trackAdLoadFail(__m0.extends({}, a, {
                            errCode: Number.isFinite(o) ? o : -1,
                            errMsg: r.error_message || "unknown load error"
                        }));
                        break;
                    case "AD_SHOW_FAIL":
                        x.trackAdShowFail(__m0.extends({}, a, {
                            errCode: Number.isFinite(o) ? o : -1,
                            errMsg: r.error_message || "unknown show error"
                        }));
                        break;
                    case "AD_IMPRESSION":
                        x.trackAdShow(__m0.extends({}, a, {
                            placement: "interstitial"
                        }));
                        break;
                    case "onRegister":
                        break;
                    case "onAppStart":
                        null == (v = x.dnSdk) || v.onAppStart();
                        break;
                    default:
                        null == (p = x.dnSdk) || p.track(e, t)
                }
            } catch (t) {
                console.error("ZsTrack error", e, t)
            }
        }
    }, ee.getTypeSource = function(e) {
        var t = 68;
        return "addBox" == e ? t = 65 : Q.gKuty("addPlace", e) ? t = 63 : "fillBasket" == e ? t = 29 : "addEnergy" == e && (t = 2), t
    }, __m0.createClass($, [{
        key: "canShareFromHome",
        get: function() {
            return K.has(__m5.default.config.projectName)
        }
    }]), $
}()), void 0
