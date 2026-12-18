// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './StartupTrace';
import * as __m3 from './BaseComp';
import * as __m4 from './GameUIConfig';
import * as __m5 from './GameApp';
import * as __m6 from './GameConfig';
import * as __m7 from './ConfigLoader';
import * as __m8 from './Part1ItemMgr';
import * as __m9 from './Part2ItemMgr';
import * as __m10 from './Part3ItemMgr';
import * as __m11 from './user-data';
import * as __m12 from './platform';
import * as __m13 from './platform-const';
import * as __m14 from './Guide';
import * as __m15 from './UIUtil';
import * as __m16 from './NodeCaptureUtil';
import * as __m17 from './FolderExportUtil';
import * as __m18 from './AdUtil';
import * as __m19 from './GMLayer';
import * as __m20 from './animation-util';
import * as __m21 from './Config';
import * as __m22 from './GameModel';
import * as __m23 from './Transition';
import * as __m24 from './TouchBlockManager';
import * as __m25 from './SoundConfig';
import * as __m26 from './Analytics';
import * as __m27 from './NodeCaptureUtil_Web';
import * as __m28 from './env';
import * as __m29 from './CfigEnv';
import * as __m30 from './ReportHelper';
import * as __m31 from './events';
import * as __m32 from './SubscribeUtil';
import * as __m33 from './FeedbackService';
import * as __m34 from './SceneItemConfig';
import * as __m35 from './LevelProgress';
import * as __m36 from './NextLevelPrefetch';
import * as __m37 from './LevelSettlement';
import * as __m38 from './LevelResourceLoader';
import * as __m39 from './LevelEntryPreparation';
import * as __m40 from './LevelEntryFeedback';
import * as __m41 from './LevelEntryBackground';
import * as __m42 from './LevelItemVisualDiagnostics';
import * as __m43 from './LevelItemVisualProbe';
import * as __m44 from './LevelBackgroundAssets';
import * as __m45 from './LevelBackgroundView';
import * as __m46 from './content/CrySession';
import * as __m47 from './content/HamsterHide';
import * as __m48 from './content/CoverShade';
import {
    _instanceof as e
} from './_swc_runtime';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_GameLayer;
export {
    __exp_GameLayer as GameLayer
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "GameLayer":
            __exp_GameLayer = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G, V, j, H, z, W, q, J, K, Y, Z, X, Q, $, ee, et, en, ex, ei, er, ea, es, eo, ec, eu, ef, el, ed, eh, eb, ev, ep, em, eg, ey, e_, eS, ew, ek, eT, eI, eA, eP, eC, eL, eE, eM, eO, eN, eR, eD, eB, eU, eF, eG, eV, ej, eH, ez, eW;
void 0;
var eq, eJ, eK, eY, eZ, eX, eQ = __m1._decorator.ccclass,
    e$ = __m1._decorator.property;
__export("GameLayer", (eq = eQ("GameLayer"), eJ = e$(__m1.Node), eK = e$(__m1.Node), eq((eZ = __m0.applyDecoratedDescriptor((eY = function(t) {
    var x, u, f, B, eq, eJ, eK, eY, eQ, e$, e0, e1 = {
        xZads: function(e) {
            return e()
        }
    };

    function e4() {
        for (var e, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return e = Reflect.construct(t, x, this.constructor) || this, __m0.initializerDefineProperty(e, "ndCorrect", eZ, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "ndEndNice", eX, __m0.assertThisInitialized(e)), e._progressReady = !1, e._progressSavingEnabled = !0, e._progressGeneration = 0, e._progressLoadFailed = !1, e._progressPaused = !1, e._progressTick = 0, e._disposeProgressLifecycle = null, e._levelConfig = null, e._progressConfig = null, e._progressItemIndices = new Map, e._lastSavedProgress = null, e._progressStoreRevision = -1, e._restoredProgress = null, e._slotsReady = null, e._settlementPending = !1, e._itemResourceLoader = null, e._levelEntry = null, e._lastReportedEntryId = null, e._entryPreparation = null, e._retryBoard = null, e._endBoardStage = void 0, e._itemResourcesReady = Promise.resolve(), e._itemVisualDiagnostics = null, e._itemVisualInteractive = !1, e._itemVisualForeground = !0, e._nCurTime = 0, e._nLevel = -1, e._bCheckFail = !1, e._nCheckFailTime = 0, e._zsLosePending = !1, e._zsReviveCount = 0, e._isWatchingVideoAd = !1, e._fillBasketRequest = null, e._disposeAdEvent = null, e.unsubscribeFeedback = null, e._adWatchdogTimer = null, e._photoPopupOpen = !1, e._waitingForPhoto = !1, e._photoAutoCollectTime = 0, e._cancelPhotoPopup = null, e.bLastPart2Hint = !1, e.bFirstTouchCover = !1, e.nHintCount = 3, e.nHintTime = 0, e.tSceneData = null, e.tWinSceneData = null, e._sceneCapturePromise = Promise.resolve(null), e._sceneCaptureVersion = 0, e._bExportAllScenes = !1, e._sceneCaptureWaiter = null, e._backgroundSpriteFrame = null, e._backgroundSprite = null, e._backgroundLoadVersion = 0, e._backgroundView = null, e._backgroundStart = null, e._startupPending = !1, e.eGameState = __m6.EGameState.None, e.part1ItemMgr = null, e.part2ItemMgr = null, e.part3ItemMgr = null, e._layoutSampleNode = null, e._ndPart3MouseWheel = null, e.tProp = [0, 0, 0], e.compGuide = null, e.bInGuide = !1, e._ready = !1, e._prepareError = null, e._readyWaiters = [], e
    }
    __m0.inheritsLoose(e4, t);
    var e2 = e4.prototype;
    return e2.whenReady = function() {
        var e = this;
        return this._prepareError ? Promise.reject(this._prepareError) : this._ready ? Promise.resolve() : new Promise(function(t, n) {
            return e._readyWaiters.push({
                resolve: t,
                reject: n
            })
        })
    }, e2.whenItemResourcesReady = function() {
        return this._itemResourcesReady
    }, e2.markEntrySceneReady = function() {
        this._prepareError || this._progressLoadFailed || __m2.startupTrace.viewInteractive("game")
    }, e2.markReady = function() {
        this._prepareError || this._progressLoadFailed || (this.markEntrySceneReady(), this._ready || (this._ready = !0, this._readyWaiters.splice(0).forEach(function(e) {
            return e.resolve()
        })))
    }, e2.failPreparation = function(t) {
        var n, x = this;
        if (null != (n = this._levelEntry) && n.active && this._retryBoard) {
            if (this._progressLoadFailed) return;
            this._progressLoadFailed = !0, this._progressReady = !1, this._startupPending = !0, this.eGameState = __m6.EGameState.None, null == (i = this._endBoardStage) || i.call(this, "fail");
            var i, r = this._retryBoard,
                a = this._levelEntry,
                o = a.waitForRetry();
            return __m24.touchBlockManager.closeBlock(), console.error("[GameLayer] 棋盘准备失败", t), void __m41.confirmEntryPageRetry(this, "关卡准备失败，请重新加载棋盘。\n本次重试不会再次消耗体力。").then(function(e) {
                var t;
                o(), e && a.active && null != (t = x.node) && t.isValid && r === x._retryBoard && (x.showTransition(), r())
            })
        }
        this._ready || this._prepareError || (this._prepareError = e._(t, Error) ? t : Error(String(t)), __m2.startupTrace.isPreparingView && __m2.startupTrace.fail(t), this._readyWaiters.splice(0).forEach(function(e) {
            return e.reject(x._prepareError)
        }))
    }, e2.onLoad = function() {
        var e, n, x, i, r, a, o = this;
        t.prototype.onLoad.call(this), this._restoredProgress = null != (e = null == (n = this.vp) || null == (n = n.params) ? void 0 : n.levelProgress) ? e : null, this._levelEntry = null != (x = null == (i = this.vp) || null == (i = i.params) ? void 0 : i.levelEntry) ? x : null, this._entryPreparation = null != (r = null == (a = this.vp) || null == (a = a.params) ? void 0 : a.levelEntryPreparation) ? r : null, __m1.game.on(__m1.Game.EVENT_HIDE, this.saveProgress, this), __m1.game.on(__m1.Game.EVENT_HIDE, this.pauseNextLevelPrefetch, this), __m1.game.on(__m1.Game.EVENT_SHOW, this.resumeNextLevelPrefetch, this), this._disposeProgressLifecycle = __m31.platformEvent.on(function(e) {
            e.onHide && o.saveProgress(), e.onHide && o.pauseNextLevelPrefetch(), e.onShow && o.resumeNextLevelPrefetch()
        }), this._disposeAdEvent = __m31.adEvent.on(function(e) {
            var t, n;
            e === __m13.AdEvent.VIDEO ? (o._isWatchingVideoAd = !0, null == (t = o._itemVisualDiagnostics) || t.setSuspended(!0), null != o._adWatchdogTimer && clearTimeout(o._adWatchdogTimer), o._adWatchdogTimer = setTimeout(function() {
                var e;
                o._adWatchdogTimer = null, o._isWatchingVideoAd && (console.warn("[GameLayer] 广告关闭回调超时，恢复游戏更新"), o._isWatchingVideoAd = !1, null == (e = o._itemVisualDiagnostics) || e.setSuspended(!1))
            }, 12e4)) : e === __m13.AdEvent.VIDEO_END && (o._isWatchingVideoAd = !1, null == (n = o._itemVisualDiagnostics) || n.setSuspended(!1), null != o._adWatchdogTimer && (clearTimeout(o._adWatchdogTimer), o._adWatchdogTimer = null))
        }), __m15.uiUtil.fixScreenWidth(this.node), this.bindLayoutSample(), __m11.userData.noAd || __m12.platform.string() == __m13.PlatformCode.Web || __m12.platform.preloadVideo(__m13.VideoUnit[__m13.VideoUnitType.RANDOM]), __m1.sys.isBrowser && !__m28.EDITOR || (__m15.uiUtil.getNode(this.node, "ndPart3").getComponent(__m1.Mask).enabled = !1), this._nLevel = __m22.gameModel.getCurLevel(), __m15.uiUtil.setNodeVisible(this.node, "Transition", !0), this.showTransition(), this.prepareLevelItems(this._restoredProgress, function() {
            o.updateBackground(function() {
                o.part3ItemMgr || (o.initView(), o.initButton()), o.startGame(!1, o._restoredProgress)
            }, function(e) {
                return o.failPreparation(e)
            })
        }), this.compGuide = __m15.uiUtil.getNode(this.node, "Guide").getComponent(__m14.Guide), this.compGuide.hide(), __m29.default.config.operator != __m29.EOperator.Zy && __m29.default.config.operator != __m29.EOperator.Zy_1 || __m30.reporter.reportEnter_game(new Date().getTime())
    }, e2.initView = function() {
        var e = {
                olaMz: function(e, t) {
                    return e + t
                }
            },
            t = this;
        if (__m5.GameApp.config.game.config.isTest) {
            var n = function(n) {
                    var x = n.getComponent(__m19.GMLayer);
                    x.init(1), x.initCallback(function(e) {
                        t.closeGuide(), t._nLevel = e, t.startNextLevel(t._nLevel)
                    }, function() {
                        t.gameWin(!0)
                    }, function() {
                        return {
                            nLevel: t._nLevel,
                            strTime: t.formatTime(Math.ceil(t._nCurTime)),
                            nProp: e.olaMz(t.tProp[0] + t.tProp[1], t.tProp[2]),
                            nProp1: t.tProp[0],
                            nProp2: t.tProp[1],
                            nProp3: t.tProp[2]
                        }
                    }, null, function() {
                        return t.exportSceneAsJpg()
                    }, function() {
                        return t.exportAllLevelScenes()
                    })
                },
                x = __m5.GameApp.Layer.Top.getChildByName("GMLayer");
            x ? n(x) : __m5.GameApp.res.load(__m21.Bundle.ASSETS_BUNDLE, "prefab/layer/GMLayer", __m1.Prefab, function(e, t) {
                var x = __m1.instantiate(t);
                x.parent = __m5.GameApp.Layer.Top, x.name = "GMLayer", n(x)
            })
        } else if (__m5.GameApp.config.game.config.noAds) {
            var i = __m5.GameApp.Layer.Top.getChildByName("GMLayer");
            i && (i.active = !1)
        }
        this.bFirstTouchCover = "true" == __m5.GameApp.storage.get("FirstTouchCover") || "" == __m5.GameApp.storage.get("FirstTouchCover"), this.initLevelPathHintDrag(), this.updateLevelPathHint();
        var r = __m15.uiUtil.getNode(this.node, "ndAdapterUI");
        r.setPosition(0, r.position.y - __m15.uiUtil.getTopNotchHeight()), this.part1ItemMgr = new __m8.Part1ItemMgr, this.part2ItemMgr = new __m9.Part2ItemMgr, this.part3ItemMgr = new __m10.Part3ItemMgr, this.part1ItemMgr.init(this), this.part2ItemMgr.init(this), this.part3ItemMgr.init(this), this.bindPart3MouseWheel()
    }, e2.exportSceneAsJpg = (x = __m0.asyncToGenerator(function() {
        var e, t, x, i, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (!(__m1.sys.isBrowser && !__m28.EDITOR)) return [3, 9];
                    if (null == (e = this.tSceneData)) return [3, 1];
                    return x = e, [3, 3];
                case 1:
                    return [4, this.getSceneCapturePromise()];
                case 2:
                    x = n.sent(), n.label = 3;
                case 3:
                    if (!(t = x)) return [3, 8];
                    n.label = 4;
                case 4:
                    return n.trys.push([4, 6, , 7]), [4, __m27.NodeCaptureUtil_Web.downloadCaptureJpeg(t, "level-" + this._nLevel + "-scene.jpg")];
                case 5:
                    return i = n.sent(), __m5.GameApp.Layer.toast(i ? "场景 JPG 已导出" : "场景导出失败，请重试"), [3, 7];
                case 6:
                    return r = n.sent(), console.error("[GameLayer] 导出场景 JPG 失败", r), __m5.GameApp.Layer.toast("场景导出失败，请重试"), [3, 7];
                case 7:
                    return [3, 9];
                case 8:
                    __m5.GameApp.Layer.toast("当前没有可导出的场景"), n.label = 9;
                case 9:
                    return [2]
            }
        })
    }), function() {
        return x.apply(this, arguments)
    }), e2.exportAllLevelScenes = (u = __m0.asyncToGenerator(function() {
        var e, t, x, i, r, a, o, u, f, l, d, h, v, p, m;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (!(__m1.sys.isBrowser && !__m28.EDITOR)) return [3, 16];
                    if (!this._bExportAllScenes) return [3, 1];
                    return __m5.GameApp.Layer.toast("正在导出全部场景，请稍候"), [3, 16];
                case 1:
                    if (!(e = this.getExportLevels()).length) return [3, 15];
                    return [4, (t = new __m17.FolderExportUtil).chooseDirectory()];
                case 2:
                    x = n.sent(), i = this._nLevel, this._bExportAllScenes = !0, r = 0, a = 0, n.label = 3;
                case 3:
                    n.trys.push([3, 12, 13, 14]), u = __m0.createForOfIteratorHelperLoose(e.entries()), n.label = 4;
                case 4:
                    if ((o = u()).done) return [3, 11];
                    return l = (f = o.value)[0], d = f[1], __m5.GameApp.Layer.toast("导出场景 " + (l + 1) + "/" + e.length + "（第 " + d + " 关）"), [4, this.switchLevelForSceneExport(d)];
                case 5:
                    return h = n.sent(), [4, __m27.NodeCaptureUtil_Web.createCaptureJpegBlob(h)];
                case 6:
                    if (!(v = n.sent())) return [3, 8];
                    return [4, t.writeFile("level-" + d + "-scene.jpg", v)];
                case 7:
                    return n.sent() ? r++ : a++, [3, 9];
                case 8:
                    a++, console.error("[GameLayer] 导出场景失败：第 " + d + " 关"), n.label = 9;
                case 9:
                    n.label = 10;
                case 10:
                    return [3, 4];
                case 11:
                    return [3, 14];
                case 12:
                    return console.error("[GameLayer] 一键导出全部场景失败", n.sent()), [3, 14];
                case 13:
                    return this._bExportAllScenes = !1, this.clearSceneCaptureWaiter(), null != (p = this.node) && p.isValid && this._nLevel !== i && this.startNextLevel(i), [7];
                case 14:
                    return m = a > 0 ? "，" + a + " 关失败" : "", __m5.GameApp.Layer.toast("已导出 " + r + " 关场景" + m + (x ? "" : "（逐个下载）")), [3, 16];
                case 15:
                    __m5.GameApp.Layer.toast("关卡配置未加载"), n.label = 16;
                case 16:
                    return [2]
            }
        })
    }), function() {
        return u.apply(this, arguments)
    }), e2.getExportLevels = function() {
        var e = [].concat(__m7.getAllLevelConfig().keys()).sort(function(e, t) {
            return e - t
        });
        if (e.length) return e;
        var t = Math.max(0, __m22.gameModel.nMaxLevel);
        return Array.from({
            length: t
        }, function(e, t) {
            return t + 1
        })
    }, e2.switchLevelForSceneExport = (f = __m0.asyncToGenerator(function(e) {
        var t, x, i, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return x = this, null == (t = this._itemVisualDiagnostics) || t.dispose(), this._itemVisualDiagnostics = null, this._progressReady = !1, __m35.levelProgress.clear(), this.showTransition(), [4, __m22.gameModel.requestStartLevel(e, !0)];
                case 1:
                    if ((i = n.sent()) !== __m22.EGameLevelStartResult.Success) return [2, (console.error("[GameLayer] 导出场景时开始关卡失败，level=" + e, i), null)];
                    return this._nLevel = __m22.gameModel.getCurLevel(), r = this.waitNextSceneCapture(e), this.prepareLevelItems(null, function() {
                        x.updateBackground(function() {
                            return x.startGame()
                        }, function() {
                            return x.resolveSceneCapture(e, null)
                        })
                    }, "next"), [4, this.whenItemResourcesReady().then(function() {
                        return !0
                    }, function() {
                        return !1
                    })];
                case 2:
                    return [2, (n.sent() || (console.error("[GameLayer] 导出场景时资源加载失败，level=" + e), this.resolveSceneCapture(e, null)), r)]
            }
        })
    }), function(e) {
        return f.apply(this, arguments)
    }), e2.waitNextSceneCapture = function(e) {
        var t = this;
        return this.clearSceneCaptureWaiter(), new Promise(function(n) {
            var x = setTimeout(function() {
                var x;
                (null == (x = t._sceneCaptureWaiter) ? void 0 : x.level) === e && (t._sceneCaptureWaiter = null, console.error("[GameLayer] 等待第 " + e + " 关场景截图超时"), n(null))
            }, 2e4);
            t._sceneCaptureWaiter = {
                level: e,
                resolve: function(e) {
                    clearTimeout(x), n(e)
                }
            }
        })
    }, e2.resolveSceneCapture = function(e, t) {
        var n = this._sceneCaptureWaiter;
        n && n.level === e && (this._sceneCaptureWaiter = null, n.resolve(t))
    }, e2.clearSceneCaptureWaiter = function() {
        var e = this._sceneCaptureWaiter;
        e && (this._sceneCaptureWaiter = null, e.resolve(null))
    }, e2.initLevelPathHintDrag = function() {
        for (var e = "2|1|3|5|0|4" ["split"]("|"), t = 0;;) {
            switch (e[t++]) {
                case "0":
                    var n = function(e) {
                        e.propagationStopped = !0, e.getID() === o && (o = null)
                    };
                    continue;
                case "1":
                    i.getComponent(__m1.RichText).handleTouchEvent = !1;
                    continue;
                case "2":
                    var x = __m15.uiUtil.getNode(this.node, "ndNoAdHint"),
                        i = x.getChildByName("RichText"),
                        r = x.parent.getComponent(__m1.UITransform),
                        a = x.getComponent(__m1.Widget);
                    continue;
                case "3":
                    var o = null,
                        c = new __m1.Vec3,
                        u = function(e) {
                            var t = e.getUILocation();
                            return r.convertToNodeSpaceAR(new __m1.Vec3(t.x, t.y, 0))
                        };
                    continue;
                case "4":
                    i.on(__m1.Node.EventType.TOUCH_END, n, this), i.on(__m1.Node.EventType.TOUCH_CANCEL, n, this);
                    continue;
                case "5":
                    i.on(__m1.Node.EventType.TOUCH_START, function(e) {
                        e.propagationStopped = !0, null === o && (null != a && a.enabled && (a.updateAlignment(), a.enabled = !1), o = e.getID(), c = u(e))
                    }, this), i.on(__m1.Node.EventType.TOUCH_MOVE, function(e) {
                        if (e.propagationStopped = !0, null !== o && e.getID() === o) {
                            var t = u(e);
                            x.setPosition(x.position.x + t.x - c.x, x.position.y + t.y - c.y, x.position.z), c = t
                        }
                    }, this);
                    continue
            }
            break
        }
    }, e2.updateLevelPathHint = function() {
        var e = __m5.GameApp.config.game.config.noAds || (__m5.GameApp.config.game.config.isTest || __m12.platform.string() === __m13.PlatformCode.Bytedance) && __m22.gameModel.bShowLevelPathHint;
        __m15.uiUtil.setNodeVisible(this.node, "ndNoAdHint", e)
    }, e2.initButton = function() {
        this.initFeedbackButton(), __m15.uiUtil.addButtonEvent(this.node, "ndAdapterUI/btnSet", __m0.asyncToGenerator(function() {
            return n._(this, function(e) {
                return __m5.GameApp.Layer.open(__m4.ViewName.SetPopup, {
                    bGame: !0
                }), __m1.sys.platform === __m1.sys.Platform.BYTEDANCE_MINI_GAME && __m22.gameModel.bFirstShowSubscribe && (__m22.gameModel.bFirstShowSubscribe = !1, __m32.SubscribeUtil.getInstance().requestAllSceneSubscribe(function(e) {
                    console.log("全场景订阅结果", e)
                })), [2]
            })
        }))
    }, e2.initFeedbackButton = function() {
        var e = "ndAdapterUI/btnFeedback",
            t = __m15.uiUtil.getNode(this.node, e);
        if (t) {
            var n = function() {
                t.active = __m33.feedbackService.showFeedback
            };
            this.unsubscribeFeedback = __m33.feedbackService.subscribe(n), n(), __m15.uiUtil.addButtonEvent(this.node, e, function() {
                __m33.feedbackService.showFeedback && __m5.GameApp.Layer.open(__m4.ViewName.FeedbackPopup)
            })
        }
    }, e2.bindPart3MouseWheel = function() {
        var e, t;
        null == (e = this._ndPart3MouseWheel) || e.off(__m1.Node.EventType.MOUSE_WHEEL, this.onPart3MouseWheel, this, !0), this._ndPart3MouseWheel = __m15.uiUtil.getNode(this.node, "ndPart3"), null == (t = this._ndPart3MouseWheel) || t.on(__m1.Node.EventType.MOUSE_WHEEL, this.onPart3MouseWheel, this, !0)
    }, e2.onPart3MouseWheel = function(e) {
        var t = e.getScrollY();
        t && this.part3ItemMgr && (e.propagationStopped = !0, this.part3ItemMgr.zoomByMouseWheel(t))
    }, e2.showTransition = function() {
        __m36.nextLevelPrefetch.leaveGameplay(), __m24.touchBlockManager.openBlock(), __m15.uiUtil.getNode(this.node, "Transition").getComponent(__m23.Transition).show(!0)
    }, e2.playTransition = function() {
        var e = this;
        if (!this._progressLoadFailed) {
            if (!this._slotsReady) return this._progressReady = !0, this.saveProgress(), void this.playPreparedTransition();
            var t = this._progressGeneration;
            this._slotsReady.then(function() {
                var n;
                null != (n = e.node) && n.isValid && !e._progressLoadFailed && t === e._progressGeneration && (e._progressReady = !0, e.saveProgress(), e.playPreparedTransition())
            }).catch(function(t) {
                return e.failPreparation(t)
            })
        }
    }, e2.playPreparedTransition = function() {
        var e, t, n, x = {
                QkMvy: function(e, t) {
                    return e + t
                }
            },
            i = this;
        null == (e = this._endBoardStage) || e.call(this), null == (t = this._levelEntry) || t.complete();
        var r = this._progressGeneration,
            a = this._itemVisualDiagnostics,
            o = function() {
                var e;
                return (null == (e = i.node) ? void 0 : e.isValid) && !i._progressLoadFailed && r === i._progressGeneration && a === i._itemVisualDiagnostics
            };
        null == (n = this._itemResourceLoader) || n.release(), __m15.uiUtil.getNode(this.node, "Transition").getComponent(__m23.Transition).play(!0, function() {
            var e, t;
            if (o()) {
                i._backgroundStart = null != (e = null == (t = i._backgroundView) ? void 0 : t.play("onGameStart", {
                    level: i._nLevel,
                    restored: !!i._restoredProgress
                })) ? e : null;
                var n = __m15.uiUtil.getNode(i.node, "ndPart3/imgBg"),
                    r = ++i._sceneCaptureVersion,
                    a = i.tSceneData;
                if (i.tSceneData = null, i._sceneCapturePromise = (__m1.sys.isBrowser && !__m28.EDITOR ? __m27.NodeCaptureUtil_Web.captureNode(n, !1, !0) : __m16.NodeCaptureUtil.captureNode(n)).then(function(e) {
                        return r === i._sceneCaptureVersion && i.node.isValid ? (i.releaseSceneCapture(a), i.tSceneData = e, i.resolveSceneCapture(i._nLevel, e), e) : (i.releaseSceneCapture(e), i.releaseSceneCapture(a), null)
                    })["catch"](function(e) {
                        return i.releaseSceneCapture(a), console.error("[GameLayer] scene capture failed:", e), i.resolveSceneCapture(i._nLevel, null), null
                    }), i._bExportAllScenes) i.markReady();
                else {
                    if (i.showTitleAct(), i._restoredProgress) i.finishStartupInteraction(function() {
                        return i.checkGameWin()
                    });
                    else if (1 == i._nLevel) i.showGuide(), i.finishStartupInteraction();
                    else {
                        var c = i.showDifficultyHint();
                        "false" != __m5.GameApp.storage.get(x.QkMvy("Part3PlayAct", i._nLevel)) ? i.scheduleOnce(function() {
                            o() && (__m5.GameApp.storage.set("Part3PlayAct" + i._nLevel, "false"), i.part3ItemMgr.showAllAct(function() {
                                o() && i.finishStartupInteraction()
                            }))
                        }, 1.5 * !!c) : i.finishStartupInteraction(), 2 == i._nLevel && i.scheduleOnce(function() {
                            o() && __m5.GameApp.Layer.open(__m4.ViewName.Level2TipPopup)
                        }, .2)
                    }
                    i.markReady();
                    var u = null == __m12.platform.isDyDirectPlay ? void 0 : __m12.platform.isDyDirectPlay();
                    1 !== (null == u ? void 0 : u.type) || __m22.gameModel.hasShowedPlayHint || (__m22.gameModel.hasShowedPlayHint = !0, null == __m12.platform.reportDyDirectPlayReady || __m12.platform.reportDyDirectPlayReady())
                }
            }
        })
    }, e2.finishStartupInteraction = function(e) {
        var t = this;
        if (!this._itemVisualInteractive) {
            var n = this._progressGeneration,
                x = this._itemVisualDiagnostics,
                i = function() {
                    var i;
                    null == (i = t.node) || !i.isValid || t._progressLoadFailed || n !== t._progressGeneration || x !== t._itemVisualDiagnostics || t._itemVisualInteractive || (t._itemVisualInteractive = !0, t._startupPending = !1, __m24.touchBlockManager.closeBlock(), t._retryBoard = null, t.scheduleOnce(function() {
                        var e;
                        null != (e = t.node) && e.isValid && !1 !== t.node.activeInHierarchy && n === t._progressGeneration && t._progressReady && !t._progressLoadFailed && t.eGameState === __m6.EGameState.Playing && __m36.nextLevelPrefetch.enterGameplay(t._nLevel)
                    }, 1), null == e || e())
                },
                r = function() {
                    x ? x.beforeInteraction(i) : i()
                };
            this._backgroundStart ? this._backgroundStart.then(function(e) {
                e && r()
            }).catch(function(e) {
                x === t._itemVisualDiagnostics && t.failPreparation(e)
            }) : r()
        }
    }, e2.pauseNextLevelPrefetch = function() {
        var e;
        __m36.nextLevelPrefetch.setForeground(!1), this._itemVisualForeground = !1, null == (e = this._itemVisualDiagnostics) || e.setForeground(!1)
    }, e2.resumeNextLevelPrefetch = function() {
        var e;
        __m36.nextLevelPrefetch.setForeground(!0), this._itemVisualForeground = !0, null == (e = this._itemVisualDiagnostics) || e.setForeground(!0)
    }, e2.hidePlayHint = function() {
        var e = null == __m12.platform.isDyDirectPlay ? void 0 : __m12.platform.isDyDirectPlay();
        1 === (null == e ? void 0 : e.type) && __m26.analytics.trackLogin("zhiwan", __m22.gameModel.getMaxCurLevel(), "fufang", !0)
    }, e2.canInteractWithBoard = function() {
        return this.eGameState === __m6.EGameState.Playing && !this._startupPending && !this._settlementPending
    }, e2.updateBackground = function(e, t) {
        var n, x = this,
            i = __m7.getLevelConfigByLevel(this._nLevel);
        __m15.uiUtil.setLabelText(this.node, "ndAdapterUI/levelName", "第" + this._nLevel + "关\n" + (i.name || ""));
        var r = ++this._backgroundLoadVersion,
            a = "texture/gamebg/" + i.bg,
            o = __m15.uiUtil.getNode(this.node, "ndPart3/imgBg");
        this._backgroundSprite = o.getComponent(__m1.Sprite);
        var c = null == (n = this._itemResourceLoader) ? void 0 : n.get("background:" + i.bg);
        (null != c && c.isValid ? Promise.resolve(c) : __m44.levelBackgroundAssets.load(i.bg)).then(function(t) {
            if (r === x._backgroundLoadVersion && x.node.isValid && null != o && o.isValid) {
                if (__m44.levelBackgroundAssets.isPrefab(t)) null != x._backgroundView || (x._backgroundView = new __m45.LevelBackgroundView), n = x._backgroundView.mount(t, o, {
                    level: x._nLevel
                }), x._backgroundSprite.spriteFrame = null, x._backgroundSprite.enabled = !1, x.releaseBackgroundSpriteFrame(x._backgroundSpriteFrame), x._backgroundSpriteFrame = null, o.getComponent(__m1.UITransform).setContentSize(n.width, n.height);
                else {
                    null == (i = x._backgroundView) || i.dispose(), x._backgroundView = null, x._backgroundSprite.enabled = !0, n = t;
                    var n, i, a = x._backgroundSpriteFrame;
                    t !== a && (t.addRef(), x._backgroundSpriteFrame = t, x._backgroundSprite.spriteFrame = t, x.releaseBackgroundSpriteFrame(a))
                }
                var c = __m15.uiUtil.getNode(x.node, "ndPart3"),
                    u = c.getComponent(__m1.UITransform),
                    widget = c.getComponent(__m1.Widget);
                c.setScale(__m1.Vec3.ONE), widget.enabled = !0, widget.updateAlignment();
                var availW = u.width,
                    parentH = c.parent.getComponent(__m1.UITransform).height,
                    fit = Math.max(availW / n.width, parentH / n.height);
                (fit > 0) || (fit = 1), u.width = n.width, u.height = n.height, c.setScale(new __m1.Vec3(fit, fit, fit)), c.setPosition(c.position.x, 0, 0), widget.enabled = !1;
                var l = c.getComponent(__m1.ScrollView).content.getComponent(__m1.UITransform);
                l.width = n.width, l.height = n.height, e()
            }
        })["catch"](function(n) {
            r === x._backgroundLoadVersion && x.node.isValid && (console.error("[GameLayer] background load failed: " + a, n), t ? t(n) : e())
        })
    }, e2.releaseSceneCapture = function(e) {
        void 0 === e && (e = this.tSceneData), e && (this.tSceneData === e && (this.tSceneData = null), this.releaseCaptureAfterDraw(e))
    }, e2.releaseWinSceneCapture = function(e) {
        void 0 === e && (e = this.tWinSceneData), e && (this.tWinSceneData === e && (this.tWinSceneData = null), this.releaseCaptureAfterDraw(e))
    }, e2.releaseCaptureAfterDraw = function(e) {
        __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
            return e.release()
        })
    }, e2.releaseBackgroundSpriteFrame = function(e) {
        e && __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
            return e.decRef()
        })
    }, e2.prepareLevelItems = function(e, t, x) {
        var i, r, a, c, u, f, l, d, h = this;
        void 0 === x && (x = "enter"), this._progressGeneration++, this._retryBoard = function() {
            return h.prepareLevelItems(e, t, x)
        }, this._progressLoadFailed = !1, null == (r = this._itemResourceLoader) || r.cancel(), null == (a = this._backgroundView) || a.cancel(), this._backgroundStart = null, null == (c = this._itemVisualDiagnostics) || c.dispose(), this._itemVisualInteractive = !1;
        var b = null == (u = this._entryPreparation) ? void 0 : u.take(this, this._nLevel);
        this._entryPreparation = null;
        var v = this._itemVisualDiagnostics = new __m42.LevelItemVisualDiagnostics({
            level: this._nLevel,
            mode: e ? "restore" : x,
            entryId: null != (f = null == b ? void 0 : b.entryId) ? f : null == (l = this._levelEntry) ? void 0 : l.id,
            canCheck: function() {
                var e;
                return h._itemVisualDiagnostics === v && (null == (e = h.node) ? void 0 : e.isValid) && h.eGameState === __m6.EGameState.Playing && h._progressReady && !h._progressLoadFailed
            },
            collect: function(e) {
                var t, n;
                return __m43.collectLevelItemVisuals({
                    root: h.node,
                    board: h.part3ItemMgr,
                    slots: h.part2ItemMgr,
                    content: null != (t = null == (n = h._levelConfig) ? void 0 : n.content) ? t : [],
                    phase: e,
                    beforeInteraction: !h._itemVisualInteractive
                })
            }
        });
        v.setForeground(this._itemVisualForeground), v.setSuspended(this._isWatchingVideoAd), this.eGameState = __m6.EGameState.None;
        var p = this._itemResourceLoader = null != (d = null == b ? void 0 : b.loader) ? d : new __m38.LevelResourceLoader(this, this._nLevel, this._levelEntry),
            m = (i = __m0.asyncToGenerator(function() {
                var t;
                return n._(this, function(n) {
                    return [2, null != (t = null == b ? void 0 : b.ready) ? t : p.load(__m39.buildLevelResourceTasks(h._nLevel, e, v.entryId))]
                })
            }), function() {
                return i.apply(this, arguments)
            });
        this._itemResourcesReady = e1.xZads(m).then(function(e) {
            var n, x;
            e && null != (n = h.node) && n.isValid && h._itemResourceLoader === p && (__m24.touchBlockManager.openBlock(), h._endBoardStage = null == (x = h._levelEntry) ? void 0 : x.stage("board"), t())
        }).catch(function(e) {
            var t;
            h._itemResourceLoader === p && null != (t = h.node) && t.isValid && h.failPreparation(e)
        })
    }, e2.startGame = function(e, t) {
        var n, x, i, r = this;
        void 0 === e && (e = !1), void 0 === t && (t = null), this._startupPending = !0, this._backgroundStart = null;
        var a = this._itemVisualDiagnostics;
        this._settlementPending = !1, __m36.nextLevelPrefetch.leaveGameplay(), this._progressReady = !1, this._progressConfig = null, this._progressItemIndices.clear(), this._lastSavedProgress = null, this._progressTick = 0, this._progressLoadFailed = !1;
        var o = ++this._progressGeneration;
        this._restoredProgress = t, this._bCheckFail = !1, this._nCheckFailTime = 0, this._fillBasketRequest = null, this.nHintCount = 3, this.nHintTime = 0, this.bLastPart2Hint = !1;
        for (var c = 0; c < this.tProp.length; c++) this.tProp[c] = 0;
        null == (n = this._cancelPhotoPopup) || n.call(this), __m5.GameApp.Layer.remove(__m4.ViewName.PhotoPopup, !0), this.part1ItemMgr.clear(), this.part2ItemMgr.clear(), this.part3ItemMgr.clear(), this._nCurTime = 0, this._photoPopupOpen = !1, this._waitingForPhoto = !1, this._photoAutoCollectTime = 0, this._zsReviveCount = 0, this.eGameState = __m6.EGameState.Playing;
        var u = this._levelConfig = __m7.getLevelConfig(),
            f = null != (x = this._levelEntry) && x.active ? this._levelEntry.id : null;
        __m46.crySession.restart(this._nLevel, u && u.cryRate || 0, u), this._cryFull = !1, __m47.setupHud(this, t);
        var
            l = !f || f !== this._lastReportedEntryId;
        if (this._lastReportedEntryId = f, l && (__m29.default.config.operator == __m29.EOperator.Zy || __m29.default.config.operator == __m29.EOperator.Zy_1) && __m30.reporter.reportEnterLv(this._nLevel), l && (!e || __m29.default.config.operator != __m29.EOperator.Zs)) {
            var d = {
                level_id: this._nLevel,
                stamina_value: __m22.gameModel.nEnergy,
                enter_level_name: u.levelName
            };
            __m29.default.config.operator == __m29.EOperator.Zs && (d.mode = "主玩法"), __m12.platform.GameMiniTrack("LEVEL_ENTER", d)
        }
        this._zsLosePending = !1, t && (this._nCurTime = t.elapsed, this.tProp = [].concat(t.props), this.nHintCount = t.hints, this.bLastPart2Hint = t.lastSlotHint, this._zsReviveCount = t.reviveCount), this.part2ItemMgr.startGame(), this._slotsReady = t ? this.part2ItemMgr.restoreProgress(t.slots)["catch"](function(e) {
            var t, n;
            null != (t = r.node) && t.isValid && o === r._progressGeneration && (r._progressReady = !1, null == a || a.constructionFailed(e, "slot_restore"), null != (n = r._levelEntry) && n.active && r._retryBoard ? r.failPreparation(e) : (r._progressLoadFailed = !0, r.failPreparation(e), __m24.touchBlockManager.closeBlock(), __m5.GameApp.Layer.toast("恢复进度失败，存档已保留，请重新登录后重试"), __m5.GameApp.Layer.replaceAsync(__m4.ViewName.GameLayer, __m4.ViewName.HomeLayer)))
        }) : null, this.part3ItemMgr.startGame(t ? t.remaining.map(function(e) {
            return u.content[e]
        }) : u.content, u.bgPosX, function(e) {
            a === r._itemVisualDiagnostics && o === r._progressGeneration && (null == a || a.constructionFailed(e), r.failPreparation(e))
        }), t && (this.part3ItemMgr.nTotalNum = t.totalItems), this.part1ItemMgr.startGame(u.order, null == (i = t) ? void 0 : i.orders)
    }, e2.discardProgress = function() {
        this._progressReady = !1, __m35.levelProgress.clear()
    }, e2.setProgressSavingEnabled = function(e) {
        this._progressSavingEnabled = e, e && this.saveProgress()
    }, e2.saveProgress = function() {
        this.trySaveProgress(!0)
    }, e2.trySaveProgress = function(e) {
        var t = this;
        if (this._progressSavingEnabled && this._progressReady && !this._progressPaused && __m35.levelProgress.canSave && this.eGameState === __m6.EGameState.Playing && !this._photoPopupOpen && this.part3ItemMgr) {
            if (!this._progressConfig) {
                if (this._progressConfig = __m35.prepareLevelProgressConfig(this._levelConfig), !this._progressConfig) return;
                this._levelConfig.content.forEach(function(e, n) {
                    return t._progressItemIndices.set(e, n)
                })
            }
            var n = Math.floor(this._nCurTime),
                x = this._lastSavedProgress;
            if (!(x && this._progressStoreRevision === __m35.levelProgress.revision && x.level === this._nLevel && x.totalItems === this.part3ItemMgr.nTotalNum && x.hints === this.nHintCount && x.lastSlotHint === this.bLastPart2Hint && x.reviveCount === this._zsReviveCount && x.props.length === this.tProp.length && x.props.every(function(e, n) {
                    return e === t.tProp[n]
                }) && x.remaining.length === this.part3ItemMgr.tItems.length && this.part3ItemMgr.tItems.every(function(e, n) {
                    return t._progressItemIndices.get(e.data) === x.remaining[n]
                }) && this.part1ItemMgr.matchesProgress(x.orders) && this.part2ItemMgr.matchesProgress(x.slots) && (n === x.elapsed || !e && n >= x.elapsed && n - x.elapsed < 5)) && this.part3ItemMgr.bCanTouch && !this.part3ItemMgr.existFly() && !this.part3ItemMgr.tItems.some(function(e) {
                    return !e.ndImg || e.node.bShaking
                })) {
                var i = this.part1ItemMgr.getProgress(),
                    r = this.part2ItemMgr.getProgress();
                if (i && r) {
                    var a = {
                        version: 1,
                        level: this._nLevel,
                        config: this._progressConfig,
                        remaining: this.part3ItemMgr.tItems.map(function(e) {
                            var n;
                            return null != (n = t._progressItemIndices.get(e.data)) ? n : -1
                        }),
                        orders: i,
                        slots: r,
                        elapsed: n,
                        props: [].concat(this.tProp),
                        hints: this.nHintCount,
                        lastSlotHint: this.bLastPart2Hint,
                        reviveCount: this._zsReviveCount,
                        totalItems: this.part3ItemMgr.nTotalNum
                    };
                    __m35.levelProgress.save(a) && (this._lastSavedProgress = a, this._progressStoreRevision = __m35.levelProgress.revision)
                }
            }
        }
    }, e2.restartGame = function() {
        return this.changeLevel("restart", this._nLevel)
    }, e2.hasNextLevel = function() {
        return __m29.INFINITE_LEVEL || this._nLevel < __m22.gameModel.getMaxCurLevel()
    }, e2.startNextLevel = (B = __m0.asyncToGenerator(function(e) {
        var t, x, i;
        return n._(this, function(n) {
            return (void 0 === e && (e = null), null != (t = this._levelEntry) && t.active) ? [2, !1] : null != e || this.hasNextLevel() ? (i = null != (x = e) ? x : __m22.gameModel.getCurLevel(), [2, this.changeLevel("next", i)]) : [2, this.openCompletedLevelList()]
        })
    }), function(e) {
        return B.apply(this, arguments)
    }), e2.openCompletedLevelList = (eq = __m0.asyncToGenerator(function() {
        return n._(this, function(e) {
            switch (e.label) {
                case 0:
                    return [4, __m37.showSettlementNotice("您已完成当前所有关卡！\n新关卡正在赶来，您可以重玩之前的关卡，挑战更高星级。", "返回选关", this, {
                        reminderTitle: "恭喜通关",
                        failureMessage: "通关提示加载失败，请再点一次下一关"
                    })];
                case 1:
                    if (!e.sent() || !this.isValid) return [2, !1];
                    e.label = 2;
                case 2:
                    return e.trys.push([2, 4, , 5]), [4, __m41.openEntryView(__m4.ViewName.LevelLayer, {
                        focusFirstMissingStar: !0
                    }, this)];
                case 3:
                    return [2, (e.sent(), __m5.GameApp.Layer.remove(__m4.ViewName.GameLayer), !0)];
                case 4:
                    return e.sent(), [2, (this.isValid && __m5.GameApp.Layer.toast("选关页加载失败，请再点一次下一关"), !1)];
                case 5:
                    return [2]
            }
        })
    }), function() {
        return eq.apply(this, arguments)
    }), e2.changeLevel = (eJ = __m0.asyncToGenerator(function(e, t) {
        var x, i, r, a, o, c, u, f;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (r = this, null != (x = this._levelEntry) && x.active) return [2, !1];
                    if (this._settlementPending) return [2, (__m5.GameApp.Layer.toast("本局正在结算，请稍候"), !1)];
                    if (this.eGameState === __m6.EGameState.Playing && (this._bCheckFail || this.part1ItemMgr.bWaitNextOrder || this.part1ItemMgr.existOrderTransition() || this.part3ItemMgr.existFly() || this.part2ItemMgr.existFly() || this.part2ItemMgr.tItems.some(function(e) {
                            return e.isImageLoading
                        }))) return [2, (__m5.GameApp.Layer.toast("正在处理棋盘上的物品，请稍后再试"), !1)];
                    o = (a = this._levelEntry = __m40.levelEntryFeedback.begin(e, t)).stage("request"), this.saveProgress(), u = this._progressPaused, this._progressPaused = !0, n.label = 1;
                case 1:
                    return n.trys.push([1, 3, 4, 5]), [4, __m22.gameModel.requestStartLevel(t)];
                case 2:
                    return c = n.sent(), [3, 5];
                case 3:
                    return f = n.sent(), console.warn("[GameLayer] 未收到开局确认", f), c = __m22.EGameLevelStartResult.OutcomeUnknown, [3, 5];
                case 4:
                    return this._progressPaused = u, [7];
                case 5:
                    return [2, (c === __m22.EGameLevelStartResult.Success && (this._progressReady = !1), a.active && null != (i = this.node) && i.isValid ? c !== __m22.EGameLevelStartResult.Success ? (o("fail"), a.fail(__m22.EGameLevelStartResult[c]), "next" === e && c === __m22.EGameLevelStartResult.MaxLevelExceeded ? this.openCompletedLevelList() : (__m5.GameApp.Layer.toast(__m22.startLevelFailureMessage(c)), c === __m22.EGameLevelStartResult.InsufficientEnergy && __m5.GameApp.Layer.open(__m4.ViewName.AddEnergyPopup, {}), !1)) : (o(), this._nLevel = __m22.gameModel.getCurLevel(), this.showTransition(), "restart" === e ? (this.confirmZsLevelLose("restart"), __m26.analytics.trackRestartLevel(this._nLevel)) : __m26.analytics.trackStartLevel(this._nLevel), this.prepareLevelItems(null, function() {
                        "restart" === e ? r.startGame(!0) : r.updateBackground(function() {
                            return r.startGame()
                        }, function(e) {
                            return r.failPreparation(e)
                        })
                    }, e), !0) : (a.cancel("view_destroyed"), !1))]
            }
        })
    }), function(e, t) {
        return eJ.apply(this, arguments)
    }), e2.showTitleAct = function() {
        var e = __m7.getLevelConfigByLevel(this._nLevel),
            t = __m15.uiUtil.setNodeVisible(this.node, "ndTitleImg", !0),
            n = __m15.uiUtil.setLabelText(this.node, "ndTitleImg/Label", e.name);
        n.getComponent(__m1.Label).updateRenderData(), t.getComponent(__m1.UITransform).contentSize = __m1.size(n.getComponent(__m1.UITransform).width + 50, 40);
        var x = t.getComponent(__m1.UIOpacity) || t.addComponent(__m1.UIOpacity);
        __m1.tween(x).set({
            opacity: 0
        }).to(.3, {
            opacity: 255
        }).delay(1).to(.3, {
            opacity: 0
        }).call(function() {
            t.active = !1
        }).start()
    }, e2.showDifficultyHint = function() {
        if (!__m6.getDifficultyState(this._nLevel)) return !1;
        var e = __m15.uiUtil.getNode(this.node, "ndDifficulty");
        e.active = !0, e.position = new __m1.Vec3(0, -100, 0), __m1.tween(e).to(.3, {
            position: new __m1.Vec3(0, 0, 0)
        }, {
            easing: "quadIn"
        }).delay(1).to(.3, {
            position: new __m1.Vec3(0, 100, 0)
        }, {
            easing: "quadIn"
        }).call(function() {
            e.active = !1
        }).start();
        var t = e.getComponent(__m1.UIOpacity) || e.addComponent(__m1.UIOpacity);
        return __m1.tween(t).set({
            opacity: 0
        }).to(.3, {
            opacity: 255
        }, {
            easing: "quadIn"
        }).delay(1).to(.3, {
            opacity: 0
        }, {
            easing: "quadIn"
        }).start(), !0
    }, e2.checkPart3Fly = function(e) {
        var t = this;
        this.compGuide && this.compGuide.bInGuide && (__m15.uiUtil.setNodeVisible(this.node, "ndGuide1", !1), __m15.uiUtil.setNodeVisible(this.node, "ndGuide2", !1), this._guideTapped = !0, this.compGuide.stopArrowAct());
        var n = e.nType,
            x = this.part1ItemMgr.getFlyDest(n);
        if (x) {
            var i = __m1.instantiate(this.ndCorrect);
            return i.parent = this.node, i.active = !0, i.setWorldPosition(e.node.worldPosition.clone().add3f(0, 50, 0)), __m20.AnimationUtil.playAnimation(i, null, function() {
                i.destroy()
            }), this.part3ItemMgr.flyToPart1(e, x.node, function(e) {
                t.part1ItemMgr.flyFinish(e, x.nIndex)
            }), {
                nFlyPos: 1,
                bLast: x.nCurCount_2 == x.nTotalCount
            }
        }
        var r = this.part2ItemMgr.getFlyDest();
        return r ? (r.readyFly(e.strID), this.part2ItemMgr.existNilItem_Touch() || (this.part3ItemMgr.bCanTouch = !1, this.scheduleOnce(function() {
            t.part3ItemMgr.bCanTouch = !0
        }, 1)), this.part3ItemMgr.flyToPart2(e, r.node, function(e, t, n) {
            r.flyFinish(e, t, n)
        }), {
            nFlyPos: 2
        }) : (this.gameFail(__m6.EGameState.Fail), {
            nFlyPos: 0
        })
    }, e2.checkPart2Fly = function(e) {
        var t = this,
            n = e.nType,
            x = this.part1ItemMgr.getFlyDest(n);
        return !!x && (this.part2ItemMgr.flyToPart1(e, x.node, function(e) {
            t.part1ItemMgr.flyFinish(e, x.nIndex)
        }), !0)
    }, e2.notifyPart2NextOrder = function(e) {
        this.part2ItemMgr.nextOrder(e)
    }, e2.skillFillBasket = (eK = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a, o, u, f;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (t = this, !(!this._fillBasketRequest && this.eGameState === __m6.EGameState.Playing && __m1.isValid(null == e ? void 0 : e.node, !0) && e.canFill())) return [3, 5];
                    if (!((x = function() {
                            return t.part3ItemMgr.tItems.filter(function(t) {
                                return !t.isSpecial && t.ndImg && __m1.isValid(t.node, !0) && t.nType === e.nType && t.eState !== __m6.EItemState.Fly && !t.node.bShaking
                            })
                        })().length < e.nTotalCount - e.nCurCount_2)) return [3, 1];
                    return __m5.GameApp.Layer.toast("物品正在移动，请稍后再试"), [3, 5];
                case 1:
                    if (i = e.orderRevision, "false" !== __m5.GameApp.storage.get(__m6.EGameKey.FirstGetOut, "true")) return [2, (__m5.GameApp.storage.set(__m6.EGameKey.FirstGetOut, "false"), void __m5.GameApp.Layer.open(__m4.ViewName.FirstPromptPopup, {
                        nType: __m6.EFirstPrompt.GetOut,
                        fDo: function() {
                            __m1.isValid(t.node, !0) && e.orderRevision === i && t.skillFillBasket(e)
                        }
                    }))];
                    r = {}, this._fillBasketRequest = r, n.label = 2;
                case 2:
                    return n.trys.push([2, , 4, 5]), [4, __m18.watchRewardVideo("fillBasket", "fillBasket", "观看完整视频后可装满此储物篮")];
                case 3:
                    if (!(n.sent() && this._fillBasketRequest === r && __m1.isValid(this.node, !0) && this.eGameState === __m6.EGameState.Playing && __m1.isValid(e.node, !0) && e.orderRevision === i && e.canFill())) return [2];
                    for (__m26.analytics.trackUseProp("fillBasket"), this.tProp[2]++, o = x().reverse().slice(0, e.nTotalCount - e.nCurCount_2), u = __m0.createForOfIteratorHelperLoose(o); !(a = u()).done;)(f = a.value).eState = __m6.EItemState.Fly, e.nCurCount_2++, this.part3ItemMgr.flyToPart1(f, e.node, function(n) {
                        __m1.isValid(t.node, !0) && e.orderRevision === i && t.part1ItemMgr.flyFinish(n, e.nIndex)
                    });
                    return e.updateFillButton(), [3, 5];
                case 4:
                    return this._fillBasketRequest === r && (this._fillBasketRequest = null), [7];
                case 5:
                    return [2]
            }
        })
    }), function(e) {
        return eK.apply(this, arguments)
    }), e2.getHintType = function() {
        return this.part1ItemMgr.getHintType()
    }, e2.formatTime = function(e) {
        var t = Math.max(0, Math.floor(e));
        return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0")
    }, e2.update = function(e) {
        var t, n = this;
        if (!this._isWatchingVideoAd && !this._progressPaused && (this._progressTick += e, this._progressTick >= .25 && (this._progressTick = 0, this.trySaveProgress(!1)), this.eGameState == __m6.EGameState.Playing && !this._startupPending)) {
            var cry = __m7.getLevelConfig();
            __m46.crySession.level !== this._nLevel && (this._cryFull = !1), __m46.crySession.begin(this._nLevel, cry && cry.cryRate || 0, cry), __m47.tickHud(this), __m48.tick(this.part3ItemMgr, e), __m46.crySession.observe(this, e) && (this._cryFull = !0), this._cryFull && this.gameFail(__m6.EGameState.TimeOut), this._bCheckFail && (this._nCheckFailTime += e, this._nCheckFailTime > .1 && (this._nCheckFailTime = 0, this.part3ItemMgr.existFly() || this.part2ItemMgr.existFly() || (this._bCheckFail = !1, this._cryFull || __m46.crySession.value >= 100 ? this.gameFail(__m6.EGameState.TimeOut) : this.part2ItemMgr.existNilItem() || this.gameFail(__m6.EGameState.Fail)))), this._photoPopupOpen || this._waitingForPhoto || (this._nCurTime += e);
            var x = this.part3ItemMgr.tItems;
            if (this._waitingForPhoto && !this._photoPopupOpen && this.part3ItemMgr.bCanTouch && x.length > 0 && x.every(function(e) {
                    return e.itemKind === __m34.ESceneItemKind.Photo
                })) {
                if (this._photoAutoCollectTime += e, this._photoAutoCollectTime >= 3) {
                    var i = x.find(function(e) {
                        return e.eState === __m6.EItemState.Normal && __m1.isValid(e.ndImg, !0) && !n.part3ItemMgr.isCovered(e, e.getRect(), e.getSiblingIndex())
                    });
                    i && (this._photoAutoCollectTime = 0, this.part3ItemMgr.checkFly(i))
                }
            } else this._photoAutoCollectTime = 0;
            this.nHintCount > 0 && !this.bInGuide && null == (null == (t = this.part3ItemMgr) ? void 0 : t.objHint) && (this.nHintTime += e, this.nHintTime >= 15 && (this.nHintTime = 0, this.nHintCount--, this.part3ItemMgr.changeHintState(!0)))
        }
    }, e2.gameFail = function(e) {
        if (this.eGameState === __m6.EGameState.Playing && !this._settlementPending) {
            if (this.part1ItemMgr.bWaitNextOrder) return this._bCheckFail = !0, !1;
            if (this.part2ItemMgr.existFly() || this.part3ItemMgr.existFly()) return this._bCheckFail = !0, !1;
            __m24.touchBlockManager.closeBlock();
            var t = this.part2ItemMgr.partCount < __m6.PART2_TOTAL_COUNT;
            this._zsLosePending = __m29.default.config.operator == __m29.EOperator.Zs && t;
            var n = {
                ad_cnt: this.tProp[0] + this.tProp[1] + this.tProp[2],
                duration: Math.ceil(this._nCurTime),
                level_id: this._nLevel,
                stamina_value: __m22.gameModel.nEnergy
            };
            if (__m29.default.config.operator == __m29.EOperator.Zs && (n.progress = this.getZsLevelProgress(), n.is_revive_show = t, n.revive_count = this._zsReviveCount), __m12.platform.GameMiniTrack("LEVEL_LOSE", n), this._settlementPending = !0, this.eGameState = e, this.finishLevel(), __m29.default.config.operator == __m29.EOperator.Zy || __m29.default.config.operator == __m29.EOperator.Zy_1) {
                var x = Math.floor(this.part3ItemMgr.tItems.length / this.part3ItemMgr.nTotalNum * 100) / 100;
                __m30.reporter.reportGameLose(this._nLevel, x)
            }
            this.completeSettlement(!1)
        }
    }, e2.checkGameWin = function() {
        this.part1ItemMgr.checkGameWin()
    }, e2.showPhotoAcquisition = function(e, t) {
        var n = this;
        this._photoAutoCollectTime = 0, this._photoPopupOpen = !0, this.part3ItemMgr.bCanTouch = !1;
        var x = !1,
            i = function(t) {
                var i;
                void 0 === t && (t = !0), x || (x = !0, n._cancelPhotoPopup = null, n._photoPopupOpen = !1, null != (i = n.node) && i.isValid && (n.part3ItemMgr.bCanTouch = !0, e(t)))
            };
        this._cancelPhotoPopup = function() {
            return i(!1)
        }, __m41.openWaitingView(__m4.ViewName.PhotoPopup, {
            level: this._nLevel,
            acquisition: !0,
            sourcePhoto: t,
            onClosed: function() {
                return i(!0)
            },
            onCancelled: function() {
                return i(!1)
            }
        }, this, "正在打开收集到的相片")["catch"](function() {
            x || (i(!1), n.isValid && __m5.GameApp.Layer.toast("相片加载失败，请重新点击相片"))
        })
    }, e2.gameWin = function(e) {
        if (void 0 === e && (e = !1), this.eGameState === __m6.EGameState.Playing && !this._settlementPending) {
            if (e) {
                var t;
                this._photoPopupOpen && (null == (t = this._cancelPhotoPopup) || t.call(this), __m5.GameApp.Layer.remove(__m4.ViewName.PhotoPopup, !0))
            } else {
                if (this.part3ItemMgr.hasPendingSpecialItems()) return void(this._waitingForPhoto = !0);
                if (this._photoPopupOpen) return
            }
            this._waitingForPhoto = !1, __m24.touchBlockManager.closeBlock();
            var n = {
                ad_cnt: this.tProp[0] + this.tProp[1] + this.tProp[2],
                duration: Math.ceil(this._nCurTime),
                level_id: this._nLevel,
                stamina_value: __m22.gameModel.nEnergy
            };
            __m29.default.config.operator == __m29.EOperator.Zs && (n.progress = this.getZsLevelProgress(), n.revive_count = this._zsReviveCount), __m12.platform.GameMiniTrack("LEVEL_PASS", n), this._zsLosePending = !1, this._settlementPending = !0, this.eGameState = __m6.EGameState.Win, this.playPrefabBackgroundWinSound(), this.finishLevel(), (__m29.default.config.operator == __m29.EOperator.Zy || __m29.default.config.operator == __m29.EOperator.Zy_1) && __m30.reporter.reportGamePass(this._nLevel), this.completeSettlement(!0)
        }
    }, e2.playPrefabBackgroundWinSound = function() {
        var e, t = null == (e = this._backgroundView) ? void 0 : e.node;
        null != t && t.isValid && __m5.GameApp.audio.playEffect(__m25.Sound.woman)
    }, e2.completeSettlement = (eY = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a, o, c, u, f, l, d, h, b, v;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    return i = this, r = this._nLevel, a = Math.ceil(this._nCurTime), o = this._progressReady, c = this._progressGeneration, this._progressReady = !1, u = function() {
                        var e;
                        return !(null == (e = i.node) || !e.isValid) && c === i._progressGeneration
                    }, [4, Promise.all([__m37.settleLevel({
                        version: 1,
                        level: r,
                        isWin: e,
                        useTime: a
                    }, this, u), null != (t = null == (x = this._backgroundView) ? void 0 : x.play(e ? "onGameWin" : "onGameFail", {
                        level: r,
                        timedOut: this.eGameState === __m6.EGameState.TimeOut
                    })) ? t : Promise.resolve(!0)])];
                case 1:
                    if (l = (f = n.sent())[0], d = f[1], !u()) return [3, 11];
                    if (!l) return [3, 9];
                    if (!d) return [3, 8];
                    if (this._settlementPending = !1, this._progressReady = !e && o, e && !__m21.ENABLE_SERVER_LOGIN && __m22.gameModel.setCurLevel(r + 1), h = null, !e) return [3, 3];
                    return [4, this.captureWinScene()];
                case 2:
                    if (h = n.sent(), !u()) return [2, void(null == (b = h) || b.release())];
                    this.releaseWinSceneCapture(), this.tWinSceneData = h, n.label = 3;
                case 3:
                    v = {
                        level: r,
                        nCurTime: a
                    }, h && (v.winSceneData = h), n.label = 4;
                case 4:
                    return n.trys.push([4, 6, , 8]), [4, __m41.openWaitingView(e ? __m4.ViewName.WinPopup : __m4.ViewName.FailPopup, v, this, "正在打开关卡结算页")];
                case 5:
                case 7:
                    return n.sent(), [3, 8];
                case 6:
                    if (n.sent(), !u()) return [2];
                    return __m5.GameApp.Layer.toast("结算页加载失败，正在返回首页"), [4, this.returnHomeAfterSettlement()];
                case 8:
                    return [3, 11];
                case 9:
                    return [4, this.returnHomeAfterSettlement()];
                case 10:
                    n.sent(), n.label = 11;
                case 11:
                    return [2]
            }
        })
    }), function(e) {
        return eY.apply(this, arguments)
    }), e2.returnHomeAfterSettlement = (eQ = __m0.asyncToGenerator(function() {
        return n._(this, function(e) {
            switch (e.label) {
                case 0:
                    return e.trys.push([0, 2, , 3]), [4, __m41.openWaitingView(__m4.ViewName.HomeLayer, {}, this, "正在返回首页")];
                case 1:
                    return e.sent(), __m5.GameApp.Layer.remove(__m4.ViewName.GameLayer), [3, 3];
                case 2:
                    return e.sent(), this.isValid && __m5.GameApp.Layer.toast("首页加载失败，请重新进入游戏"), [3, 3];
                case 3:
                    return [2]
            }
        })
    }), function() {
        return eQ.apply(this, arguments)
    }), e2.captureWinScene = (e$ = __m0.asyncToGenerator(function() {
        var e, t, x, i;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (null == (t = null == (e = this._backgroundView) ? void 0 : e.node) || !t.isValid) return [2, null];
                    n.label = 1;
                case 1:
                    if (n.trys.push([1, 6, , 7]), !(__m1.sys.isBrowser && !__m28.EDITOR)) return [3, 3];
                    return [4, __m27.NodeCaptureUtil_Web.captureNode(t, !0)];
                case 2:
                    return x = n.sent(), [3, 5];
                case 3:
                    return [4, __m16.NodeCaptureUtil.captureNode(t)];
                case 4:
                    x = n.sent(), n.label = 5;
                case 5:
                    return [2, x];
                case 6:
                    return i = n.sent(), [2, (console.warn("[GameLayer] win scene capture failed:", i), null)];
                case 7:
                    return [2]
            }
        })
    }), function() {
        return e$.apply(this, arguments)
    }), e2.resumeAfterFailure = (e0 = __m0.asyncToGenerator(function(e) {
        var t, x, i, r, a;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (this._settlementPending || this.eGameState !== __m6.EGameState.Fail && this.eGameState !== __m6.EGameState.TimeOut) return [3, 4];
                    t = this._progressGeneration, x = __m24.touchBlockManager.acquireBlock(), n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), [4, null != (i = null == (r = this._backgroundView) ? void 0 : r.play("onGameResume", {
                        level: this._nLevel
                    })) ? i : Promise.resolve(!0)];
                case 2:
                    if (!n.sent() || null == (a = this.node) || !a.isValid || t !== this._progressGeneration) return [2];
                    return this.part2ItemMgr.unlock(), this.part3ItemMgr.bCanTouch = !0, this.eGameState = __m6.EGameState.Playing, this._cryFull = !1, __m46.crySession.calm(), this.trackZsLevelRevive(), this.saveProgress(), null == e || e(), [3, 4];
                case 3:
                    return x(), [7];
                case 4:
                    return [2]
            }
        })
    }), function(e) {
        return e0.apply(this, arguments)
    }), e2.finishLevel = function() {
        this.part3ItemMgr.bCanTouch = !1, __m36.nextLevelPrefetch.leaveGameplay()
    }, e2.bindLayoutSample = function() {
        var e, t = null == (e = __m1.director.getScene()) ? void 0 : e.getComponentInChildren(__m1.Canvas);
        t && (this._layoutSampleNode = t.node, t.node.on(__m1.NodeEventType.TOUCH_START, this.onLayoutSample, this, !0))
    }, e2.unbindLayoutSample = function() {
        this._layoutSampleNode && this._layoutSampleNode.isValid && this._layoutSampleNode.off(__m1.NodeEventType.TOUCH_START, this.onLayoutSample, this, !0), this._layoutSampleNode = null
    }, e2.onLayoutSample = function(e) {
        var t = __m1.view.getVisibleSize();
        if (!(t.width <= 0 || t.height <= 0)) {
            var n = e.getUILocation();
            __m9.Part2ItemMgr.sampleLayoutTap(n.x / t.width, n.y / t.height) && __m10.Part3ItemMgr.paintLayoutPanel()
        }
    }, e2.onDestroy = function() {
        if (this._retryBoard && null != (e = this._levelEntry) && e.active && __m24.touchBlockManager.closeBlock(), this._retryBoard = null, null == (n = this._levelEntry) || n.cancel("view_destroyed"), null == (x = this._entryPreparation) || x.cancel(), this.unbindLayoutSample(), __m9.Part2ItemMgr.resetLayoutSample(), null == (i = this._backgroundView) || i.dispose(!1), this._backgroundView = null, null == (r = this._itemVisualDiagnostics) || r.dispose(), this._itemVisualDiagnostics = null, null == (a = this._itemResourceLoader) || a.cancel(), __m36.nextLevelPrefetch.clear(), __m1.game.off(__m1.Game.EVENT_HIDE, this.pauseNextLevelPrefetch, this), __m1.game.off(__m1.Game.EVENT_SHOW, this.resumeNextLevelPrefetch, this), __m1.game.off(__m1.Game.EVENT_HIDE, this.saveProgress, this), null == (o = this._disposeProgressLifecycle) || o.call(this), this._fillBasketRequest = null, null == (c = this._cancelPhotoPopup) || c.call(this), __m5.GameApp.Layer.remove(__m4.ViewName.PhotoPopup, !0), null == (u = this.unsubscribeFeedback) || u.call(this), this.failPreparation(Error("GameLayer 在首关准备完成前被销毁")), null == (f = this._disposeAdEvent) || f.call(this), this._disposeAdEvent = null, null != this._adWatchdogTimer && (clearTimeout(this._adWatchdogTimer), this._adWatchdogTimer = null), this.confirmZsLevelLose("destroy"), this.eGameState != __m6.EGameState.Win && this.eGameState != __m6.EGameState.Fail && (__m29.default.config.operator != __m29.EOperator.Zs || this.eGameState != __m6.EGameState.TimeOut)) {
            var e, n, x, i, r, a, o, c, u, f, b, v, p, m = {
                ad_cnt: this.tProp[0] + this.tProp[1] + this.tProp[2],
                duration: Math.ceil(this._nCurTime),
                level_id: this._nLevel,
                stamina_value: __m22.gameModel.nEnergy
            };
            __m29.default.config.operator == __m29.EOperator.Zs && (m.progress = this.getZsLevelProgress(), m.quit_type = "leave", m.revive_count = this._zsReviveCount), __m12.platform.GameMiniTrack("LEVEL_EXIT", m)
        }++this._sceneCaptureVersion, ++this._backgroundLoadVersion, this.releaseSceneCapture(), this.releaseWinSceneCapture(), __m1.isValid(this._backgroundSprite, !0) && (this._backgroundSprite.spriteFrame = null), this._backgroundSprite = null, this.releaseBackgroundSpriteFrame(this._backgroundSpriteFrame), this._backgroundSpriteFrame = null;
        var g = this._ndPart3MouseWheel;
        this._ndPart3MouseWheel = null, __m1.isValid(g, !0) && g.off(__m1.Node.EventType.MOUSE_WHEEL, this.onPart3MouseWheel, this, !0), t.prototype.onDestroy.call(this), null == (b = this.part1ItemMgr) || b.destroy(), null == (v = this.part2ItemMgr) || v.destroy(), null == (p = this.part3ItemMgr) || p.destroy()
    }, e2.getZsLevelProgress = function() {
        var e, t = (null == (e = this.part3ItemMgr) ? void 0 : e.nTotalNum) || 0;
        if (t <= 0) return 0;
        var n = this.part3ItemMgr.tItems.length;
        return Math.min(100, Math.max(0, Math.floor(100 * (t - n) / t)))
    }, e2.trackZsLevelProgress = function() {
        __m29.default.config.operator == __m29.EOperator.Zs && this.eGameState == __m6.EGameState.Playing && __m12.platform.GameMiniTrack("LEVEL_PROGRESS", {
            level_id: this._nLevel,
            progress: this.getZsLevelProgress(),
            duration: Math.ceil(this._nCurTime)
        })
    }, e2.confirmZsLevelLose = function(e) {
        __m29.default.config.operator == __m29.EOperator.Zs && this._zsLosePending && (this._zsLosePending = !1, __m12.platform.GameMiniTrack("LEVEL_LOSE", {
            ad_cnt: this.tProp[0] + this.tProp[1] + this.tProp[2],
            duration: Math.ceil(this._nCurTime),
            level_id: this._nLevel,
            progress: this.getZsLevelProgress(),
            revive_count: this._zsReviveCount,
            is_revive_show: !1,
            lose_reason: e
        }))
    }, e2.trackZsLevelRevive = function() {
        __m29.default.config.operator == __m29.EOperator.Zs && (this._zsLosePending = !1, this._zsReviveCount++, __m12.platform.GameMiniTrack("LEVEL_REVIVE", {
            ad_cnt: this.tProp[0] + this.tProp[1] + this.tProp[2],
            duration: Math.ceil(this._nCurTime),
            level_id: this._nLevel,
            progress: this.getZsLevelProgress(),
            revive_count: this._zsReviveCount
        }))
    }, e2.getSceneCapturePromise = function() {
        return this._sceneCapturePromise
    }, e2.showGuide = function() {
        var e, t, n = this;
        this.bInGuide = !0, this._guideTapped = !1, __m12.platform.GameMiniTrack("TUTORIAL_START"), __m5.GameApp.audio.playEffect(__m25.Sound.begin), n._guideItemHole = null, n._guideBoardHole = null;
        for (var gi = (this.part3ItemMgr && this.part3ItemMgr.tItems || []).length - 1, gminx = 1e9, gminy = 1e9, gmaxx = -1e9, gmaxy = -1e9, gany = !1; gi >= 0; gi--) {
            var it = this.part3ItemMgr.tItems[gi];
            if (it && it.ndImg) {
                var gh = this.compGuide.createHoleFromTarget(it.ndImg);
                if (gh) {
                    gany = !0, gminx = Math.min(gminx, gh.center.x - gh.radius), gminy = Math.min(gminy, gh.center.y - gh.radius), gmaxx = Math.max(gmaxx, gh.center.x + gh.radius), gmaxy = Math.max(gmaxy, gh.center.y + gh.radius);
                    n._guideItemHole || it.isSpecial || 0 !== String(it.strID).indexOf(String((this._levelConfig && this._levelConfig.order && this._levelConfig.order[0] || {}).type || "3001") + "-") || this.part3ItemMgr.isCovered(it, it.getRect(), it.getSiblingIndex()) || (gh.feather = 36, gh.radius += 30, n._guideItemHole = gh)
                }
            }
        }
        if (gany) {
            var gw = gmaxx - gminx, ghh = gmaxy - gminy;
            n._guideBoardHole = {
                center: new __m1.Vec3((gminx + gmaxx) / 2, (gminy + gmaxy) / 2, 0),
                radius: Math.sqrt(gw * gw + ghh * ghh) / 2 + 24,
                feather: 48
            }
        }
        var gholes = [];
        n._guideBoardHole && gholes.push(n._guideBoardHole), n._guideItemHole && gholes.push(n._guideItemHole), n.compGuide.showHoles(gholes, !gholes.length), t = (e = __m15.uiUtil.setNodeVisible(n.node, "ndGuide2", !0)).getComponent(__m1.UIOpacity) || e.addComponent(__m1.UIOpacity), __m1.tween(t).set({
            opacity: 0
        }).to(.2, {
            opacity: 255
        }).start(), __m1.tween(this.node).delay(3).call(function() {
            if (n._guideTapped) return;
            var e = n.compGuide.createHoleFromTarget(__m15.uiUtil.getNode(n.node, "ndAdapterUI/ndPart1/Part1Item_1"));
            if (e) {
                __m5.GameApp.audio.playEffect(__m25.Sound.second), e.feather = 80;
                var g2 = [e];
                n._guideItemHole && g2.push(n._guideItemHole), n._guideBoardHole && g2.push(n._guideBoardHole), n.compGuide.showHoles(g2, !1);
                var t = __m15.uiUtil.setNodeVisible(n.node, "ndGuide1", !0);
                t.getComponent(__m1.Widget).updateAlignment();
                var x = t.getComponent(__m1.UIOpacity) || t.addComponent(__m1.UIOpacity);
                __m1.tween(x).set({
                    opacity: 0
                }).to(.2, {
                    opacity: 255
                }).start(), __m1.tween(t).delay(.03).call(function() {
                    t.setPosition(t.position.x, t.position.y - __m15.uiUtil.getTopNotchHeight())
                }).start()
            } else console.warn("GameLayer: unable to create the first guide hole")
        }).start()
    }, e2.closeGuide = function() {
        var e = this;
        this.compGuide && (__m15.uiUtil.setNodeVisible(this.node, "ndGuide1", !1), __m15.uiUtil.setNodeVisible(this.node, "ndGuide2", !1), __m1.Tween.stopAllByTarget(this.node), this.compGuide.stopArrowAct(), this.compGuide.expandHoles(1.2, function() {
            e.compGuide.hide(), __m12.platform.GameMiniTrack("onTutorialFinish"), e.bInGuide = !1
        }))
    }, e2.trackRemainingNum = function(e) {
        var t = this.part3ItemMgr.tItems.length,
            n = this.part3ItemMgr.nTotalNum;
        __m26.analytics.trackRemainingNum(1 == e ? "主动" : "被动", n, t)
    }, e4
}(__m3.BaseComp)).prototype, "ndCorrect", [eJ], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), eX = __m0.applyDecoratedDescriptor(eY.prototype, "ndEndNice", [eK], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), eY)) || eY)), void 0
