// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './StringUtil';
import * as __m4 from './CfigEnv';
import * as __m5 from './ThinkingData';
import * as __m6 from './MemoryWarningReporter';
import * as __m7 from './common';
import * as __m8 from './events';
import * as __m9 from './platform';
import * as __m10 from './PackageSdk';
import * as __m11 from './user-data';
import * as __m12 from './RewardVideoUtil';
import * as __m13 from './platform-const';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_ByteDancePlatform;
export {
    __exp_ByteDancePlatform as ByteDancePlatform
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "ByteDancePlatform":
            __exp_ByteDancePlatform = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L, E, M;
void 0;
var O = new Map([
    ["dy_zjkx", "yjcqjyvp0sfo3d9chj"],
    ["dy_jnysh", "343u4l0rc5cjb24d32"],
    ["dy_nxsgj", "4wfdbbkisgfdm729tj"],
    ["dy_wzsmf", "3fkkamd6b3mu9aqeu9"],
    ["dy_wlyn", "3jh0kfp232leej7n7k"]
]);
__export("ByteDancePlatform", function() {
    var e, a, N, R, D, B, U, F, G = {
        Egmly: "申请使用您的用户信息，用于游戏中展示。"
    };

    function V() {
        this.systemInfoCache = void 0, this.videoAd = void 0, this.rewardVideoPending = !1, this.uniqueVideoUnitId = "iqgl286chjfpddija4", this.uniqueInterstitiaAdUnitId = "ei2j220e181f5nm5l7", this.isSharing = !1, this.isLoading = !1, this.menuBounding = void 0, this.onHideTime = 0, this.customAd = null, this.customAdMinHeight = 0, this.interstitiaAd = null, this.startLoadDate = new Date, this.justADLoadDate = new Date, this.cloud = null, this.cloud_dev_id = "env-WOXeGhxHMF", this.cloud_prod_id = "env-9CzJIyo31f", this.isLoginEnd = !0, this.retry_num = 3, this.benchmarkLevel = 50, this.worker = null, this.shareList = [], this.dyYlSdk = null
    }
    var j = V.prototype;
    return j.string = function() {
        return __m13.PlatformCode.Bytedance
    }, j.canUse = function(e) {
        return __m7.compareVersion(this.getSystemData().SDKVersion, e) >= 0
    }, j.initSDK = function() {
        this.initByteDanceListener(), this.initCommonSetting(), __m11.userData.is_nw = !0
    }, j.initByteDanceListener = function() {
        var e = {
                SbDkA: function(e, t) {
                    return e === t
                }
            },
            t = this;
        tt.onShow(function(e) {
            var n = Date.now();
            console.log(__m13.LogTag, "on show打开页面", n), __m8.platformEvent.emit({
                onShow: !0,
                isSharing: t.isSharing
            }), __m11.userData.syncLaunchOption(e), t.isSharing
        }), tt.onHide(function() {
            t.onHideTime = Date.now(), console.log(__m13.LogTag, "on hide", t.onHideTime), __m8.platformEvent.emit({
                onHide: !0
            })
        }), tt.onError(function(e) {
            __m2.GameApp.config.game.config.isTest && console.log("onError-----\x3e", e)
        }), __m6.memoryWarningReporter.install(tt, "tt", function() {
            return tt.triggerGC()
        }), tt.onShareAppMessage(function() {
            return {
                templateId: "yjcqjyvp0sfo3d9chj",
                query: "type=default"
            }
        }), tt.onShareMessageResult && tt.onShareMessageResult(function(t) {
            if (console.log("分享点位", t.position), t.info) {
                var n = t.info.image;
                n && "custom" === n.expect && "default" === n.actual && console.log("自定义图片未通过机审，改为展示兜底图, 状态码为", n.code);
                var x = t.info.title;
                x && e.SbDkA("custom", x.expect) && "default" === x.actual && console.log("自定义标题未通过机审，改为展示兜底标题, 状态码为", x.code)
            }
        });
        var n = tt.getUpdateManager();
        n.onCheckForUpdate(function(e) {
            console.log(__m13.LogTag, "update checked, hasUpdate=" + e.hasUpdate)
        }), n.onUpdateFailed(function() {
            console.log(__m13.LogTag, "update failed")
        }), n.onUpdateReady(function() {
            tt.showModal({
                title: "更新提示",
                content: "新版本已经准备好，是否重启小游戏？",
                success: function(e) {
                    e.confirm && n.applyUpdate()
                }
            })
        }), tt.navigateToScene;
        var x = tt.getFileSystemManager();
        x && x.getSavedFileList && x.getSavedFileList({
            success: function(e) {
                console.log("获取文件信息：", e.fileList);
                var t = 0;
                e.fileList.forEach(function(e) {
                    console.log(e.filePath, e.createTime, e.size);
                    var n = e.size / 1048576;
                    console.log("文件大小：", n), t += n
                }), console.log("总大小：", t), t > 100 && t <= 150 ? (console.log("清理缓存"), __m1.assetManager.cacheManager.clearLRU()) : t > 150 && (console.log("清理缓存"), __m2.GameApp.storage.set("isError", !0))
            },
            fail: function(e) {
                console.log("获取失败", e.errMsg)
            }
        })
    }, j.initCommonSetting = function() {
        if (tt.getLaunchOptionsSync && __m11.userData.syncLaunchOption(tt.getLaunchOptionsSync()), this.startLoadDate = new Date, tt.navigateToScene, tt.getSystemInfo) {
            var e = this;
            tt.getSystemInfo({
                success: function(t) {
                    console.log(t);
                    var n = t.deviceScore;
                    if (n) {
                        var x = n.overall;
                        x && (console.log("获取到设备基准信息", x), e.benchmarkLevel = x > 0 ? x < 8 ? 24 : 50 : -1)
                    }
                    console.log("benchmarkLevel", e.benchmarkLevel)
                },
                fail: function(e) {
                    console.log("getSystemInfo 调用失败")
                }
            })
        }
        tt.setKeepScreenOn && tt.setKeepScreenOn({
            keepScreenOn: !0
        })
    }, j.initTDAnalytics = function() {
        __m5.thinkingData.login(__m11.userData.getUUID())
    }, j.bytedanceLogin = function() {
        return new Promise(function(e, t) {
            tt.login({
                force: !0,
                success: function(n) {
                    n && n.code ? (console.log("抖音登陆成功：", n.code), e(n.code)) : (console.warn("抖音登陆失败：empty code"), t({
                        errMsg: "empty code",
                        errno: -1
                    }))
                },
                fail: function(e) {
                    var n = "";
                    null != e && null != e.errMsg && (n = e.errMsg), console.warn("抖音登陆失败：", n), t(e)
                }
            })
        })
    }, j.login = function() {
        var e = this;
        return new Promise(__m0.asyncToGenerator(function(t, x) {
            return n._(this, function(n) {
                return e.bytedanceLogin().then(function(n) {
                    __m11.userData.login(n).then(function(n) {
                        e.initPlatformSDK(), t(null)
                    })["catch"](function(e) {
                        x()
                    })
                })["catch"](function(e) {
                    __m9.platform.trackEvent("error", {
                        type: "login",
                        message: "bytedanceLogin error " + JSON.stringify(e)
                    }), x()
                }), [2]
            })
        }))
    }, j.initPlatformSDK = function() {
        var e = {
                XopSa: "6001"
            },
            t = this;
        return __m4.default.config.operator != __m4.EOperator.Kampfire ? Promise.resolve() : new Promise(function(n) {
            if (t.dyYlSdk) n();
            else {
                var x = String(__m11.userData.getLaunchParam("scene", 0)).slice(-4);
                if ("5001" == x || e.XopSa == x || "6003" == x) console.log("支持自动上报打点"), __m2.GameApp.storage.set("is_support_auto_track", !0);
                else if (__m2.GameApp.storage.getBoolean("is_support_auto_track")) console.log("从前是广告用户，现在支持自动上报打点");
                else {
                    if (!(__m11.userData.basic.prop && __m11.userData.basic.prop.adEnterT && __m11.userData.basic.prop.adEnterT > 0)) return console.log("本地数据不支持自动上报打点"), void n();
                    __m2.GameApp.storage.set("is_support_auto_track", !0), console.log("本地不支持，但是服务器支持自动上报打点")
                }
                try {
                    var i = __m10.getGravitySdk();
                    if (!i) throw Error("当前构建未内置抖音 Gravity SDK");
                    var r = {
                        accessToken: "zBlmxfKwbrtGwu1hb8dhnEdxCZX5OLa6",
                        isChina: !0,
                        clientId: __m11.userData.basic.openId,
                        name: "ge"
                    };
                    console.log("加载引力配置：", r), t.dyYlSdk = new i(r), t.dyYlSdk.setupAndStart(), console.log("抖音引力初始化成功"), t.setGameWxDnSdk()
                } catch (e) {
                    console.error("抖音引力初始化失败：", e)
                }
                n()
            }
        })
    }, j.setGameWxDnSdk = (e = __m0.asyncToGenerator(function() {
        var e, t, x;
        return n._(this, function(n) {
            return e = this, this.dyYlSdk && (t = Number(String(__m2.GameApp.config.game.config.version).replace(/\./g, "")), x = {
                name: __m11.userData.basic.uid + "",
                version: t,
                openid: __m11.userData.basic.openId,
                enable_sync_attribution: !1
            }, console.log("options:", x), this.dyYlSdk.initialize(x).then(function(t) {
                console.log("抖音引力初始化成功initialize success", t), __m11.userData.isNewUser && (console.log("---发起注册---"), e.dyYlSdk.registerEvent())
            })["catch"](function(e) {
                console.error("抖音引力初始化失败，initialize failed", e)
            })), [2]
        })
    }), function() {
        return e.apply(this, arguments)
    }), j.checkSession = function() {
        var e = this;
        return new Promise(function(x, i) {
            var r;
            e.isClound ? tt.checkSession({
                success: function(e) {
                    x(e)
                },
                fail: (r = __m0.asyncToGenerator(function(t) {
                    return n._(this, function(n) {
                        switch (n.label) {
                            case 0:
                                return e.cloud = null, console.error("检测session失败：", t), console.log("重新登录"), [4, e.login()];
                            case 1:
                                return n.sent(), x(t), [2]
                        }
                    })
                }), function(e) {
                    return r.apply(this, arguments)
                })
            }) : e.login().then(function(e) {
                x(e)
            })
        })
    }, j.getStorage = function(e) {
        try {
            return JSON.parse(tt.getStorageSync(e))
        } catch (e) {
            return null
        }
    }, j.setStorage = function(e, t) {
        try {
            tt.setStorageSync(e, JSON.stringify(t))
        } catch (e) {}
    }, j.clearStorage = function() {
        try {
            tt.clearStorageSync()
        } catch (e) {}
    }, j.removeStorage = function(e) {
        try {
            tt.removeStorageSync(e)
        } catch (e) {}
    }, j.preloadVideo = function(e) {
        return !0
    }, j.doWatchAD = (a = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (t = this, x = this.uniqueVideoUnitId, i = __m12.traceRewardVideo(e, function(e, n) {
                            return t.trackEvent(e, n)
                        }, {
                            sdk: "bytedance",
                            unit: x,
                            level: __m11.userData.getLevel(),
                            useTime: (Date.now() - __m11.userData.lvlStartTime) / 1e3
                        }), this.rewardVideoPending) throw i.blocked("request_guard", "request_pending"), __m13.VideoFailCode.REQUEST_PENDING;
                    this.rewardVideoPending = !0, __m12.runAdSideEffect("video start", function() {
                        return __m8.adEvent.emit(__m13.AdEvent.VIDEO)
                    }), n.label = 1;
                case 1:
                    if (n.trys.push([1, 3, 4, 5]), i.stage("create"), this.videoAd || (this.videoAd = tt.createRewardedVideoAd({
                            adUnitId: x
                        })), !(r = this.videoAd)) throw i.fail("create", r, "create_returned_empty"), __m13.VideoFailCode.NO_AD;
                    return [4, __m12.playRewardVideo(r, {
                        trace: i,
                        showLoading: function() {
                            !1 !== e.showLoading && t.showLoading()
                        },
                        hideLoading: function() {
                            !1 !== e.showLoading && t.hideLoading()
                        },
                        onShow: function() {
                            __m12.runAdSideEffect("release ad display block", e.onShown), t.justADLoadDate = new Date
                        },
                        onComplete: function() {
                            __m12.runAdSideEffect("video reward", function() {
                                return __m8.adEvent.emit(__m13.AdEvent.VIDEO_SUC)
                            })
                        },
                        onError: function(e) {
                            console.warn("[RewardVideo] Douyin error", e), t.videoAd === r && (t.videoAd = null), __m12.runAdSideEffect("destroy ad", function() {
                                return r.destroy()
                            })
                        }
                    })];
                case 2:
                    return n.sent(), [3, 5];
                case 3:
                    throw (a = n.sent()) === __m13.VideoFailCode.CANCELED ? i.result("canceled") : i.failCurrent(a), a;
                case 4:
                    return this.rewardVideoPending = !1, __m12.runAdSideEffect("video end", function() {
                        return __m8.adEvent.emit(__m13.AdEvent.VIDEO_END)
                    }), [7];
                case 5:
                    return [2]
            }
        })
    }), function(e) {
        return a.apply(this, arguments)
    }), j.doShare = function(e) {
        return null
    }, j.getSystemData = function() {
        if (null == this.systemInfoCache) try {
            this.systemInfoCache = tt.getSystemInfoSync(), __m3.StringUtil.IsEmpty(this.systemInfoCache.appName) && (this.systemInfoCache.appName = "Douyin"), __m3.StringUtil.IsEmpty(this.systemInfoCache.version) && (this.systemInfoCache.version = "1.0.0"), __m3.StringUtil.IsEmpty(this.systemInfoCache.SDKVersion) && (this.systemInfoCache.SDKVersion = "1.0.0"), __m3.StringUtil.IsEmpty(this.systemInfoCache.model) && (this.systemInfoCache.model = "unknown")
        } catch (e) {
            return __m13.DefaultSystemInfo.appName = "Douyin", __m13.DefaultSystemInfo
        }
        return this.systemInfoCache
    }, j.vibrate = function(e) {
        e == __m13.VibrateType.SHORT ? tt.vibrateShort({
            success: function(e) {},
            fail: function(e) {}
        }) : e == __m13.VibrateType.LONG && tt.vibrateLong({
            success: function(e) {},
            fail: function(e) {}
        })
    }, j.refreshGame = function() {
        tt.exitMiniProgram({})
    }, j.showLoading = function() {
        this.canUse("1.0.0") && (this.isLoading = !0, tt.showLoading({
            title: "加载中",
            mask: !0
        }))
    }, j.hideLoading = function() {
        this.canUse("1.0.0") && this.isLoading && (tt.hideLoading({}), this.isLoading = !1)
    }, j.showModal = function(e) {
        return new Promise(function(t) {
            tt.showModal(__m0.extends({}, e, {
                success: function(e) {
                    e.confirm ? t(!0) : e.cancel && t(!1)
                },
                fail: function(e) {
                    t(!1)
                }
            }))
        })
    }, j.log = function(e) {}, j.getMenuBounding = function() {
        if (null == this.menuBounding)
            if (this.canUse("2.1.0")) {
                var e = tt.getMenuButtonLayout(),
                    t = this.getSystemData(),
                    n = __m1.screen.windowSize,
                    x = n.width / t.screenWidth,
                    i = n.height / t.screenHeight;
                this.menuBounding = __m1.rect(e.left * x, e.top * i, e.width * x, e.height * i)
            } else this.menuBounding = new __m1.Rect(650, 0, 100, 50);
        return this.menuBounding
    }, j.createShareImage = (N = __m0.asyncToGenerator(function(e, t) {
        return n._(this, function(e) {
            return [2, new Promise(function(e) {
                e(null)
            })]
        })
    }), function(e, t) {
        return N.apply(this, arguments)
    }), j.preloadInterstitialAD = function(e) {}, j.showInterstitialAD = (R = __m0.asyncToGenerator(function(e) {
        return n._(this, function(e) {
            return [2]
        })
    }), function(e) {
        return R.apply(this, arguments)
    }), j.getSubscribeCnt = (D = __m0.asyncToGenerator(function(e) {
        return n._(this, function(e) {
            return [2, 0]
        })
    }), function(e) {
        return D.apply(this, arguments)
    }), j.subscribe = (B = __m0.asyncToGenerator(function(e) {
        return n._(this, function(e) {
            throw Error("Method not implemented.")
        })
    }), function(e) {
        return B.apply(this, arguments)
    }), j.startVideoRecord = function() {}, j.pauseVideoRecord = function() {}, j.resumeVideoRecord = function() {}, j.stopVideoRecord = function() {}, j.hasVideoRecord = function() {
        return !1
    }, j.shareVideoRecord = function() {}, j.addShortcut = function() {}, j.postMessage = function(e, t) {
        tt.getOpenDataContext().postMessage({
            event: e,
            value: t
        })
    }, j.setUserCloudStorage = function(e) {
        var t = e.key;
        delete e.key, console.log("上传数据:", JSON.stringify(__m0.extends({}, e))), tt.setUserCloudStorage({
            KVDataList: [{
                key: t,
                value: JSON.stringify({
                    ttgame: {
                        score: e.win,
                        update_time: e.time
                    },
                    progress: 10
                })
            }],
            success: function(e) {
                console.log("调用成功"), console.log(e.errMsg)
            },
            fail: function(e) {
                console.log("调用失败")
            },
            complete: function(e) {
                console.log("调用完成")
            }
        })
    }, j.trackUserSet = function(e) {
        __m5.thinkingData.userSet(e)
    }, j.trackUserSetOnce = function(e) {
        __m5.thinkingData.userSetOnce(e)
    }, j.trackEvent = function(e, t) {
        __m5.thinkingData.track(e, t)
    }, j.shareFromHome = function() {
        var e = O.get(__m4.default.config.projectName);
        return e ? this.openCardShare("type=game&source=main", e) : Promise.resolve("failed")
    }, j.shareForReward = function(e, t) {
        var n = this.getAllDefaultShareTemplate(),
            x = n[Math.floor(Math.random() * n.length)],
            i = "type=game&source=ad_fallback&video_source=" + encodeURIComponent(e) + "&item=" + encodeURIComponent(t);
        return this.openCardShare(i, null == x ? void 0 : x.templateId)
    }, j.openCardShare = function(e, t) {
        var n = this;
        return this.isSharing ? Promise.resolve("failed") : (this.isSharing = !0, new Promise(function(i) {
            var r = !1,
                a = function(e) {
                    r || (r = !0, n.isSharing = !1, __m12.runAdSideEffect("share end", function() {
                        return __m8.adEvent.emit(__m13.AdEvent.SHARE_END)
                    }), i(e))
                };
            try {
                __m12.runAdSideEffect("share start", function() {
                    return __m8.adEvent.emit(__m13.AdEvent.SHARE)
                }), tt.shareAppMessage(__m0.extends({}, t ? {
                    templateId: t
                } : {}, {
                    query: e,
                    success: function() {
                        return a("shared")
                    },
                    fail: function(e) {
                        var t, n = 10502 === Number(null == e ? void 0 : e.errNo) || /cancel/i.test(null != (t = null == e ? void 0 : e.errMsg) ? t : "");
                        a(n ? "canceled" : "failed")
                    }
                }))
            } catch (e) {
                console.error("[Share] Douyin share failed", e), a("failed")
            }
        }))
    }, j.share = function(e, t, n, i, r) {
        console.log("bytedance share", e, t);
        var a = ["288db1jgcemg3i34p4", "e41cbe4k61c0cj3ee8", "j633dlpns6d1lwqk8v", "31ma9272e68e92qo0q"];
        "miniGame2battle" == i && (a = ["3d85b22o9ng8oenb9j", "12mkjj20d25l251v56", "142k5fr1iwj13hjc3j", "1bammrtkatq1hf9ha7", "af04j0h62lhl31tw34"]);
        var o = a[Math.floor(Math.random() * a.length)],
            c = null;
        if ("miniGame2battle" == i) {
            var u = this.getAllPKShareTemplate();
            if (console.log("获取所有的PK分享模板", u), u.length > 0) {
                var f = u[Math.floor(Math.random() * u.length)];
                f && (o = f.templateId, c = f)
            }
        } else if ("hzcgTeamInvitation" == i) {
            var l = this.getAllTeamShareTemplate();
            if (console.log("获取所有的组队分享模板", l), l.length > 0) {
                var d = l[Math.floor(Math.random() * l.length)];
                d && (o = d.templateId, c = d)
            }
        } else {
            var h = this.getAllDefaultShareTemplate();
            if (console.log("获取所有的默认分享模板", h), h.length > 0) {
                var b = h[Math.floor(Math.random() * h.length)];
                b && (o = b.templateId, c = b)
            }
        }
        return o || (o = "288db1jgcemg3i34p4"), console.log("shareTitle", e), console.log("shareimageUrl", t), console.log("templateId:", o), console.log("share_temp:", c), new Promise(function(e) {
            var t = __m0.extends({}, r, {
                templateId: o,
                query: n,
                success: function(t) {
                    console.log("分享成功" + JSON.stringify(t)), e(!0)
                },
                fail: function(t) {
                    console.log("分享失败" + JSON.stringify(t)), e(!1)
                },
                complete: function(e) {
                    if (console.log("shareAppMessage result", JSON.stringify(e)), e.info) {
                        var t = e.info.image;
                        t && "custom" === t.expect && "default" === t.actual && console.log("自定义图片未通过机审，改为展示兜底图, 状态码为", t.code);
                        var n = e.info.title;
                        n && "custom" === n.expect && "default" === n.actual && console.log("自定义标题未通过机审，改为展示兜底标题, 状态码为", n.code)
                    }
                }
            });
            tt.canIUse("shareAppMessage.object.cardImageUrl") && c && (t.title = c.title, t.cardImageUrl = c.imageUrl), console.log("分享参数", t), tt.shareAppMessage(t)
        })
    }, j.navigateToMiniProgram = function(e) {
        return null
    }, j.getCustomAd = function(e) {
        (0, e.callback)({
            customAd: null,
            customAdMinHeight: 0
        })
    }, j.showInterAd = function(e, t) {
        if (console.log("尝试插屏---"), "Douyin" != this.getSystemData().appName && "douyin_lite" != this.getSystemData().appName) return console.log("不是抖音，不播插屏"), void(t && t());
        if (!tt.createInterstitialAd) return console.log("抖音插屏广告组件不存在"), void(t && t());
        var n = this.getSubTime(new Date, this.startLoadDate);
        return n < 30 ? (console.log("进游戏小于30秒,不播插屏"), void(t && t())) : 60 > this.getSubTime(new Date, this.justADLoadDate) && n > 60 ? (console.log("看完视频或者插屏广告小于60秒,不播插屏"), void(t && t())) : void this.showInterAd2(e, t)
    }, j.showInterAd2 = function(e, t) {
        var n = this;
        console.log("开始插屏广告");
        var x = !1;
        setTimeout(function() {
            !x && t && (t && t(), t = null, console.log("插屏广告超时"), n.intersitiaAdDestroy())
        }, 3e3), this.getInsertAdInstance(e, t), this.interstitiaAd.load().then(function() {
            console.log("插屏广告加载成功"), n.interstitiaAd ? (console.log("插屏广告展示"), n.interstitiaAd.show().then(function() {
                console.log("插屏广告展示成功"), n.justADLoadDate = new Date, n.trackEvent("interstitial", {
                    step: "complete",
                    type: e
                }), x = !0
            })["catch"](function(e) {
                console.log("插屏广告失败" + e), n.intersitiaAdDestroy(), console.log(e), x = !0, t && t()
            })) : (console.log("插屏广告展示失败"), n.intersitiaAdDestroy(), x = !0, t && t())
        })["catch"](function(e) {
            console.log("插屏广告失败" + e), n.intersitiaAdDestroy(), console.log(e), x = !0, t && t()
        })
    }, j.getInsertAdInstance = function(e, t) {
        var n = this;
        this.intersitiaAdDestroy(), this.interstitiaAd = tt.createInterstitialAd({
            adUnitId: this.uniqueInterstitiaAdUnitId
        }), this.interstitiaAd.onError(function(e) {
            var x = e.errCode,
                i = e.errMsg;
            console.log("插屏广告¬监听到错误", x, i), n.intersitiaAdDestroy(), t && t(), t = null
        }), this.interstitiaAd.onClose(function() {
            console.log("插屏广告关闭"), n.intersitiaAdDestroy(), n.trackEvent("interstitial", {
                step: "display",
                type: e
            }), t && t(), t = null
        })
    }, j.intersitiaAdDestroy = function() {
        null != this.interstitiaAd && (this.interstitiaAd.destroy(), this.interstitiaAd = null)
    }, j.getSubTime = function(e, t) {
        return (e.getTime() - t.getTime()) / 1e3
    }, j.cloudAdd = function(e, x) {
        var i = this;
        return new Promise(__m0.asyncToGenerator(function(t, r) {
            var a, o;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        return n.trys.push([0, 4, , 5]), [4, i.checkSession()];
                    case 1:
                        if (n.sent(), !i.cloud) return [2, void t(null)];
                        return console.log("添加云数据key：", e), console.log("添加云数据value：", x), [4, i.cloud.database()];
                    case 2:
                        return [4, n.sent().collection(e).add(x)];
                    case 3:
                        return console.log("存储结果：", a = n.sent()), t(a), [3, 5];
                    case 4:
                        return o = n.sent(), i.cloud = null, t(null), console.error("添加云数据失败：", o), [3, 5];
                    case 5:
                        return [2]
                }
            })
        }))
    }, j.cloudUpdate = function(e, x) {
        var i = this;
        return new Promise(__m0.asyncToGenerator(function(t, r) {
            var a, o;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        return n.trys.push([0, 4, , 5]), [4, i.checkSession()];
                    case 1:
                        if (n.sent(), !i.cloud) return [2, void t(null)];
                        return console.log("更新云数据key：", e), console.log("更新云数据value：", x), [4, i.cloud.database()];
                    case 2:
                        return [4, n.sent().collection(e).update(x)];
                    case 3:
                        return a = n.sent(), console.log("更新结果：", a), t(a), [3, 5];
                    case 4:
                        return o = n.sent(), i.cloud = null, t(null), console.error("云服务更新数据失败：", o), [3, 5];
                    case 5:
                        return [2]
                }
            })
        }))
    }, j.cloudGet = function(e) {
        var x = this;
        return new Promise(__m0.asyncToGenerator(function(t, i) {
            var r, a, o;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        return n.trys.push([0, 4, , 5]), [4, x.checkSession()];
                    case 1:
                        if (n.sent(), !x.cloud) return [2, void t(null)];
                        return console.log("获取云数据：", e), [4, x.cloud.database()];
                    case 2:
                        return [4, n.sent().collection(e).get()];
                    case 3:
                        return r = n.sent(), a = null, r.data && r.data.length && (a = JSON.stringify(r.data[0])), console.log("获取结果：", r), t(a), [3, 5];
                    case 4:
                        return o = n.sent(), x.cloud = null, t(null), console.error("云服务获取数据失败：", o), [3, 5];
                    case 5:
                        return [2]
                }
            })
        }))
    }, j.cloudRemove = function(e) {
        var x = this;
        return new Promise(__m0.asyncToGenerator(function(t, i) {
            var r, a;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        return n.trys.push([0, 4, , 5]), [4, x.checkSession()];
                    case 1:
                        if (n.sent(), !x.cloud) return [2, void t(null)];
                        return console.log("删除云数据：", e), [4, x.cloud.database()];
                    case 2:
                        return [4, n.sent().collection(e).where({
                            uuid: __m11.userData.getUUID()
                        }).remove()];
                    case 3:
                        return r = n.sent(), console.log("删除结果：", r), t(null), [3, 5];
                    case 4:
                        return a = n.sent(), x.cloud = null, t(null), console.error("云服务删除数据失败：", a), [3, 5];
                    case 5:
                        return [2]
                }
            })
        }))
    }, j.isClound = function() {
        return !1
    }, j.restartMiniProgramSync = function() {
        var e = this;
        try {
            tt.showModal({
                title: "友情提示",
                content: "网络原因，加载游戏错误，可调整网络后重启小游戏",
                success: function(t) {
                    t.confirm && (__m11.userData.isError ? (e.showLoading(), __m1.assetManager.cacheManager.clearCache(), setTimeout(function() {
                        e.hideLoading(), tt.restartMiniProgramSync()
                    }, 1e3)) : tt.restartMiniProgramSync())
                }
            }), __m11.userData.isError && __m2.GameApp.storage.set("isError", !0)
        } catch (e) {
            __m9.platform.trackEvent("error", {
                type: "restar",
                message: "restartMiniProgramSync调用失败 " + e
            }), console.error("restartMiniProgramSync调用失败", e)
        }
    }, j.isDyDirectPlay = function() {
        var e, t, n, x = null == tt.getLaunchOptionsSync ? void 0 : tt.getLaunchOptionsSync();
        if ("3041" !== String(null != (e = null == x ? void 0 : x.scene) ? e : "").slice(-4)) return null;
        var i = null != (t = null == x ? void 0 : x.query) ? t : {},
            r = String(null != (n = i.feed_game_channel) ? n : "");
        return "1" !== r && "2" !== r ? null : {
            type: Number(r),
            scene: i.feed_game_scene,
            content_id: i.feed_game_content_id
        }
    }, j.reportDyDirectPlayReady = function() {
        null == tt.reportScene || tt.reportScene({
            sceneId: 7001
        })
    }, j.clearMemory = function() {
        tt.triggerGC && tt.triggerGC()
    }, j.itsYou = function() {
        return !0
    }, j.especiallyDispose = function(e) {
        return e
    }, j.getDeviceBenchmarkInfo = function() {
        return this.benchmarkLevel <= 0 ? 50 : this.benchmarkLevel
    }, j.isHarmonyOS = function() {
        return !1
    }, j.showGameRecommendAd = function() {}, j.closeGameRecommendAd = function() {}, j.addDesktop = function(e) {
        tt.addShortcut ? tt.addShortcut({
            success: function() {
                console.log("添加桌面成功"), e && e()
            },
            fail: function(e) {
                console.log("添加桌面失败", e), __m2.GameApp.Layer.toast("添加桌面失败")
            }
        }) : __m2.GameApp.Layer.toast("添加桌面失败，当前抖音版本不支持")
    }, j.isAddDesktop = function() {
        return new Promise(__m0.asyncToGenerator(function(e, t) {
            return n._(this, function(t) {
                return e(!1), [2]
            })
        }))
    }, j.createWorker = function(e) {
        return this.destroyWorker(), this.worker = tt.createWorker(e), this.worker
    }, j.destroyWorker = function() {
        this.worker && (this.worker.terminate(), this.worker = null)
    }, j.initUserInfo = function(e, t) {}, j.clearUserInfo = function() {}, j.getPlatformUserInfo = function() {}, j.getUserProfile = function(e, t) {
        var n = this;
        tt.canIUse("getUserInfo") ? tt.getUserProfile ? tt.getUserProfile({
            desc: "用于展示排行榜昵称与头像",
            success: function(t) {
                console.log("getUserProfile 调用成功", t.userInfo), e(t.userInfo)
            },
            fail: function(e) {
                console.log("getUserProfile 调用失败", e), t()
            }
        }) : tt.getSetting({
            success: function(x) {
                console.log("getSetting 调用成功", x), x.authSetting["scope.userInfo"] ? n.getUserInfo(e, t) : !1 === x.authSetting["scope.userInfo"] ? n.showRefuseTip(e, t) : n.getUserInfo(e, t)
            },
            fail: function() {
                console.log("getSetting 调用失败"), t()
            }
        }) : (console.log("基础库版本不支持 getUserInfo"), t())
    }, j.showRefuseTip = (U = __m0.asyncToGenerator(function(e, t) {
        var x;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return x = this, [4, this.showModal({
                        title: "友情提示",
                        content: G.Egmly,
                        confirmText: "允许",
                        cancelText: "拒绝"
                    })];
                case 1:
                    return n.sent() ? (console.log("showRefuseTip 用户选择允许"), tt.openSetting({
                        success: function(n) {
                            console.log("openSetting 调用成功", n), x.getUserInfo(e, t)
                        },
                        fail: function() {
                            console.log("openSetting 调用失败"), t()
                        }
                    })) : (console.log("showRefuseTip 用户拒绝"), t()), [2]
            }
        })
    }), function(e, t) {
        return U.apply(this, arguments)
    }), j.getUserInfo = function(e, t) {
        tt.getUserInfo({
            success: function(t) {
                console.log("getUserInfo 调用成功", t.userInfo), e(t.userInfo)
            },
            fail: function(e) {
                console.log("getUserInfo 调用失败", e), t()
            }
        })
    }, j.joinDouyinGroup = function() {}, j.getFriendGold = function() {
        return new Promise(function(e, t) {
            __m11.userData.basic.envConf.is_show_task_share && tt.getIncentiveTaskShareInfo && tt.getIncentiveTaskShareInfo({
                shareApiType: 1,
                success: function(t) {
                    console.log("获取激励信息成功", t), console.log("激励文案为", t.data.reward_info.reward_text), e(t.data.reward_info.reward_text)
                },
                fail: function(e) {
                    console.error("获取激励信息失败", e)
                }
            })
        })
    }, j.restar = function() {
        tt.restartMiniProgramSync()
    }, j.isSearchEnter = function() {
        var e = __m11.userData.getLaunchParam("scene", 0);
        return "023023" == e || "103023" == e || "022001" == e || "102001" == e
    }, j.getFriendProfile = function(e) {
        var t = this;
        tt.getSetting({
            success: function(n) {
                (console.log("getFriendProfile...1.....", n), n.authSetting["scope.userInfo"]) ? e(!0): 0 == n.authSetting["scope.userInfo"] ? t.showFriendRefuseTip(e, "申请使用您的抖音好友信息，展示好友排名。", "scope.userInfo") : tt.authorize({
                    scope: "scope.userInfo",
                    success: function() {
                        e(!0)
                    },
                    fail: function(t) {
                        console.log(t), e(!1)
                    }
                })
            }
        })
    }, j.showFriendRefuseTip = (F = __m0.asyncToGenerator(function(e, t, x) {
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
                    return n.sent() ? tt.openSetting({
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
        return F.apply(this, arguments)
    }), j.requestShareList = function() {
        var e = this,
            t = {
                platform: this.string()
            };
        __m2.GameApp.http.get("game/res/share_config", function(t) {
            if (console.log("请求分享列表成功", t), t.isSucc) {
                var n = t.res.data;
                n && (console.log("分享列表", n), e.shareList = n, e.shareList.forEach(function(e) {
                    e.imageUrl = "https://res.kampfiregames.cn" + e.imageUrl
                }))
            }
        }, t)
    }, j.getAllDefaultShareTemplate = function() {
        for (var e, t = [], n = __m0.createForOfIteratorHelperLoose(this.shareList); !(e = n()).done;) {
            var x = e.value;
            "default" == x.type && t.push(x)
        }
        return t
    }, j.getAllPKShareTemplate = function() {
        for (var e, t = [], n = __m0.createForOfIteratorHelperLoose(this.shareList); !(e = n()).done;) {
            var x = e.value;
            "pk" == x.type && t.push(x)
        }
        return t
    }, j.getAllTeamShareTemplate = function() {
        for (var e, t = [], n = __m0.createForOfIteratorHelperLoose(this.shareList); !(e = n()).done;) {
            var x = e.value;
            "team" == x.type && t.push(x)
        }
        return t
    }, j.getApiObject = function() {
        return tt
    }, j.adaptSafeArea = function() {}, j.GameMiniTrack = function(e, t) {}, j.navigateToScene = function(e, t) {
        e = e || "sidebar", tt.navigateToScene({
            scene: e,
            success: function(e) {
                t(!0)
            },
            fail: function(e) {
                console.log("navigate to scene fail: ", e), t(!1)
            }
        })
    }, j.isFromSidebar = function() {
        var e = tt.getLaunchOptionsSync();
        return "homepage" === (null == e ? void 0 : e.launch_from) && "sidebar_card" === (null == e ? void 0 : e.location)
    }, __m0.createClass(V, [{
        key: "canShareFromHome",
        get: function() {
            return O.has(__m4.default.config.projectName)
        }
    }]), V
}()), void 0
