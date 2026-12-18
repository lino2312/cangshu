// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './ThinkingData';
import * as __m3 from './platform-const';
import * as __m4 from './common';
import * as __m5 from './events';
import * as __m6 from './user-data';
import * as __m7 from './VibrateManager';
import * as __m8 from './GameApp';
import * as __m9 from './RewardVideoUtil';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_Ks;
export {
    __exp_Ks as Ks
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Ks":
            __exp_Ks = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A;
void 0, __export("Ks", function() {
    var e, i, P, C = {
        awLeZ: "ks initSDK"
    };

    function L() {
        this.systemInfoCache = void 0, this.videoCheckedMap = {}, this.videoCheckedLastT = {}, this.videoMap = {}, this.videoLoadErrorMap = {}, this.videoTraceMap = {}, this.isSharing = !1, this.isLoading = !1, this.isLoggedIn = !1, this.menuBounding = void 0, this.onHideTime = 0, this._share_time = void 0, this._share_callback = null, this.customAd = null, this.customAdMinHeight = null, this._share_fail_count = 0, this.interstitiaAd = null, this.interstitiaAd_close_fun_temp = null, this.intersitiaAd_type = "", this.uniqueInterstitiaAdUnitId = "2300017984_02", this.benchmarkLevel = 50, this.isGetInterAd = !1, this.isShowInterAd = !1
    }
    var E = L.prototype;
    return E.string = function() {
        return __m3.PlatformCode.ks
    }, E.canUse = function(e) {
        return __m4.compareVersion(this.getSystemData().SDKVersion, e) >= 0
    }, E.initSDK = function() {
        console.log(C.awLeZ), this.initWechatListener(), this.initCommonSetting(), __m6.userData.is_nw = !0
    }, E.initWechatListener = function() {
        var e = this;
        wx.onShow(function(t) {
            var n = Date.now();
            console.log(__m3.LogTag, "on show", n), __m5.platformEvent.emit({
                onShow: !0,
                isSharing: e.isSharing
            }), __m6.userData.syncLaunchOption(t), e.isSharing, e._share_callback && e._share_callback();
            var x = t.from;
            console.log("热启动场景:", x)
        }), wx.onHide(function() {
            e.onHideTime = Date.now(), console.log(__m3.LogTag, "on hide", e.onHideTime), __m5.platformEvent.emit({
                onHide: !0
            })
        }), wx.onError(function(e) {
            __m8.GameApp.config.game.config.isTest && wx.showModal({
                title: e.message || "异常报错",
                content: e.stack || e + "",
                showCancel: !1,
                confirmText: "好的"
            })
        }), wx.onShareAppMessage(function() {
            return {
                title: "我阿嫲，没戴老花镜，找的都比你快",
                imageUrl: "https://res.kampfiregames.cn/shooting/share1/share.png",
                query: "type=default"
            }
        }), this.canUse("2.0.2") && (console.log("---onMemoryWarning---"), wx.onMemoryWarning(function() {
            wx.triggerGC()
        }))
    }, E.initCommonSetting = function() {
        var e = this;
        wx.getLaunchOptionsSync && __m6.userData.syncLaunchOption(wx.getLaunchOptionsSync()), wx.getDeviceBenchmarkInfo && wx.getDeviceBenchmarkInfo({
            success: function(t) {
                console.log("获取到设备基准信息", t), e.benchmarkLevel = t.benchmarkLevel
            }
        })
    }, E.initTDAnalytics = function() {
        __m2.thinkingData.login(__m6.userData.getUUID())
    }, E.wechatLogin = function() {
        return new Promise(function(e, t) {
            wx.login({
                success: function(n) {
                    n && n.code ? (console.log("快手登陆成功：", n.code), e(n.code)) : (console.warn("快手登陆失败：empty code"), t({
                        errMsg: "empty code",
                        errno: -1
                    }))
                },
                fail: function(e) {
                    var n = "";
                    null != e && null != e.errMsg && (n = e.errMsg), console.warn("快手登陆失败：", n), t(e)
                }
            })
        })
    }, E.login = function() {
        var e = this;
        return new Promise(__m0.asyncToGenerator(function(t, x) {
            return n._(this, function(n) {
                return e.wechatLogin().then(function(e) {
                    __m6.userData.login(e).then(function(e) {
                        t(null)
                    })["catch"](function(e) {
                        x()
                    })
                })["catch"](function(t) {
                    e.trackEvent("error", {
                        type: "login",
                        message: "ksLogin error " + JSON.stringify(t)
                    }), x()
                }), [2]
            })
        }))
    }, E.getStorage = function(e) {
        try {
            return JSON.parse(wx.getStorageSync(e))
        } catch (e) {
            return null
        }
    }, E.setStorage = function(e, t) {
        try {
            wx.setStorageSync(e, JSON.stringify(t))
        } catch (e) {}
    }, E.clearStorage = function() {
        try {
            wx.clearStorageSync()
        } catch (e) {}
    }, E.removeStorage = function(e) {
        try {
            wx.removeStorageSync(e)
        } catch (e) {}
    }, E.preloadVideo = function(e, t) {
        var n = e;
        for (var x in __m3.VideoUnit) __m3.VideoUnit[x] == e && (n = __m3.VideoUnitKS[x]);
        var i = this.videoCheckedMap[n];
        if (i) return i;
        var r = this.videoCheckedLastT[n],
            a = Date.now();
        if (!i && (null == r || a - r >= __m3.VideoCoolTime)) {
            var o = this.videoMap[n];
            if (null == o) {
                var c = this;
                null == t || t.stage("create"), (o = wx.createRewardedVideoAd({
                    adUnitId: n
                })) || null == t || t.fail("create", o, "create_returned_empty"), delete this.videoLoadErrorMap[n], this.videoMap[n] = o, c.videoCheckedMap[n] = !0, c.videoCheckedLastT[n] = Date.now(), o.onError(function(e) {
                    var t;
                    c.videoLoadErrorMap[n] = e, c.videoMap[n] === o && (null == (t = c.videoTraceMap[n]) || t.fail("on_error", e)), console.log("<<<< preload video err: ", e), c.videoMap[n] = null, c.videoCheckedMap[n] = !1, c.videoCheckedLastT[n] = Date.now(), o.destroy()
                })
            }
            null != o && (null == t || t.stage("load"), o.load())
        }
        return !1
    }, E.doWatchAD = function(e) {
        var t, n, x = this,
            i = __m3.VideoUnitKS[null != (t = e.videoDuration) ? t : 6],
            r = __m9.traceRewardVideo(e, function(e, t) {
                return x.trackEvent(e, t)
            }, {
                sdk: "ks",
                unit: i,
                useTime: (Date.now() - __m6.userData.lvlStartTime) / 1e3
            });
        this.videoTraceMap[i] = r;
        try {
            if (__m5.adEvent.emit(__m3.AdEvent.VIDEO), r.stage("preload"), !this.preloadVideo(i, r)) return r.fail("preload", this.videoLoadErrorMap[i], "preload_not_ready"), __m5.adEvent.emit(__m3.AdEvent.VIDEO_END), Promise.reject(__m3.VideoFailCode.NO_AD);
            if (null == (n = this.videoMap[i])) return r.fail("create", n, "video_object_missing"), __m5.adEvent.emit(__m3.AdEvent.VIDEO_END), Promise.reject(__m3.VideoFailCode.NO_AD);
            r.stage("show_loading"), this.showLoading()
        } catch (e) {
            throw r.failCurrent(e), e
        }
        var a = this;
        return new Promise(function(e, t) {
            r.stage("subscribe_close"), n.onClose(function x(i) {
                r.stage("on_close"), r.result(null != i && i.isEnded ? "completed" : "canceled", i), console.log("<<<< video onClose", i), null != n && n.offClose(x), null != i && i.isEnded ? (__m5.adEvent.emit(__m3.AdEvent.VIDEO_END), __m5.adEvent.emit(__m3.AdEvent.VIDEO_SUC), e()) : (__m5.adEvent.emit(__m3.AdEvent.VIDEO_END), t(__m3.VideoFailCode.CANCELED))
            }), r.stage("show"), n.show().then(function() {
                r.display(), console.log("<<<< video show")
            })["catch"](function(e) {
                r.fail("show_reject", e), console.log("<<<< video err: ", e), __m5.adEvent.emit(__m3.AdEvent.VIDEO_END), n.destroy(), a.videoMap[i] = null, setTimeout(function() {
                    a.preloadVideo(i)
                }, __m3.VideoCoolTime), t(__m3.VideoFailCode.NO_AD)
            }).then(function() {
                console.log("<<<< video hide "), a.hideLoading()
            })
        }).catch(function(e) {
            throw e === __m3.VideoFailCode.CANCELED ? r.result("canceled") : r.failCurrent(e), e
        })
    }, E.doShare = function(e) {
        return null
    }, E.getSystemData = function() {
        if (null == this.systemInfoCache) try {
            this.systemInfoCache = wx.getSystemInfoSync(), this.systemInfoCache.appName = "Wechat"
        } catch (e) {
            return __m3.DefaultSystemInfo
        }
        return this.systemInfoCache
    }, E.vibrate = function(e) {
        __m7.VibrateManager.getInstance().switcg_vibrate && (e == __m3.VibrateType.SHORT ? wx.vibrateShort({
            type: "medium"
        }) : e == __m3.VibrateType.LONG && wx.vibrateLong({
            success: function(e) {},
            fail: function(e) {}
        }))
    }, E.refreshGame = function() {
        wx.exitMiniProgram()
    }, E.showLoading = function() {
        this.isLoading = !0, wx.showLoading({
            title: "加载中",
            mask: !0
        })
    }, E.hideLoading = function() {
        wx.hideLoading(), this.isLoading = !1
    }, E.showModal = function(e) {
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
    }, E.log = function(e) {}, E.getMenuBounding = function() {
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
    }, e = __m0.asyncToGenerator(function(e, t, x, i) {
        return n._(this, function(n) {
            return [2, (console.log("bytedance share", e, t), console.log("shareTitle", e), console.log("shareimageUrl", t), new Promise(function(e) {
                wx.shareAppMessage({
                    query: x,
                    success: function(t) {
                        console.log("分享成功" + JSON.stringify(t)), e(!0)
                    },
                    fail: function(t) {
                        e(!1)
                    }
                })
            }))]
        })
    }), E.share = function(t, n, x, i) {
        return e.apply(this, arguments)
    }, E.createShareImage = function(e) {
        return null
    }, E.preloadInterstitialAD = function(e) {}, E.showInterstitialAD = function(e) {
        return null
    }, E.getSubscribeCnt = function(e) {
        return null
    }, E.subscribe = function(e) {
        return null
    }, E.startVideoRecord = function() {}, E.pauseVideoRecord = function() {}, E.resumeVideoRecord = function() {}, E.stopVideoRecord = function() {}, E.hasVideoRecord = function() {
        return !1
    }, E.shareVideoRecord = function() {}, E.addShortcut = function() {}, E.postMessage = function(e, t) {}, E.setUserCloudStorage = function(e) {}, E.trackUserSet = function(e) {
        __m2.thinkingData.userSet(e)
    }, E.trackUserSetOnce = function(e) {
        __m2.thinkingData.userSetOnce(e)
    }, E.trackEvent = function(e, t) {
        __m2.thinkingData.track(e, t)
    }, E.navigateToMiniProgram = function(e) {
        return new Promise(function(t) {
            wx.navigateToMiniProgram({
                appId: e,
                envVersion: "trial",
                success: function(e) {
                    t(!0)
                },
                fail: function() {
                    t(!1)
                }
            })
        })
    }, E.getCustomAd = function(e) {
        var t = this,
            n = e.callback;
        if (n) n({
            customAd: null,
            customAdMinHeight: 0
        });
        else {
            var x = wx.getWindowInfo();
            if (console.log("getCustomAd---->"), this.customAd) n && n({
                customAd: this.customAd,
                customAdMinHeight: this.customAdMinHeight
            });
            else {
                var i = x.screenWidth,
                    r = x.screenHeight;
                console.log("screenWidth", i), console.log("screenHeight", r);
                var a, o = 0,
                    u = __m1.view.getVisibleSize(),
                    f = r / u.height,
                    l = i / u.width;
                console.log("rateHeight", f), console.log("rateWidth", l);
                var d = 375;
                f <= .6 ? d = i : o = (i - d) / 2;
                var h = d / (d / 120);
                console.log("adHeight", r), console.log("adWidth", d);
                var b = x.screenHeight;
                console.log("safeBottom", b), console.log("screenHeight", r), a = b - h - 10, this.customAdMinHeight = u.height - a / f, console.log("getCustomAd----\x3eleftNumber,topNumber", o, a), console.log("getCustomAd----\x3ecustomAdMinHeight", this.customAdMinHeight);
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
    }, i = __m0.asyncToGenerator(function(e, t) {
        var x, i, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (x = this, !this.isGetInterAd) return [3, 5];
                    if (!this.isShowInterAd) return [3, 1];
                    return t && t(), [3, 4];
                case 1:
                    if (this.interstitiaAd_close_fun_temp = t, this.intersitiaAd_type = e, i = !1, setTimeout(function() {
                            i || (x.interstitiaAd_close_fun_temp && x.interstitiaAd_close_fun_temp(), x.interstitiaAd_close_fun_temp = null, console.log("插屏广告超时"), x.trackEvent("interstitial", {
                                step: "fail",
                                type: x.intersitiaAd_type,
                                item: "插屏广告超时"
                            }))
                        }, 3e3), this.interstitiaAd) return [3, 3];
                    return console.log("创建插屏广告"), this.interstitiaAd = wx.createInterstitialAd({
                        adUnitId: this.uniqueInterstitiaAdUnitId
                    }), this.interstitiaAd.onLoad(function() {
                        console.log("插屏 广告加载成功:", x.intersitiaAd_type)
                    }), this.interstitiaAd.onError(function(e) {
                        console.log("插屏广告失败" + e), x.trackEvent("interstitial", {
                            step: "fail",
                            type: x.intersitiaAd_type,
                            item: e
                        }), i = !0, x.interstitiaAd_close_fun_temp && x.interstitiaAd_close_fun_temp()
                    }), this.interstitiaAd.onClose(function(e) {
                        console.log("插屏广告关闭:", x.intersitiaAd_type), x.trackEvent("interstitial", {
                            step: "display",
                            type: x.intersitiaAd_type
                        }), i = !0, x.interstitiaAd_close_fun_temp && x.interstitiaAd_close_fun_temp()
                    }), [4, __m4.sleep(500)];
                case 2:
                    n.sent(), n.label = 3;
                case 3:
                    console.log("显示插屏广告"), this.interstitiaAd.show().then(function() {
                        console.log("插屏广告展示成功:", x.intersitiaAd_type), x.trackEvent("interstitial", {
                            step: "complete",
                            type: x.intersitiaAd_type
                        }), i = !0
                    })["catch"](function(e) {
                        console.log("插屏广告失败" + e), x.trackEvent("interstitial", {
                            step: "fail",
                            type: x.intersitiaAd_type,
                            item: e
                        }), i = !0, x.interstitiaAd_close_fun_temp && x.interstitiaAd_close_fun_temp()
                    }), n.label = 4;
                case 4:
                    return [3, 6];
                case 5:
                    r = {
                        game: __m8.GameApp.config.game.config.projectName,
                        platform: "ks",
                        ver: __m8.GameApp.config.game.config.version
                    }, __m8.GameApp.http.get("switch", function(n) {
                        if (n && n.isSucc && n.res && n.res.data) {
                            var i = n.res.data["interstitial_" + r.game];
                            x.isGetInterAd = !0, x.isShowInterAd = i, x.isShowInterAd ? t && t() : x.showInterAd(e, t), console.log("showInterAd", n.res.data), console.log("wxr_audit", i)
                        } else t && t()
                    }, r), n.label = 6;
                case 6:
                    return [2]
            }
        })
    }), E.showInterAd = function(e, t) {
        return i.apply(this, arguments)
    }, E.isClound = function() {
        return !1
    }, E.cloudAdd = function(e, x) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, E.cloudUpdate = function(e, x) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, E.cloudGet = function(e) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, E.cloudRemove = function(e) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, E.restartMiniProgramSync = function() {}, E.clearMemory = function() {
        wx.triggerGC && wx.triggerGC()
    }, E.itsYou = function() {
        return !0
    }, E.especiallyDispose = function(e) {
        return e
    }, E.getDeviceBenchmarkInfo = function() {
        return this.benchmarkLevel <= 0 ? 50 : this.benchmarkLevel
    }, E.isHarmonyOS = function() {
        return !1
    }, E.showGameRecommendAd = function() {}, E.closeGameRecommendAd = function() {}, E.addDesktop = function(e) {}, E.isAddDesktop = function() {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return wx.isLaunchFromShortcut() ? e(!0) : wx.checkShortcut({
                    success: function(t) {
                        console.log("是否已添加快捷方式", t.installed), t.installed ? e(!0) : e(!1)
                    },
                    fail: function(t) {
                        return -10005 === t.code ? console.log("暂不支持该功能") : console.log("检查快捷方式失败", t.msg), void e(!1)
                    }
                }), [2]
            })
        }))
    }, E.createWorker = function() {
        return null
    }, E.destroyWorker = function() {}, E.initUserInfo = function(e, t) {}, E.clearUserInfo = function() {}, E.getUserProfile = function(e, t) {
        var n = this;
        wx.getSetting && wx.authorize && wx.getUserInfo || (console.log("基础库版本不支持 getUserInfo"), t()), wx.getSetting({
            success: function(x) {
                console.log("getSetting 调用成功", x), x.authSetting["scope.userInfo"] ? n.getUserInfo(e, t) : n.showRefuseTip(e, t)
            },
            fail: function() {
                console.log("getSetting 调用失败"), t()
            }
        })
    }, P = __m0.asyncToGenerator(function(e, t) {
        var x;
        return n._(this, function(n) {
            return x = this, wx.authorize({
                scope: "scope.userInfo",
                success: function() {
                    console.log("授权获取用户信息成功"), x.getUserInfo(e, t)
                },
                fail: function(e) {
                    console.log("授权获取用户信息失败: " + JSON.stringify(e)), t()
                }
            }), [2]
        })
    }), E.showRefuseTip = function(e, t) {
        return P.apply(this, arguments)
    }, E.getUserInfo = function(e, t) {
        wx.getUserInfo({
            success: function(t) {
                console.log("getUserInfo 调用成功", t), e(t.userInfo)
            },
            fail: function(e) {
                console.log("getUserInfo 调用失败", e), t()
            }
        })
    }, E.joinDouyinGroup = function() {}, E.getFriendGold = function() {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(e) {
                return [2]
            })
        }))
    }, E.restar = function() {}, E.isSearchEnter = function() {
        return "search" == __m6.userData.getLaunchParam("scene", 0)
    }, E.getFriendProfile = function(e) {
        e(!1)
    }, E.getApiObject = function() {
        return ks
    }, E.adaptSafeArea = function() {}, E.GameMiniTrack = function(e, t) {}, L
}()), void 0
