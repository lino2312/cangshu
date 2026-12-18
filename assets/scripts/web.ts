// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './ThinkingData';
import * as __m3 from './GameApp';
import * as __m4 from './platform-const';
import * as __m5 from './user-data';
import * as __m6 from './common';
import * as __m7 from './EncryptUtil';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_WebPlatform;
export {
    __exp_WebPlatform as WebPlatform
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "WebPlatform":
            __exp_WebPlatform = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p;
if (void 0, __export("WebPlatform", function() {
        function e() {
            this.menuBounding = void 0, this.allTrueList = ["U2FsdGVkX18bbq4mN/NIB2g6aPix8MmXu9t6ghs/AmZxcCeQDKJkZGNCkaVx4oyF", "U2FsdGVkX18UeZKgDBpSpRCNc5hpJHBalZFUAPBZXk4=", "U2FsdGVkX19YEWDfcNqH9SuHLj6D4FxhQ30AKDXbnDhRALrEWfwXfLYb+Wk79gke"], this.currentTrue = "", this.game_data = "U2FsdGVkX1/iGSEO+1svpBEaINA3Z2u2y7YVqFDHa2k=", this.shareList = [], this.worker = null, this.DEFAULT_CHARSET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789"
        }
        var x, m, g, y, _, S, w, k, T, I = e.prototype;
        return I.string = function() {
            return __m4.PlatformCode.Web
        }, I.initSDK = function() {
            console.log("webPlatform does not support sdk"), "undefined" != typeof URLSearchParams && "undefined" != typeof location && new URLSearchParams(location.search).forEach(function(e, t) {}), this.initListener(), this.currentTrue = window.listtrue
        }, I.initListener = function() {
            __m1.game.on(__m1.Game.EVENT_HIDE, function() {
                console.log("game.on(Game.EVENT_HIDE)")
            }), __m1.game.on(__m1.Game.EVENT_SHOW, function() {
                console.log("game.on(Game.EVENT_SHOW)")
            })
        }, x = __m0.asyncToGenerator(function() {
            return n._(this, function(e) {
                return [2, new Promise(true ? __m0.asyncToGenerator(function(e, t) {
                    var x;
                    return n._(this, function(n) {
                        return (x = __m3.GameApp.storage.get("web_uid")) || (x = __m6.generateUUID(), __m3.GameApp.storage.set("web_uid", x)), __m5.userData.login(x, !0).then(function(t) {
                            e(null)
                        })["catch"](function(e) {
                            t(e)
                        }), [2]
                    })
                }) : __m0.asyncToGenerator(function(e, t) {
                    return n._(this, function(e) {
                        return t(null), [2]
                    })
                }))]
            })
        }), I.login = function() {
            return x.apply(this, arguments)
        }, I.initTDAnalytics = function() {
            __m2.thinkingData.login(__m5.userData.getUUID())
        }, I.getStorage = function(e) {
            try {
                var t = __m1.sys.localStorage.getItem(e);
                return null == t || "" == t ? null : JSON.parse(t)
            } catch (e) {
                return null
            }
        }, I.setStorage = function(e, t) {
            __m1.sys.localStorage.setItem(e, JSON.stringify(t)), t || this.trackEvent("error", {
                type: "setStorage",
                message: "value error:" + t,
                item: e
            })
        }, I.clearStorage = function() {
            __m1.sys.localStorage.clear()
        }, I.removeStorage = function(e) {
            __m1.sys.localStorage.removeItem(e)
        }, I.preloadVideo = function(e) {
            return !0
        }, I.doWatchAD = (m = __m0.asyncToGenerator(function() {
            return n._(this, function(e) {
                return [2]
            })
        }), function() {
            return m.apply(this, arguments)
        }), I.doShare = (g = __m0.asyncToGenerator(function() {
            return n._(this, function(e) {
                return [2]
            })
        }), function() {
            return g.apply(this, arguments)
        }), I.getSystemData = function() {
            return __m4.DefaultSystemInfo
        }, I.vibrate = function(e) {}, I.refreshGame = function() {
            "undefined" != typeof location && location.reload ? location.reload() : __m1.game.restart()
        }, I.showLoading = function() {
            __m3.GameApp.Layer.waitOpen("正在准备激励视频")
        }, I.hideLoading = function() {
            __m3.GameApp.Layer.waitClose()
        }, I.showModal = (y = __m0.asyncToGenerator(function(e) {
            return n._(this, function(t) {
                switch (t.label) {
                    case 0:
                        return e.content ? __m3.GameApp.Layer.toast(e.content) : __m3.GameApp.Layer.toast("网络错误，请重启游戏或稍后再试"), console.error("showModal", e), [4, __m6.sleep(3e3)];
                    case 1:
                        return [2, (t.sent(), !0)]
                }
            })
        }), function(e) {
            return y.apply(this, arguments)
        }), I.log = function(e) {
            for (var t, n = arguments.length, x = Array(n > 1 ? n - 1 : 0), i = 1; i < n; i++) x[i - 1] = arguments[i];
            (t = console).log.apply(t, [__m4.LogTag, e].concat(x))
        }, I.getMenuBounding = function() {
            return null == this.menuBounding && (this.menuBounding = new __m1.Rect(650, 0, 100, 50)), this.menuBounding
        }, I.createShareImage = (_ = __m0.asyncToGenerator(function() {
            return n._(this, function(e) {
                return [2, ""]
            })
        }), function() {
            return _.apply(this, arguments)
        }), I.preloadInterstitialAD = function(e) {
            console.log("preload inter ad", e)
        }, S = __m0.asyncToGenerator(function(e) {
            return n._(this, function(t) {
                return console.log("show inter ad", e.adUnit), [2]
            })
        }), I.showInterstitialAD = function(e) {
            return S.apply(this, arguments)
        }, I.getSubscribeCnt = (w = __m0.asyncToGenerator(function(e) {
            return n._(this, function(e) {
                return [2, 0]
            })
        }), function(e) {
            return w.apply(this, arguments)
        }), I.subscribe = (k = __m0.asyncToGenerator(function(e) {
            var t, x, i, r, a, o = arguments;
            return n._(this, function(n) {
                for (x = Array((t = o.length) > 1 ? t - 1 : 0), i = 1; i < t; i++) x[i - 1] = o[i];
                return r = [e].concat(x), a = {}, [2, (r.forEach(function(e) {
                    a[e] = !0
                }), a)]
            })
        }), function(e) {
            return k.apply(this, arguments)
        }), I.startVideoRecord = function() {}, I.pauseVideoRecord = function() {}, I.resumeVideoRecord = function() {}, I.stopVideoRecord = function() {}, I.hasVideoRecord = function() {
            return !0
        }, I.shareVideoRecord = function() {}, I.addShortcut = function() {}, I.getUserProfile = function(e, t) {
            console.log("web not have getUserProfile"), t && t()
        }, I.postMessage = function(e, t) {
            console.log("PostMessage....", e, t)
        }, I.setUserCloudStorage = function(e) {}, I.logAnalytics = function(e, t) {
            try {
                var n, x = new Date,
                    i = [x.getHours(), x.getMinutes(), x.getSeconds()].map(function(e) {
                        return String(e).padStart(2, "0")
                    }).join(":") + "." + String(x.getMilliseconds()).padStart(3, "0"),
                    r = JSON.parse(null != (n = JSON.stringify(t)) ? n : "null");
                console.log("[WebPlatform] [" + i + "] " + e + " params:", r)
            } catch (e) {}
        }, I.trackLogin = function() {
            this.logAnalytics("trackLogin", {
                supported: !1
            })
        }, I.trackUserSet = function(e) {
            __m2.thinkingData.userSet(e)
        }, I.trackUserSetOnce = function(e) {
            __m2.thinkingData.userSetOnce(e)
        }, I.trackEvent = function(e, t) {
            __m2.thinkingData.track(e, t)
        }, I.share = function(e, t, n, x) {
            return console.log("share title:", e, " imageUrl:", t, " query:", n, " videoSource:", x), new Promise(function(e) {
                e(!0)
            })
        }, I.navigateToMiniProgram = function(e, t) {
            return console.log("navigateToMiniProgram", e, t), new Promise(function(e) {
                e(!0)
            })
        }, I.getCustomAd = function(e) {
            return null
        }, I.createInterstitialAd = function(e, t) {
            t && t()
        }, I.showInterAd = function(e, t) {
            t && t()
        }, I.isClound = function() {
            return !1
        }, I.cloudAdd = function(e, x) {
            return new Promise(__m0.asyncToGenerator(function(e, t) {
                return n._(this, function(t) {
                    return e(null), [2]
                })
            }))
        }, I.cloudUpdate = function(e, x) {
            return new Promise(__m0.asyncToGenerator(function(e, t) {
                return n._(this, function(t) {
                    return e(null), [2]
                })
            }))
        }, I.cloudGet = function(e) {
            return new Promise(__m0.asyncToGenerator(function(e, t) {
                return n._(this, function(t) {
                    return e(null), [2]
                })
            }))
        }, I.cloudRemove = function(e) {
            return new Promise(__m0.asyncToGenerator(function(e, t) {
                return n._(this, function(t) {
                    return e(null), [2]
                })
            }))
        }, I.restartMiniProgramSync = function() {}, I.clearMemory = function() {}, I.itsYou = function() {
            var e = this;
            return !!__m3.GameApp.config.game.config.isTest || !!this.currentTrue && !(!this.allTrueList.map(function(t) {
                return __m7.EncryptUtil.decryptData(e.game_data + __m3.GameApp.config.game.config.localDataKey, t)
            }).includes(this.currentTrue) || !__m3.GameApp.config.game.config.noAds)
        }, I.especiallyDispose = function(e) {
            return e
        }, I.getDeviceBenchmarkInfo = function() {
            return 50
        }, I.isHarmonyOS = function() {
            return !1
        }, I.showGameRecommendAd = function() {}, I.closeGameRecommendAd = function() {}, I.addDesktop = function() {}, I.isAddDesktop = function() {
            return new Promise(__m0.asyncToGenerator(function(e, t) {
                return n._(this, function(t) {
                    return e(!1), [2]
                })
            }))
        }, I.createWorker = function(e) {
            return this.destroyWorker(), this.worker = new Worker(e), this.worker
        }, I.destroyWorker = function() {
            this.worker && (this.worker.terminate(), this.worker = null)
        }, I.initUserInfo = function(e, t) {}, I.clearUserInfo = function() {}, I.joinDouyinGroup = function() {}, I.getFriendGold = function() {
            return new Promise(__m0.asyncToGenerator(function(e, t) {
                return n._(this, function(e) {
                    return [2]
                })
            }))
        }, I.restar = function() {}, I.isSearchEnter = function() {
            return !1
        }, I.getFriendProfile = function(e) {
            e(!1)
        }, I.requestShareList = function() {
            var e = this;
            __m3.GameApp.http.get("game/res/share_config", function(t) {
                if (console.log("请求分享列表成功", t), t.isSucc) {
                    var n = t.res.data;
                    n && (console.log("分享列表", n), e.shareList = n)
                }
            }, {
                platform: "wechat"
            })
        }, I.getApiObject = function() {
            return null
        }, I.adaptSafeArea = function() {}, I.GameMiniTrack = function(e, t) {}, I.copyToClipboard = (T = __m0.asyncToGenerator(function(e) {
            var t, x, i;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        if (!(navigator.clipboard && navigator.clipboard.writeText)) return [3, 4];
                        n.label = 1;
                    case 1:
                        return n.trys.push([1, 3, , 4]), [4, navigator.clipboard.writeText(e)];
                    case 2:
                        return [2, (n.sent(), console.log("复制成功:", e), !0)];
                    case 3:
                        return t = n.sent(), console.warn("Clipboard API 复制失败，尝试使用 execCommand:", t), [3, 4];
                    case 4:
                        try {
                            return (x = document.createElement("textarea")).value = e, x.style.position = "fixed", x.style.left = "-9999px", document.body.appendChild(x), x.focus(), x.select(), i = document.execCommand("copy"), [2, (document.body.removeChild(x), i ? (console.log("复制成功:", e), !0) : (console.error("复制失败（execCommand 返回 false）"), !1))]
                        } catch (e) {
                            return [2, (console.error("复制失败:", e), !1)]
                        }
                }
            })
        }), function(e) {
            return T.apply(this, arguments)
        }), I.fnv1a32 = function(e) {
            for (var t = 0x811c9dc5, n = 0; n < e.length; n++) t ^= e.charCodeAt(n), t = Math.imul(t, 0x1000193) >>> 0;
            return t >>> 0
        }, I.mulberry32 = function(e) {
            var t = e >>> 0;
            return function() {
                var e = Math.imul((t = t + 0x6d2b79f5 >>> 0) ^ t >>> 15, 1 | t);
                return ((e = e + Math.imul(e ^ e >>> 7, 61 | e) ^ e) >>> 0 >>> 0) / 0x100000000
            }
        }, I.formatDateYYYYMMDD = function(e) {
            return "" + e.getFullYear() + (e.getMonth() + 1).toString().padStart(2, "0") + e.getDate().toString().padStart(2, "0")
        }, I.generateDailyPasswordSync = function(e, t, n, x) {
            if (void 0 === e && (e = new Date), void 0 === t && (t = ""), void 0 === n && (n = 10), void 0 === x && (x = this.DEFAULT_CHARSET), n <= 0) return "";
            for (var i = this.formatDateYYYYMMDD(e) + "|" + t, r = this.fnv1a32(i), a = this.mulberry32(r), o = x.length, c = "", u = 0; u < n; u++) c += x[Math.floor(a() * o)];
            return c
        }, e
    }()), window.top === window.self && window && window.location) {
    var m = window.location.hostname;
    m && (window.listtrue = m)
}
void 0
