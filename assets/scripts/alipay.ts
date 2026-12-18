// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './ThinkingData';
import * as __m3 from './GameApp';
import * as __m4 from './common';
import * as __m5 from './platform-const';
import * as __m6 from './events';
import * as __m7 from './user-data';
import * as __m8 from './RewardVideoUtil';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_AlipayPlatform;
export {
    __exp_AlipayPlatform as AlipayPlatform
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AlipayPlatform":
            __exp_AlipayPlatform = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I;
void 0, __export("AlipayPlatform", function() {
    function e() {
        this.systemInfoCache = void 0, this.videoAd = void 0, this.uniqueVideoUnitId = "ad_tiny_2021005118659929_202502202200221495", this.uniqueInterstitiaAdUnitId = "ad_tiny_2021005118659929_202502202200221513", this.isSharing = !1, this.isLoading = !1, this.menuBounding = void 0, this.onHideTime = 0, this.interstitiaAd = null, this.startLoadDate = new Date, this.justADLoadDate = new Date
    }
    var i, A, P, C, L, E, M = e.prototype;
    return M.string = function() {
        return __m5.PlatformCode.Alipay
    }, M.canUse = function(e) {
        var t, n;
        return t = __m4.compareVersion, n = this.getSystemData().SDKVersion, t(n, e) >= 0
    }, M.initSDK = function() {
        this.initByteDanceListener(), this.initCommonSetting()
    }, M.initByteDanceListener = function() {
        var e = this;
        my.onShow(function(t) {
            var n = Date.now();
            console.log(__m5.LogTag, "on show", n), __m6.platformEvent.emit({
                onShow: !0,
                isSharing: e.isSharing
            }), e.isSharing
        }), my.onHide(function() {
            e.onHideTime = Date.now(), console.log(__m5.LogTag, "on hide", e.onHideTime), __m6.platformEvent.emit({
                onHide: !0
            })
        }), my.onError(function(e) {
            __m3.GameApp.config.game.config.isTest && (console.log("onError-----\x3e"), my.showModal({
                title: e.message || "异常报错",
                content: e.stack || e + "",
                showCancel: !1,
                confirmText: "好的"
            }))
        }), my.onMemoryWarning && my.onMemoryWarning(function() {
            my.triggerGC()
        })
    }, M.initCommonSetting = function() {
        this.startLoadDate = new Date
    }, M.login = (i = __m0.asyncToGenerator(function() {
        return n._(this, function(e) {
            return [2, new Promise(__m0.asyncToGenerator(function(e, t) {
                return n._(this, function(t) {
                    return e(null), [2]
                })
            }))]
        })
    }), function() {
        return i.apply(this, arguments)
    }), M.initTDAnalytics = function() {
        __m2.thinkingData.login(__m7.userData.getUUID())
    }, M.getStorage = function(e) {
        try {
            var t = my.getStorageSync({
                key: e
            });
            return console.log(t), t.success ? (console.log("执行成功"), t.data) : (console.log("执行失败"), null)
        } catch (e) {
            return null
        }
    }, M.setStorage = function(e, t) {
        try {
            var n = my.setStorageSync({
                key: e,
                data: t
            });
            console.log(n), n.success && console.log("执行成功")
        } catch (e) {}
    }, M.clearStorage = function() {
        try {
            my.clearStorageSync()
        } catch (e) {}
    }, M.removeStorage = function(e) {
        try {
            my.removeStorageSync(e)
        } catch (e) {}
    }, M.preloadVideo = function(e) {
        if (!my.createRewardedAd) return !0;
        if (null == this.videoAd) {
            var t = this.uniqueVideoUnitId;
            console.log("创建视频广告1:", t), this.videoAd = my.createRewardedAd({
                adUnitId: t
            }), console.log("创建视频广告2:", this.videoAd)
        }
        return !0
    }, M.doWatchAD = (A = __m0.asyncToGenerator(function(e) {
        var t, x, i, r;
        return n._(this, function(n) {
            return t = this, x = this.uniqueVideoUnitId, i = __m8.traceRewardVideo(e, function(e, n) {
                return t.trackEvent(e, n)
            }, {
                sdk: "alipay",
                unit: x,
                useTime: (Date.now() - __m7.userData.lvlStartTime) / 1e3
            }), r = this, [2, new Promise(function(e, t) {
                my.createRewardedAd ? (null == r.videoAd && (i.stage("create"), console.log("创建视频广告1:", x), r.videoAd = my.createRewardedAd({
                    adUnitId: x
                }), console.log("创建视频广告2:", r.videoAd), r.videoAd || (i.fail("create", r.videoAd, "create_returned_empty"), t(__m5.VideoFailCode.NO_AD))), i.stage("subscribe_close"), r.videoAd.onClose(function(n) {
                    i.stage("on_close"), i.result(n && n.isEnded ? "completed" : "canceled", n), console.log("dy closeCb res", n), n && n.isEnded ? (console.log("resolve--\x3esuccess"), e()) : t(__m5.VideoFailCode.CANCELED), r.videoAd.onClose(null)
                }), i.stage("subscribe_error"), r.videoAd.onError(function(e) {
                    i.fail("on_error", e), console.log("onError", e), t(__m5.VideoFailCode.NO_AD), r.videoAd.onError(null)
                }), r.showLoading(), i.stage("load"), r.videoAd.load().then(function() {
                    console.log("dy show onLoad"), i.stage("show"), r.videoAd.show().then(function() {
                        i.display(), console.log("dy show success"), r.hideLoading()
                    }).catch(function(e) {
                        i.fail("show_reject", e), console.log("dy show fail", e), t(__m5.VideoFailCode.NO_AD), r.hideLoading()
                    })
                }).catch(function(e) {
                    i.failCurrent(e), console.log("dy show fail", e), t(__m5.VideoFailCode.NO_AD), r.hideLoading()
                })) : (i.fail("create_guard", void 0, "api_unavailable"), t(__m5.VideoFailCode.NO_AD))
            })["catch"](function(e) {
                throw e === __m5.VideoFailCode.CANCELED ? i.result("canceled") : i.failCurrent(e), e
            })]
        })
    }), function(e) {
        return A.apply(this, arguments)
    }), M.doShare = function(e) {
        return null
    }, M.getSystemData = function() {
        if (null == this.systemInfoCache) try {
            this.systemInfoCache = my.getSystemInfoSync(), this.systemInfoCache.appName = __m5.PlatformCode.Alipay, this.systemInfoCache.SDKVersion = my.SDKVersion
        } catch (e) {
            return __m5.DefaultSystemInfo.appName = __m5.PlatformCode.Alipay, __m5.DefaultSystemInfo
        }
        return this.systemInfoCache
    }, M.vibrate = function(e) {
        e == __m5.VibrateType.SHORT ? my.vibrateShort({
            success: function(e) {},
            fail: function(e) {}
        }) : e == __m5.VibrateType.LONG && my.vibrateLong({
            success: function(e) {},
            fail: function(e) {}
        })
    }, M.refreshGame = function() {
        my.exitProgram()
    }, M.showLoading = function() {
        my.showLoading && (this.isLoading = !0, my.showLoading({
            title: "加载中",
            mask: !0
        }))
    }, M.hideLoading = function() {
        my.hideLoading && this.isLoading && (my.hideLoading({}), this.isLoading = !1)
    }, M.showModal = function(e) {
        return new Promise(function(n) {
            my.confirm(__m0.extends({}, e, {
                success: function(e) {
                    e.confirm ? n(!0) : e.cancel && n(!1)
                },
                fail: function(e) {
                    n(!1)
                }
            }))
        })
    }, M.log = function(e) {}, M.getMenuBounding = function() {
        if (null == this.menuBounding)
            if (my.getMenuButtonLayout) {
                var e = my.getMenuButtonLayout(),
                    t = this.getSystemData(),
                    n = __m1.screen.windowSize,
                    x = n.width / t.screenWidth,
                    i = n.height / t.screenHeight;
                this.menuBounding = __m1.rect(e.left * x, e.top * i, e.width * x, e.height * i)
            } else this.menuBounding = new __m1.Rect(650, 0, 100, 50);
        return this.menuBounding
    }, M.createShareImage = (P = __m0.asyncToGenerator(function(e, t) {
        return n._(this, function(e) {
            return [2, new Promise(function(e) {
                e(null)
            })]
        })
    }), function(e, t) {
        return P.apply(this, arguments)
    }), M.preloadInterstitialAD = function(e) {}, M.showInterstitialAD = (C = __m0.asyncToGenerator(function(e) {
        return n._(this, function(e) {
            return [2]
        })
    }), function(e) {
        return C.apply(this, arguments)
    }), M.getSubscribeCnt = (L = __m0.asyncToGenerator(function(e) {
        return n._(this, function(e) {
            return [2, 0]
        })
    }), function(e) {
        return L.apply(this, arguments)
    }), E = __m0.asyncToGenerator(function(e) {
        return n._(this, function(e) {
            throw Error("Method not implemented.")
        })
    }), M.subscribe = function(e) {
        return E.apply(this, arguments)
    }, M.startVideoRecord = function() {}, M.pauseVideoRecord = function() {}, M.resumeVideoRecord = function() {}, M.stopVideoRecord = function() {}, M.hasVideoRecord = function() {
        return !1
    }, M.shareVideoRecord = function() {}, M.addShortcut = function() {}, M.getUserProfile = function(e, t) {
        t && t()
    }, M.postMessage = function(e, t) {}, M.setUserCloudStorage = function(e) {}, M.trackUserSet = function(e) {
        __m2.thinkingData.userSet(e)
    }, M.trackUserSetOnce = function(e) {
        __m2.thinkingData.userSetOnce(e)
    }, M.trackEvent = function(e, n) {
        __m2.thinkingData.track(e, __m0.extends({}, n.level > 0 ? {} : {
            level: __m7.userData.getLevel()
        }, n))
    }, M.share = function(e, t, n, x) {
        return my && my.onShareAppMessage ? (my.onShareAppMessage = function() {
            return {
                title: "捉住你了",
                desc: e,
                scImgUrl: t,
                query: n
            }
        }, new Promise(function(e) {
            __m6.adEvent.emit(__m5.AdEvent.SHARE), my.showSharePanel({
                success: function(t) {
                    console.log("share success:", JSON.stringify(t)), t && t.shareResult ? e(t.shareResult) : e(!0), __m6.adEvent.emit(__m5.AdEvent.SHARE_END)
                },
                fail: function(t) {
                    console.log("share fail:", JSON.stringify(t)), e(!1), __m6.adEvent.emit(__m5.AdEvent.SHARE_END)
                },
                complete: function(e) {}
            })
        })) : new Promise(function(e) {
            e(!0)
        })
    }, M.navigateToMiniProgram = function(e) {
        return null
    }, M.getCustomAd = function(e) {
        (0, e.callback)({
            customAd: null,
            customAdMinHeight: 0
        })
    }, M.showInterAd = function(e, t) {
        if (my.createInterstitialAd) {
            console.log("尝试插屏---");
            var n = this.getSubTime(new Date, this.startLoadDate);
            if (n < 30) return console.log("进游戏小于30秒,不播插屏"), void(t && t());
            if (60 > this.getSubTime(new Date, this.justADLoadDate) && n > 60) return console.log("看完视频或者插屏广告小于60秒,不播插屏"), void(t && t());
            this.showInterAd2(e, t)
        } else t && t()
    }, M.showInterAd2 = function(e, t) {
        var n = this;
        console.log("开始插屏广告");
        var x = !1;
        setTimeout(function() {
            !x && t && (t && t(), t = null, console.log("插屏广告超时"), n.trackEvent("interstitial", {
                step: "fail",
                type: e,
                item: "插屏广告超时"
            }))
        }, 3e3), this.getInsertAdInstance(e, t), this.interstitiaAd.onLoad(function() {
            console.log("插屏广告加载成功"), n.interstitiaAd ? (console.log("插屏广告展示"), n.interstitiaAd.show().then(function() {
                console.log("插屏广告展示成功"), n.justADLoadDate = new Date, n.trackEvent("interstitial", {
                    step: "complete",
                    type: e
                }), x = !0
            })["catch"](function(i) {
                console.log("插屏广告失败" + i), n.trackEvent("interstitial", {
                    step: "fail",
                    type: e,
                    item: i
                }), console.log(i), x = !0, t && t()
            })) : (console.log("插屏广告展示失败"), n.trackEvent("interstitial", {
                step: "fail",
                type: e,
                item: "插屏广告展示失败"
            }), x = !0, t && t())
        })
    }, M.getInsertAdInstance = function(e, t) {
        var n = this;
        null != this.interstitiaAd && (console.log("插屏广告销毁"), this.interstitiaAd.destroy(), this.interstitiaAd = null), this.interstitiaAd = my.createInterstitialAd({
            adUnitId: this.uniqueInterstitiaAdUnitId
        }), this.interstitiaAd.onError(function(x) {
            var i = x.errCode,
                r = x.errMsg;
            console.log("插屏广告¬监听到错误", i, r), null != n.interstitiaAd && (n.interstitiaAd.destroy(), n.interstitiaAd = null), n.trackEvent("interstitial", {
                step: "Error",
                type: e,
                item: i
            }), t && t(), t = null
        }), this.interstitiaAd.onClose(function() {
            console.log("插屏广告关闭"), n.trackEvent("interstitial", {
                step: "display",
                type: e
            }), t && t(), t = null
        })
    }, M.getSubTime = function(e, t) {
        return (e.getTime() - t.getTime()) / 1e3
    }, M.cloudAdd = function(e, t) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, M.cloudUpdate = function(e, t) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, M.cloudGet = function(e) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, M.cloudRemove = function(e) {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(null), [2]
            })
        }))
    }, M.isClound = function() {
        return !1
    }, M.restartMiniProgramSync = function() {}, M.clearMemory = function() {
        my.triggerGC && my.triggerGC()
    }, M.itsYou = function() {
        return !0
    }, M.especiallyDispose = function(e) {
        return e
    }, M.getDeviceBenchmarkInfo = function() {
        return 50
    }, M.isHarmonyOS = function() {
        return !1
    }, M.showGameRecommendAd = function() {}, M.closeGameRecommendAd = function() {}, M.addDesktop = function() {}, M.isAddDesktop = function() {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(!1), [2]
            })
        }))
    }, M.createWorker = function() {
        return null
    }, M.destroyWorker = function() {}, M.initUserInfo = function(e, t) {}, M.clearUserInfo = function() {}, M.joinDouyinGroup = function() {}, M.getFriendGold = function() {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(e) {
                return [2]
            })
        }))
    }, M.restar = function() {}, M.isSearchEnter = function() {
        return !1
    }, M.getFriendProfile = function(e) {
        e(!1)
    }, M.getApiObject = function() {
        return my
    }, M.adaptSafeArea = function() {
        try {
            var e = __m1.sys.getSafeAreaRect(),
                t = __m1.view.getVisibleSize(),
                n = __m1.screen.windowSize;
            if (n.width / n.height < .5859375 && my.getSystemInfoSync && my.getMenuButtonBoundingClientRect && .1 > Math.abs(e.height - t.height) && .1 > Math.abs(e.width - t.width)) {
                console.log("启动"), __m3.GameApp.Layer.root.getComponent(__m1.SafeArea).destroy();
                var x = my.getSystemInfoSync(),
                    i = my.getMenuButtonBoundingClientRect(),
                    a = i.top ? i.top + 5 : 0;
                console.log("clientRect:", i), console.log("top:", a);
                var o = x.windowHeight ? x.windowHeight : t.height;
                __m1.sys.getSafeAreaRect = function() {
                    var n = new __m1.math.Rect;
                    return n.x = e.x, n.y = e.y, n.width = e.width, n.height = e.height - a / o * t.height * .5, n
                };
                var h = __m3.GameApp.Layer.root.addComponent(__m1.SafeArea);
                h.symmetric = !0, h.updateArea(), __m3.GameApp.Layer.root.children.forEach(function(e, t) {
                    var n = e.getComponent(__m1.Widget);
                    n && n.updateAlignment()
                })
            }
        } catch (e) {
            console.log("adaptSafeArea error", e)
        }
    }, M.GameMiniTrack = function(e, t) {}, e
}()), void 0
