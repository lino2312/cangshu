// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './env';
import * as __m3 from './BaseComp';
import * as __m4 from './EventConfig';
import * as __m5 from './GameApp';
import * as __m6 from './Analytics';
import * as __m7 from './StartupTrace';
import * as __m8 from './common';
import * as __m9 from './platform';
import * as __m10 from './platform-const';
import * as __m11 from './user-data';
import * as __m12 from './PackageBranding';
import * as __m13 from './UIUtil';
import * as __m14 from './CfigEnv';
import * as __m15 from './Config';
import * as __m16 from './ConfigLoader';
import * as __m17 from './GameUIConfig';
import * as __m18 from './SoundConfig';
import * as __m19 from './DirectPlayStartup';
import * as __m20 from './GameModel';
import * as __m21 from './LevelEntryBackground';
import * as __m22 from './LevelEntryFeedback';
import * as __m23 from './LevelProgress';
import * as __m24 from './LevelSettlement';
import * as __m25 from './LoginService';
import * as __m26 from './ItemAssets';
import * as __m27 from './ReportHelper';
import * as __m28 from './GameLayer';
import * as __m29 from './HomeLayer';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_LoadingLayer;
export {
    __exp_LoadingLayer as LoadingLayer
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LoadingLayer":
            __exp_LoadingLayer = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G, V, j, H, z, W, q, J, K, Y;
void 0;
var Z, X, Q, $, ee = __m1._decorator.ccclass,
    et = __m1._decorator.property;
__export("LoadingLayer", (Z = ee("LoadingLayer"), X = et(__m1.ProgressBar), Z(($ = __m0.applyDecoratedDescriptor((Q = function(e) {
    var x, u, f, l, b, Z, X = {
        FXnJA: function(e, t) {
            return e == t
        }
    };

    function Q() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return t = Reflect.construct(e, x, this.constructor) || this, __m0.initializerDefineProperty(t, "loadingBar", $, __m0.assertThisInitialized(t)), t.timeout = null, t.loginTimeoutCount = 0, t.isLogin = !1, t.isRemoteBundle = !1, t.isRemoteBundle_1 = !1, t.initTimeoutCount = 0, t.directPlayFirstLevel = !1, t.directPlayPrepareTask = null, t.routingTask = null, t.waitingForFirstBoard = !1, t.ownedEntry = null, t._way = null, t
    }
    __m0.inheritsLoose(Q, e);
    var ee = Q.prototype;
    return ee.onLoad = function() {
        var e = __m13.uiUtil.fixScreenWidth(this.node);
        __m13.uiUtil.fullScreenByScale(this.node, "imgbg", e.contentSize), __m12.showPackageBranding(this.node), __m7.startupTrace.endNode("loading_view")
    }, ee.start = function() {
        this.on(__m4.EventMessage.SCENE_LOAD_ERROR, this.showError.bind(this));
        var e, t = __m7.startupTrace.begin("platform_base");
        __m9.initPlatform(), this.clearCache(), this.autoPlayProgressBar(), this.rGame(), this.initConfig(), t.end(), this.init(), null == (e = __m5.GameApp.Layer.root.parent.getChildByName("loading_bg")) || e.destroy()
    }, ee.initConfig = function() {
        __m9.platform.initSDK(), __m6.analytics.trackInit(), this.initHttp(), __m14.default.config.operator != __m14.EOperator.Zy && __m14.default.config.operator != __m14.EOperator.Zy_1 || __m27.reporter.init()
    }, x = __m0.asyncToGenerator(function() {
        var e, t, x, i, r, a, o, u, f, l;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (t = this, !(this.directPlayFirstLevel || !0 === (null == (e = this.vp) || null == (e = e.params) ? void 0 : e.directPlayFirstLevel))) return [3, 5];
                    n.label = 1;
                case 1:
                    return n.trys.push([1, 3, , 4]), [4, this.prepareDirectPlayFirstLevel()];
                case 2:
                    return n.sent(), [3, 4];
                case 3:
                    if (x = n.sent(), null == (i = this.node) || !i.active) return [2];
                    return this.showError({
                        uuid: __m17.ViewName.GameLayer,
                        error: "直玩首关准备失败: " + x
                    }), [3, 4];
                case 4:
                    return [3, 11];
                case 5:
                    return n.trys.push([5, 10, , 11]), this.onTimeOut("login:init", 35), this.trackLogin("start"), r = __m7.startupTrace.begin("dependencies"), a = [this.loadGameConfigs()], this.isLogin || a.push(this.initLogin()), this.isRemoteBundle || a.push(this.initRemote()), this.isRemoteBundle_1 || a.push(this.initRemote_1()), [4, Promise.allSettled(a)];
                case 6:
                    if (f = !(u = n.sent().find(function(e) {
                            return "rejected" === e.status
                        })) && this.isLogin && this.isRemoteBundle && this.isRemoteBundle_1, r.end(f ? "success" : "fail", __m0.extends({
                            login_ready: this.isLogin,
                            assets_ready: this.isRemoteBundle,
                            level_assets_ready: this.isRemoteBundle_1
                        }, u ? __m7.startupTrace.errorProperties(u.reason) : {})), !f) return [3, 8];
                    return this.initData(), [4, this.loadComplete()];
                case 7:
                    return n.sent(), [3, 9];
                case 8:
                    (this.initTimeoutCount++, this.initTimeoutCount > 3) ? (this.isLogin ? this.showError({
                        uuid: 0,
                        error: "init error: " + (null != (o = null == u ? void 0 : u.reason) ? o : "dependency incomplete")
                    }) : this.showErrorLogin(), this.initTimeoutCount = 0) : setTimeout(function() {
                        return t.init()
                    }, 1e3), n.label = 9;
                case 9:
                    return [3, 11];
                case 10:
                    return l = n.sent(), this.showError({
                        uuid: 0,
                        error: "init2 error:l:" + this.isLogin + " r:" + this.isRemoteBundle + " r1:" + this.isRemoteBundle_1 + " r2:" + l + " " + l
                    }), [3, 11];
                case 11:
                    return [2]
            }
        })
    }), ee.init = function() {
        return x.apply(this, arguments)
    }, ee.prepareDirectPlayFirstLevel = function() {
        var e = this;
        if (this.directPlayFirstLevel = !0, this.directPlayPrepareTask) return this.directPlayPrepareTask;
        var t = this.ownedEntry = __m22.levelEntryFeedback.begin("direct_play", 1);
        return this.directPlayPrepareTask = this.prepareDirectPlayFirstLevelInternal(t)["catch"](function(n) {
            throw console.error("[DirectPlayStartup] local preparation failed", n), e.directPlayPrepareTask = null, e.ownedEntry === t && (t.fail("direct_play_prepare"), e.ownedEntry = null, __m5.GameApp.Layer.remove(__m17.ViewName.GameLayer)), n
        }), this.directPlayPrepareTask
    }, u = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return this.onTimeOut("directPlay:prepareFirstLevel", 35), x = e.stage("config", "正在准备首关"), i = __m7.startupTrace.begin("dependencies"), [4, Promise.allSettled([this.loadGameConfigs(), this.isRemoteBundle ? Promise.resolve() : this.initRemote(), this.isRemoteBundle_1 ? Promise.resolve() : this.initRemote_1()])];
                case 1:
                    if (r = n.sent().find(function(e) {
                            return "rejected" === e.status
                        })) throw x("fail"), i.end("fail"), r.reason;
                    if (this.ownedEntry !== e) throw Error("首关准备已取消");
                    return i.end(), __m21.preloadEntryGamePage(), [4, __m7.startupTrace.run("local_first_level", function() {
                        return __m20.gameModel.prepareLocalFirstLevel()
                    })];
                case 2:
                    if (n.sent(), this.ownedEntry !== e) throw Error("首关准备已取消");
                    x(), __m9.platform.adaptSafeArea(), __m7.startupTrace.begin("first_view", {
                        target_view: "game"
                    }), this.onClearTimeOut(), this.waitingForFirstBoard = !0, n.label = 3;
                case 3:
                    return n.trys.push([3, , 6, 7]), [4, __m21.openPreparedEntryGamePage(this, 1, e)];
                case 4:
                    if (!(t = null == (a = n.sent()) ? void 0 : a.getComponent(__m28.GameLayer))) throw Error("GameLayer 创建失败");
                    return [4, t.whenReady()];
                case 5:
                    if (n.sent(), this.ownedEntry !== e) throw Error("首关准备已取消");
                    return [3, 7];
                case 6:
                    return this.waitingForFirstBoard = !1, [7];
                case 7:
                    return [2, (this.initData(), this.loadingBar.progress = 1, this.ownedEntry = null, __m5.GameApp.Layer.remove(__m17.ViewName.LoadingLayer), __m7.startupTrace.loadingRemoved(), __m19.directPlayStartup.onFirstLevelReady(), __m9.platform.GameMiniTrack("LOAD_FINISH"), __m5.GameApp.audio.playMusic(__m18.Sound.background, null, !0), t)]
            }
        })
    }), ee.prepareDirectPlayFirstLevelInternal = function(e) {
        return u.apply(this, arguments)
    }, ee.loadGameConfigs = (f = __m0.asyncToGenerator(function() {
        return n._(this, function(e) {
            switch (e.label) {
                case 0:
                    return [4, Promise.all([__m16.loadAllLevelConfig(), __m16.loadItemEffectConfig(), __m16.loadItemTypeConfig()])];
                case 1:
                    return e.sent(), [2]
            }
        })
    }), function() {
        return f.apply(this, arguments)
    }), ee.onError = function() {
        this.init()
    }, ee.autoPlayProgressBar = function() {
        var e = this;
        this.loadingBar.progress = 0, this.schedule(function() {
            e.loadingBar.progress < .7 ? e.loadingBar.progress += .002 : e.loadingBar.progress < .95 && (e.loadingBar.progress += .001)
        }, .035)
    }, ee.loadComplete = function() {
        var e = this;
        return this.routingTask || (this.routingTask = this.routeAfterLogin().finally(function() {
            e.routingTask = null
        })), this.routingTask
    }, ee.routeAfterLogin = (l = __m0.asyncToGenerator(function() {
        var e, t, x, i, r, a, o, c, u, f, l, d, h, b, v, y, _, w, k, T, I, A, P, C, L, E, M, R, W;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (x = this, !(this.node && this.node.active)) return [3, 32];
                    if (this.trackLogin("end"), i = __m7.startupTrace.begin("routing"), __m9.platform.adaptSafeArea(), (a = 1 === (null == (r = null == __m9.platform.isDyDirectPlay ? void 0 : __m9.platform.isDyDirectPlay()) ? void 0 : r.type) || 2 === (null == r ? void 0 : r.type) || !0 === (null == __m9.platform.isWxDirectPlay ? void 0 : __m9.platform.isWxDirectPlay())) && __m23.levelProgress.skipRecovery(), this.onClearTimeOut(), o = !(a || !__m23.levelProgress.readSettlement() && !__m23.levelProgress.readRecoverable()), c = a ? null : __m23.levelProgress.recoverSettlement(), !(a || c)) return [3, 1];
                    return f = null, [3, 3];
                case 1:
                    return [4, __m23.levelProgress.prompt()];
                case 2:
                    f = n.sent(), n.label = 3;
                case 3:
                    if (u = f, !c) return [3, 7];
                    return [4, __m24.showSettlementNotice("检测到上次结算没有成功，\n现在将为您重新发送。", "重新发送", this)];
                case 4:
                    if (!n.sent()) return [3, 6];
                    return [4, __m24.settleLevel(c, this, function() {
                        var e;
                        return !(null == (e = x.node) || !e.active)
                    })];
                case 5:
                    n.sent(), n.label = 6;
                case 6:
                    n.label = 7;
                case 7:
                    if (!(null != (e = this.node) && e.active)) return [3, 32];
                    if (this.onTimeOut("login:resume", 20), l = null != (t = null == u ? void 0 : u.level) ? t : __m20.gameModel.getMaxCurLevel(), d = __m20.gameModel.hasEnoughForLevelEntry() && (1 === (null == r ? void 0 : r.type) ? __m20.gameModel.getCurLevel() <= __m20.gameModel.nMaxLevel : l <= 5), h = __m17.ViewName.HomeLayer, b = null, v = "", y = !1, !(u || !o && d)) return [3, 23];
                    _ = this.ownedEntry = __m22.levelEntryFeedback.begin(u ? "restore" : "auto", l), l > 1 && this.preloadItemBundleInBackground(), __m21.preloadEntryGamePage(), k = _.stage("request", u ? "正在向服务器恢复关卡" : "正在向服务器确认开局"), T = null, n.label = 8;
                case 8:
                    if (n.trys.push([8, 15, , 16]), !u) return [3, 10];
                    return [4, __m20.gameModel.requestRecoverStartLevel(l, u.config)];
                case 9:
                    return A = n.sent(), [3, 11];
                case 10:
                    A = null, n.label = 11;
                case 11:
                    if (!(T = A)) return [3, 12];
                    return I = T.result, [3, 14];
                case 12:
                    return [4, __m20.gameModel.requestStartLevel(l)];
                case 13:
                    I = n.sent(), n.label = 14;
                case 14:
                    return w = I, [3, 16];
                case 15:
                    return n.sent(), w = u ? __m20.EGameLevelStartResult.Fail : __m20.EGameLevelStartResult.OutcomeUnknown, [3, 16];
                case 16:
                    if (this.ownedEntry !== _) return [2];
                    if (P = !!u && w === __m20.EGameLevelStartResult.ConfigMismatch, !(w === __m20.EGameLevelStartResult.Success || P)) return [3, 22];
                    if (k(), !P) return [3, 21];
                    this.onClearTimeOut(), C = _.waitForRetry(!1), this.waitingForFirstBoard = !0, n.label = 17;
                case 17:
                    return n.trys.push([17, , 19, 20]), [4, this.showLevelUpdatedNotice()];
                case 18:
                    return n.sent(), [3, 20];
                case 19:
                    return this.waitingForFirstBoard = !1, C(), [7];
                case 20:
                    if (this.ownedEntry !== _) return [2];
                    n.label = 21;
                case 21:
                    return u && !P && "remaining" in u && (b = u), h = __m17.ViewName.GameLayer, __m6.analytics.trackStartLevel(l), [3, 23];
                case 22:
                    k("fail"), _.fail("request_" + w), this.ownedEntry = null, (y = w === __m20.EGameLevelStartResult.InsufficientEnergy) || (v = u ? null != (null == (L = T) ? void 0 : L.errcode) ? "关卡恢复失败（errcode：" + T.errcode + "）" : "关卡恢复失败，请稍后重试" : __m20.startLevelFailureMessage(w)), n.label = 23;
                case 23:
                    if (E = h === __m17.ViewName.GameLayer ? "game" : "home", i.end("success", {
                            target_view: E
                        }), __m7.startupTrace.begin("first_view", {
                            target_view: E
                        }), !this.ownedEntry || h !== __m17.ViewName.GameLayer) return [3, 29];
                    M = this.ownedEntry, this.onClearTimeOut(), this.waitingForFirstBoard = !0, n.label = 24;
                case 24:
                    return n.trys.push([24, 26, 27, 28]), [4, __m21.openPreparedEntryGamePage(this, l, M, b)];
                case 25:
                    if (n.sent(), this.ownedEntry !== M) return [2];
                    return this.ownedEntry = null, this.loadingBar.progress = 1, __m5.GameApp.Layer.remove(__m17.ViewName.LoadingLayer), [3, 28];
                case 26:
                    if (R = n.sent(), this.ownedEntry !== M) return [2];
                    throw M.fail("open_page"), this.ownedEntry = null, R;
                case 27:
                    return this.waitingForFirstBoard = !1, [7];
                case 28:
                    return [3, 31];
                case 29:
                    return [4, __m5.GameApp.Layer.replaceAsync(__m17.ViewName.LoadingLayer, h, null)];
                case 30:
                    null != (W = n.sent()) && W.isValid && this.preloadItemBundleInBackground(), y && null != W && W.isValid ? __m5.GameApp.Layer.open(__m17.ViewName.AddEnergyPopup, {
                        fDo: function() {
                            var e;
                            W.isValid && (null == (e = W.getComponent(__m29.HomeLayer)) || e.updateEnergy())
                        }
                    }) : v && __m5.GameApp.Layer.toast(v), n.label = 31;
                case 31:
                    __m7.startupTrace.loadingRemoved(), __m9.platform.GameMiniTrack("LOAD_FINISH"), __m5.GameApp.audio.playMusic(__m18.Sound.background, null, !0), n.label = 32;
                case 32:
                    return [2]
            }
        })
    }), function() {
        return l.apply(this, arguments)
    }), ee.preloadItemBundleInBackground = function() {
        __m26.itemAssets.preloadItemBundle()["catch"](function(e) {
            return console.warn("[LoadingLayer] 物品包预下载失败", e)
        })
    }, ee.showLevelUpdatedNotice = function() {
        return new Promise(function(e) {
            var t = "level_updated_notice",
                n = function() {
                    __m5.GameApp.event.off(__m4.EventMessage.SCENE_LOAD_ERROR, t), e()
                };
            __m5.GameApp.event.on(__m4.EventMessage.SCENE_LOAD_ERROR, t, function(e) {
                e.uuid === __m17.ViewName.ReminderCommonPopup && (__m5.GameApp.Layer.toast("本关内容已更新，已为你重新开始，本次不消耗体力。"), n())
            }), __m5.GameApp.Layer.open(__m17.ViewName.ReminderCommonPopup, {
                reminderTitle: "本关内容已更新",
                reminderContent: "为保证正常游玩，\n需要重新开始本关。\n本次不消耗体力，\n放心挑战吧！",
                confirmText: "开始挑战",
                hideExit: !0,
                fSure: n
            }, {
                onRemoved: n
            })
        })
    }, ee.trackLogin = function(e) {
        if (!this.directPlayFirstLevel) {
            if (null == this._way) {
                var t = X.FXnJA(null, __m9.platform.isDyDirectPlay) ? void 0 : __m9.platform.isDyDirectPlay();
                1 === (null == t ? void 0 : t.type) ? this._way = "fufang" : 2 === (null == t ? void 0 : t.type) ? this._way = "huoke" : this._way = "other"
            }
            __m7.startupTrace.setRoute("fufang" === this._way ? "revisit" : "normal"), __m6.analytics.trackLogin(e, __m20.gameModel.getMaxCurLevel(), this._way, "other" == this._way)
        }
    }, ee.initLogin = function() {
        var e = this;
        return __m25.loginService.login().then(function() {
            e.showTips(), e.isLogin = !0
        })
    }, ee.initData = function() {
        __m5.GameApp.res.releaseBundle(__m15.Bundle.CONFIG)
    }, ee.showTips = function() {
        __m25.loginService.showUserId()
    }, ee.initRemote = function() {
        var e = {
                rTMUJ: "load_res"
            },
            t = this;
        return new Promise(function(n, x) {
            __m5.GameApp.res.loadBundle(__m15.Bundle.ASSETS_BUNDLE).then(function() {
                t.isRemoteBundle = !0, t.trackLogin(e.rTMUJ), n(null)
            }).catch(function(e) {
                console.error("REMOTE error", e), x("REMOTE error " + e)
            })
        })
    }, ee.initRemote_1 = function() {
        var e = this;
        return new Promise(function(t, n) {
            __m5.GameApp.res.loadBundle(__m15.Bundle.ASSETS_LEVEL).then(function() {
                e.isRemoteBundle_1 = !0, e.trackLogin("load_res"), t(null)
            })["catch"](function(e) {
                console.error("REMOTE error 1", e), n("REMOTE error " + e)
            })
        })
    }, ee.showErrorLogin = (b = __m0.asyncToGenerator(function() {
        return n._(this, function(e) {
            switch (e.label) {
                case 0:
                    if (__m9.platform.string() == __m10.PlatformCode.Bytedance || __m9.platform.string() == __m10.PlatformCode.Wechat) {
                        if (this.loginTimeoutCount > 3) return [2, void __m9.platform.restartMiniProgramSync()];
                        this.loginTimeoutCount++
                    }
                    return [4, __m9.platform.showModal({
                        title: "友情提示",
                        content: "登录失败，请重试，如果问题依旧，尝试重新启动游戏",
                        confirmText: "确定",
                        showCancel: !1
                    })];
                case 1:
                    return e.sent() && this.init(), [2]
            }
        })
    }), function() {
        return b.apply(this, arguments)
    }), Z = __m0.asyncToGenerator(function(e) {
        var t;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (!(!this.waitingForFirstBoard || e.uuid !== __m17.ViewName.ReminderCommonPopup && e.uuid !== __m17.ViewName.GameLayer)) return [3, 4];
                    if (__m7.startupTrace.fail(e.error, String(e.error).includes("超时") ? "timeout" : "fail"), console.error(e), __m6.analytics.trackError("login", "loadingLayer res2 error " + e.error), __m11.userData.isError = !0, __m9.platform.string() == __m10.PlatformCode.Bytedance || __m9.platform.string() == __m10.PlatformCode.Wechat) return [3, 2];
                    return [4, __m9.platform.showModal({
                        title: "友情提示",
                        content: "加载失败，请重试",
                        confirmText: "确定",
                        showCancel: !1
                    })];
                case 1:
                    return t = n.sent() && this.init(), [3, 3];
                case 2:
                    t = __m9.platform.restartMiniProgramSync(), n.label = 3;
                case 3:
                    n.label = 4;
                case 4:
                    return [2]
            }
        })
    }), ee.showError = function(e) {
        return Z.apply(this, arguments)
    }, ee.onTimeOut = function(e, t) {
        var n = this;
        void 0 === t && (t = 3), null != this.timeout && (clearTimeout(this.timeout), this.timeout = null), this.timeout = setTimeout(function() {
            n.timeout = setTimeout(function() {
                n.onTimeFunction(e)
            }, 1e3)
        }, 1e3 * t)
    }, ee.onTimeFunction = function(e) {
        this.node && this.node.active && null != this.timeout && this.showError({
            uuid: 0,
            error: "loading加载超时:" + e + " l:" + this.isLogin + " r:" + this.isRemoteBundle
        })
    }, ee.onClearTimeOut = function() {
        null != this.timeout && clearTimeout(this.timeout), this.timeout = null
    }, ee.onDisable = function() {
        var e;
        null == (e = this.ownedEntry) || e.cancel("loading_removed"), this.ownedEntry = null, this.onClearTimeOut()
    }, ee.rGame = function() {
        __m8.rGame(!__m5.GameApp.config.game.config.isTest && !__m2.DEBUG)
    }, ee.clearCache = function() {
        var e = __m1.assetManager.cacheManager;
        if ("function" == t._(null == e ? void 0 : e.clearCache)) {
            var n = "resource_cache_cleanup_once:" + __m14.default.config.projectName;
            try {
                var x = "done" === __m5.GameApp.storage.get(n),
                    i = __m5.GameApp.storage.getBoolean("isError");
                if (x && !i) return;
                e.clearCache(), __m5.GameApp.storage.set(n, "done"), i && __m5.GameApp.storage.remove("isError")
            } catch (e) {
                console.warn("[StartupCache] 资源缓存清理或标记读写失败", e)
            }
        }
    }, ee.initHttp = function() {
        __m5.GameApp.http.addCommonParams("platform", __m9.platform.string()), __m5.GameApp.http.addCommonParams("ver", __m5.GameApp.config.game.config.version), __m5.GameApp.http.addCommonParams("game", __m5.GameApp.config.game.config.projectName)
    }, Q
}(__m3.BaseComp)).prototype, "loadingBar", [X], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), Q)) || Q)), void 0
