// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './BaseComp';
import * as __m4 from './Analytics';
import * as __m5 from './StartupTrace';
import * as __m6 from './platform';
import * as __m7 from './platform-const';
import * as __m8 from './user-data';
import * as __m9 from './PackageBranding';
import * as __m10 from './SubscribeUtil';
import * as __m11 from './UIUtil';
import * as __m12 from './CfigEnv';
import * as __m13 from './Config';
import * as __m14 from './GameUIConfig';
import * as __m15 from './FeedbackService';
import * as __m16 from './GameModel';
import * as __m17 from './LevelEntryBackground';
import * as __m18 from './GMLayer';
import * as __m19 from './AlbumModel';
import * as __m20 from './UIStyle';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_HomeLayer;
export {
    __exp_HomeLayer as HomeLayer
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "HomeLayer":
            __exp_HomeLayer = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I, A, P, C, L, E, M, O;
void 0;
var N, R = __m1._decorator.ccclass;
__m1._decorator.property, __export("HomeLayer", R("HomeLayer")(N = function(e) {
    var i, r = {
        WvgJh: "ndTop/btnSet"
    };

    function b() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this)._bEnergyFull = !1, t.isShowingPlayHint = !1, t.unsubscribeFeedback = null, t.unsubscribeLevels = null, t.unsubscribeAlbum = null, t.menuEntry = null, t
    }
    __m0.inheritsLoose(b, e);
    var N = b.prototype;
    return N.onLoad = function() {
        var t = this;
        e.prototype.onLoad.call(this), __m11.uiUtil.updateNodeWidget(this.node);
        var n = __m11.uiUtil.fixScreenWidth(this.node);
        __m11.uiUtil.fullScreenByScale(this.node, "BG", n.contentSize), __m8.userData.noAd || __m6.platform.string() == __m7.PlatformCode.Web || __m6.platform.preloadVideo(__m7.VideoUnit[__m7.VideoUnitType.RANDOM]), this.initView(), this.initButton(), this.unsubscribeLevels = __m16.gameModel.subscribeLevelList(function(e) {
            t.isValid && !__m12.INFINITE_LEVEL && __m11.uiUtil.setNodeVisible(t.node, "btnMoreLevel/ndNewLevel", e.levels.some(function(e) {
                return e.isNew
            }))
        }), __m5.startupTrace.viewInteractive("home"), __m1.tween(this.node).call(function() {
            t.updateTime()
        }).delay(1).union().repeatForever().start()
    }, N.initView = function() {
        var e = this;
        if (__m9.showPackageBranding(this.node), __m2.GameApp.config.game.config.isTest || __m2.GameApp.config.game.config.noAds) {
            var t = function(t) {
                    var n = t.getComponent(__m18.GMLayer);
                    n.init(0), n.initCallback(function(t) {
                        e.startGame(t)
                    }, null, null, function() {
                        e.isValid && __m11.uiUtil.setLabelText(e.node, "labLevel", "第" + __m16.gameModel.getCurLevel() + "关")
                    })
                },
                n = __m2.GameApp.Layer.Top.getChildByName("GMLayer");
            n ? (n.active = !0, t(n)) : __m2.GameApp.res.load(__m13.Bundle.ASSETS_BUNDLE, "prefab/layer/GMLayer", __m1.Prefab, function(e, n) {
                var x = __m1.instantiate(n);
                x.parent = __m2.GameApp.Layer.Top, x.name = "GMLayer", t(x)
            })
        }
        if (__m16.gameModel.nEnergyRecoverTime - (this.getTime() - __m16.gameModel.nEnergyUpdateAt) < 0 && (__m16.gameModel.nEnergyUpdateAt = this.getTime()), __m16.gameModel.nEnergy >= __m16.gameModel.nMaxEnergy && (this._bEnergyFull = !0, __m11.uiUtil.setLabelText(this.node, "ndTop/ndEnergy/labTime", "体力已满")), __m11.uiUtil.getNode(this.node, "ndTop").getComponent(__m1.Widget).top += __m11.uiUtil.getTopNotchHeight(), __m11.uiUtil.updateNodeWidget(this.node, "ndTop", !0), __m11.uiUtil.setLabelText(this.node, "ndTop/ndEnergy/labEnergy", __m16.gameModel.nEnergy.toString()), __m11.uiUtil.setNodeVisible(this.node, "ndTop/btnSidebar", __m6.platform.string() === __m7.PlatformCode.Bytedance), __m11.uiUtil.setLabelText(this.node, "labLevel", "第" + __m16.gameModel.getCurLevel() + "关"), __m12.INFINITE_LEVEL) return __m11.uiUtil.setNodeVisible(this.node, "btnRank", !1), void __m11.uiUtil.setNodeVisible(this.node, "btnMoreLevel", !1);
        __m16.gameModel.requestHasNewLevel().then(function(t) {
            var n = __m11.uiUtil.setNodeVisible(e.node, "btnMoreLevel/ndNewLevel", t);
            if (t) {
                var x = n.scale.clone(),
                    i = x.clone().multiplyScalar(1.2),
                    r = x.clone().multiplyScalar(.96);
                __m1.tween(n).set({
                    scale: new __m1.Vec3(0, 0, 0)
                }).delay(.3).to(.12, {
                    scale: i
                }, {
                    easing: "quadOut"
                }).to(.08, {
                    scale: r
                }, {
                    easing: "quadInOut"
                }).to(.1, {
                    scale: x
                }, {
                    easing: "backOut"
                }).start()
            }
        });
        var x = null == __m6.platform.isDyDirectPlay ? void 0 : __m6.platform.isDyDirectPlay();
        if (1 === (null == x ? void 0 : x.type) && !__m16.gameModel.hasShowedPlayHint) {
            if (__m16.gameModel.hasShowedPlayHint = !0, __m16.gameModel.getCurLevel() > __m16.gameModel.nMaxLevel && __m16.gameModel.energyFull()) {
                this.isShowingPlayHint = !0;
                var i = __m11.uiUtil.setNodeVisible(this.node, "ndTop/ndPlayHint", !0);
                __m1.tween(i).repeatForever(__m1.tween().to(.8, {
                    scale: new __m1.Vec3(1.08, 1.08, 1.08)
                }, {
                    easing: "sineInOut"
                }).to(.8, {
                    scale: new __m1.Vec3(1, 1, 1)
                }, {
                    easing: "sineInOut"
                })).start()
            }
            null == __m6.platform.reportDyDirectPlayReady || __m6.platform.reportDyDirectPlayReady()
        }
    }, N.hidePlayHint = function() {
        if (this.isShowingPlayHint) {
            this.isShowingPlayHint = !1, __m11.uiUtil.setNodeVisible(this.node, "ndTop/ndPlayHint", !1);
            var e = null == __m6.platform.isDyDirectPlay ? void 0 : __m6.platform.isDyDirectPlay();
            1 === (null == e ? void 0 : e.type) && __m4.analytics.trackLogin("zhiwan", __m16.gameModel.getMaxCurLevel(), "fufang", !0)
        }
    }, N.initAlbumButton = function() {
        var e = this,
            t = __m11.uiUtil.getNode(this.node, "btnAlbum/AlbumUnread"),
            n = function() {
                t.active = __m19.albumModel.hasUnread
            };
        this.unsubscribeAlbum = __m19.albumModel.subscribe(n), n(), __m19.albumModel.loadPhotos()["catch"](function(e) {
            return console.warn("[HomeLayer] 相册配置加载失败", e)
        }), __m11.uiUtil.addButtonEvent(this.node, "btnAlbum", function() {
            e.hidePlayHint(), __m2.GameApp.Layer.replaceAsync(__m14.ViewName.HomeLayer, __m14.ViewName.AlbumLayer)
        })
    }, N.initShareButton = function() {
        var e = this,
            t = "ndTop/btnShare",
            i = __m11.uiUtil.setNodeVisible(this.node, t, !!__m6.platform.canShareFromHome);
        if (i.active) {
            var a = __m11.uiUtil.getNode(this.node, "ndTop/btnSidebar");
            if (!a.active) {
                var o = __m11.uiUtil.getNode(this.node, r.WvgJh),
                    c = a.getComponent(__m1.UITransform).getBoundingBox().yMin,
                    f = o.getComponent(__m1.UITransform).getBoundingBox().yMin,
                    d = i.getComponent(__m1.Widget);
                d.top -= f - c, d.updateAlignment()
            }
            __m11.uiUtil.addButtonEvent(this.node, t, __m0.asyncToGenerator(function() {
                var t;
                return n._(this, function(n) {
                    switch (n.label) {
                        case 0:
                            return e.hidePlayHint(), __m4.analytics.track("share", {
                                step: "pull",
                                type: "main"
                            }), [4, __m6.platform.shareFromHome()];
                        case 1:
                            return "shared" !== (t = n.sent()) && "returned" !== t || __m4.analytics.track("share", {
                                step: "complete",
                                type: "main"
                            }), [2]
                    }
                })
            }))
        }
    }, N.initButton = function() {
        var e = this;
        this.initShareButton(), this.initFeedbackButton(), this.initAlbumButton(), __m11.uiUtil.addButtonEvent(this.node, "btnStart", __m0.asyncToGenerator(function() {
            var t, x;
            return n._(this, function(n) {
                return null != (null == (t = e.menuEntry) ? void 0 : t.confirmedLevel) || __m16.gameModel.hasEnoughForLevelEntry() ? (e.hidePlayHint(), x = __m16.gameModel.getCurLevel(), e.startGame(x)) : e.openAddEnergy(), [2]
            })
        })), __m20.UIStyle.breathe(__m11.uiUtil.getNode(this.node, "btnStart"), .035, 1.8), __m11.uiUtil.addButtonEvent(this.node, "ndTop/btnSet", function() {
            e.hidePlayHint(), __m2.GameApp.Layer.open(__m14.ViewName.SetPopup), __m1.sys.platform === __m1.sys.Platform.BYTEDANCE_MINI_GAME && __m16.gameModel.bFirstShowSubscribe && (__m16.gameModel.bFirstShowSubscribe = !1, __m10.SubscribeUtil.getInstance().requestAllSceneSubscribe(function(e) {
                console.log("全场景订阅结果home", e)
            }))
        }), __m11.uiUtil.addButtonEvent(this.node, "ndTop/btnSidebar", function() {
            e.hidePlayHint(), __m4.analytics.trackSidebarOpen("main"), __m2.GameApp.Layer.open(__m14.ViewName.SidebarPopup)
        }), __m11.uiUtil.addButtonEvent(this.node, "btnMoreLevel", function() {
            e.hidePlayHint(), __m2.GameApp.Layer.replaceAsync(__m14.ViewName.HomeLayer, __m14.ViewName.LevelLayer)
        });
        var t = "true" == __m2.GameApp.storage.get("FirstGetUserInfo") || "" == __m2.GameApp.storage.get("FirstGetUserInfo");
        __m1.sys.platform === __m1.sys.Platform.WECHAT_GAME && !__m8.userData.basic.isAuth && t && (__m2.GameApp.storage.set("FirstGetUserInfo", "false"), __m6.platform.initUserInfo(__m11.uiUtil.getNode(this.node, "btnRank"))), __m11.uiUtil.addButtonEvent(this.node, "btnRank", function() {
            e.hidePlayHint();
            var n = function() {
                __m2.GameApp.Layer.open(__m14.ViewName.RankPopup)
            };
            if (__m1.sys.platform === __m1.sys.Platform.WECHAT_GAME)
                if (__m6.platform.clearUserInfo(), null == __m8.userData.getUserInfo()) n();
                else {
                    var x = __m8.userData.getUserInfo();
                    e.updateInfo(x.nickName, x.avatarUrl, x.gender)
                }
            else if (__m1.sys.platform === __m1.sys.Platform.BYTEDANCE_MINI_GAME) {
                if (__m8.userData.basic.isAuth || !t) return void n();
                __m2.GameApp.storage.set("FirstGetUserInfo", "false"), __m6.platform.getUserProfile(function(t) {
                    e.updateInfo(t.nickName, t.avatarUrl, t.gender)
                }, function() {
                    n()
                })
            } else n()
        })
    }, N.initFeedbackButton = function() {
        var e = this,
            t = "ndTop/btnFeedback",
            n = __m11.uiUtil.getNode(this.node, t);
        if (n) {
            var x = function() {
                n.active = __m15.feedbackService.showFeedback
            };
            this.unsubscribeFeedback = __m15.feedbackService.subscribe(x), x(), __m11.uiUtil.addButtonEvent(this.node, t, function() {
                __m15.feedbackService.showFeedback && (e.hidePlayHint(), __m2.GameApp.Layer.open(__m14.ViewName.FeedbackPopup))
            })
        }
    }, N.onDestroy = function() {
        var t, n, x, i;
        null == (t = this.menuEntry) || t.cancel(), null == (n = this.unsubscribeLevels) || n.call(this), null == (x = this.unsubscribeAlbum) || x.call(this), null == (i = this.unsubscribeFeedback) || i.call(this), e.prototype.onDestroy.call(this)
    }, N.updateEnergy = function() {
        this._bEnergyFull = __m16.gameModel.nEnergy >= __m16.gameModel.nMaxEnergy;
        var e = __m16.gameModel.nEnergyRecoverTime - (this.getTime() - __m16.gameModel.nEnergyUpdateAt);
        __m11.uiUtil.setLabelText(this.node, "ndTop/ndEnergy/labEnergy", __m16.gameModel.nEnergy.toString()), __m11.uiUtil.setLabelText(this.node, "ndTop/ndEnergy/labTime", this._bEnergyFull ? "体力已满" : this.formatTime(e))
    }, N.openAddEnergy = function() {
        var e = this;
        __m2.GameApp.Layer.open(__m14.ViewName.AddEnergyPopup, {
            fDo: function() {
                e.isValid && e.updateEnergy()
            }
        })
    }, i = __m0.asyncToGenerator(function(e) {
        var t;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (t = this, null != this.menuEntry || (this.menuEntry = new __m17.MenuLevelEntry(this, __m14.ViewName.HomeLayer, function() {
                            return t.openAddEnergy()
                        })), this.menuEntry.pending) return [3, 4];
                    __m11.uiUtil.setLabelText(this.node, "btnStart/Label", "进入中…"), n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), [4, this.menuEntry.start(e, !1, function() {
                        t.useEnergyAct(), __m4.analytics.trackStartLevel(e)
                    })];
                case 2:
                    return n.sent(), [3, 4];
                case 3:
                    return this.isValid && (__m11.uiUtil.setLabelText(this.node, "btnStart/Label", "开始游戏"), this.updateEnergy()), [7];
                case 4:
                    return [2]
            }
        })
    }), N.startGame = function(e) {
        return i.apply(this, arguments)
    }, N.useEnergyAct = function() {
        var e = __m1.instantiate(__m11.uiUtil.getNode(this.node, "ndEnergyAct"));
        e.parent = this.node, e.name = "ndEnergyAct", e.active = !0, e.setPosition(__m11.uiUtil.getNode(this.node, "btnStart").position.clone().add(new __m1.Vec3(0, 100, 0))), __m1.tween(e).by(.5, {
            position: new __m1.Vec3(0, 100, 0)
        }).call(function() {
            e.destroy()
        }).start()
    }, N.getTime = function() {
        return __m2.GameApp.timer ? Math.floor(__m2.GameApp.timer.getServerTime() / 1e3) : Math.floor(Date.now() / 1e3)
    }, N.updateTime = function() {
        if (!this._bEnergyFull) {
            var e = this.getTime(),
                t = __m16.gameModel.nEnergyRecoverTime - (e - __m16.gameModel.nEnergyUpdateAt);
            if (t <= 0) return t = 0, __m16.gameModel.nEnergyUpdateAt = e, __m16.gameModel.nEnergy++, __m16.gameModel.nEnergy >= __m16.gameModel.nMaxEnergy && (__m16.gameModel.nEnergy = __m16.gameModel.nMaxEnergy), void this.updateEnergy();
            var n = this.formatTime(t);
            __m11.uiUtil.setLabelText(this.node, "ndTop/ndEnergy/labTime", n)
        }
    }, N.formatTime = function(e) {
        var t = Math.max(0, Math.floor(e));
        return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0")
    }, N.updateInfo = function(e, t, n) {
        var x = this;
        ! function i() {
            x.isValid && __m16.gameModel.requestUpdateInfo(e, t, n).then(function(e) {
                x.isValid && (e ? __m2.GameApp.Layer.open(__m14.ViewName.RankPopup) : __m2.GameApp.Layer.open(__m14.ViewName.ReminderCommonPopup, {
                    fSure: function() {
                        i()
                    },
                    reminderContent: "网络异常，重新更新信息。"
                }))
            })["catch"](function() {
                x.isValid && __m2.GameApp.Layer.open(__m14.ViewName.ReminderCommonPopup, {
                    fSure: function() {
                        i()
                    },
                    reminderContent: "网络异常，重新更新信息。"
                })
            })
        }()
    }, b
}(__m3.BaseComp)) || N), void 0
