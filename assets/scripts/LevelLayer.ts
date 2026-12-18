// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './BaseComp';
import * as __m4 from './GameUIConfig';
import * as __m5 from './Config';
import * as __m6 from './UIUtil';
import * as __m7 from './GMLayer';
import * as __m8 from './GameModel';
import * as __m9 from './LevelEntryBackground';
import * as __m10 from './Analytics';
import * as __m11 from './MListView';
import * as __m12 from './Pagination';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_LevelLayer;
export {
    __exp_LevelLayer as LevelLayer
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LevelLayer":
            __exp_LevelLayer = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _;
var S;
void 0, __export("LevelLayer", (0, __m1._decorator.ccclass)("LevelLayer")(S = function(e) {
    var i, r = {
        Bhvgx: "ndItem/ndStar/imgStar11"
    };

    function l() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).unsubscribeLevels = null, t.menuEntry = null, t._lv = void 0, t._levelData = void 0, t._pageSize = 12, t._pageIndex = 0, t._pageCount = 1, t._pagination = void 0, t
    }
    __m0.inheritsLoose(l, e);
    var S = l.prototype;
    return S.onLoad = function() {
        var t = this;
        e.prototype.onLoad.call(this), __m6.uiUtil.fixScreenWidth(this.node), this.fitToScreen(), __m1.view.on("canvas-resize", this.fitToScreen, this), this.initView(), this.initButton(), this.initListView(), this.unsubscribeLevels = __m8.gameModel.subscribeLevelList(function(e) {
            return t.applyLevelListUpdate(e)
        })
    }, S.applyLevelListUpdate = function(e) {
        this.isValid && this._levelData && (this._levelData = e, this._pageCount = Math.max(1, Math.ceil(Math.min(e.totalLevel, e.levels.length) / this._pageSize)), this.showPage(Math.min(this._pageIndex, this._pageCount - 1)))
    }, S.initView = function() {
        var e = this;
        if (__m2.GameApp.config.game.config.isTest || __m2.GameApp.config.game.config.noAds) {
            var t = function(t) {
                    var n = t.getComponent(__m7.GMLayer);
                    n.init(0), n.initCallback(function(t) {
                        e.startGame(t)
                    }, null, null, function() {
                        e.isValid && e.getLevelList()
                    })
                },
                n = __m2.GameApp.Layer.Top.getChildByName("GMLayer");
            n ? (n.active = !0, t(n)) : __m2.GameApp.res.load(__m5.Bundle.ASSETS_BUNDLE, "prefab/layer/GMLayer", __m1.Prefab, function(e, n) {
                var x = __m1.instantiate(n);
                x.parent = __m2.GameApp.Layer.Top, x.name = "GMLayer", t(x)
            })
        }
    }, S.initButton = function() {
        var e = this;
        this._pagination = __m6.uiUtil.getNode(this.node, "ndTop/Pagination").getComponent(__m12.Pagination), this._pagination.bind(function(t) {
            return e.showPage(e._pageIndex + t)
        }), this.updatePageButtons(), __m6.uiUtil.addButtonEvent(this.node, "ndTop/btnExit", function() {
            __m2.GameApp.Layer.replaceAsync(__m4.ViewName.LevelLayer, __m4.ViewName.HomeLayer)
        }), __m6.uiUtil.addButtonEvent(this.node, "ndTop/btnDetail", function() {
            e.changeMoreStarsInfo(!0)
        })
    }, S.initListView = function() {
        var e = this,
            t = __m6.uiUtil.getNode(this.node, "ndTop/ndListView"),
            n = t.getComponent(__m11.MListView);
        n.setGroupSize(3), n.setDirection(__m11.MListView.ScrollDir.VERTICAL), t.getComponent(__m1.ScrollView).enabled = !1, n.clearAllItem(), n.addItemInitListener(function(t, n) {
            __m6.uiUtil.addButtonEvent(t, "ndItem", function() {
                var n = e._levelData.levels[t.key];
                e._levelData.realPlayLevel >= n.level ? e.startGameChallenge(n.level, t) : __m2.GameApp.Layer.toast("请先通关第" + e._levelData.realPlayLevel + "关")
            })
        }), n.addItemUpdateListener(function(t, n) {
            var x = e._levelData.levels[n],
                i = e._levelData.realPlayLevel >= x.level;
            __m6.uiUtil.setLabelText(t, "ndItem/labLevel", "第" + x.level.toString() + "关"), __m6.uiUtil.setLabelText(t, "ndItem/labName", x.name), __m6.uiUtil.setNodeVisible(t, "ndItem/labName", i), __m6.uiUtil.setNodeVisible(t, "ndItem/imgNew", x.isNew), __m6.uiUtil.setNodeVisible(t, "ndItem/imgBg", i), __m6.uiUtil.setNodeVisible(t, "ndItem/imgBg1", !i), __m6.uiUtil.setNodeVisible(t, "ndItem/imgTitleBg", i), __m6.uiUtil.setNodeVisible(t, "ndItem/imgTitleBg1", !i), __m6.uiUtil.setNodeVisible(t, "ndItem/ndStar", i), __m6.uiUtil.setNodeVisible(t, "ndItem/labTime", i), __m6.uiUtil.setNodeVisible(t, "ndItem/img_time", i), i && (__m6.uiUtil.setNodeVisible(t, r.Bhvgx, x.stars >= 1), __m6.uiUtil.setNodeVisible(t, "ndItem/ndStar/imgStar21", x.stars >= 2), __m6.uiUtil.setNodeVisible(t, "ndItem/ndStar/imgStar31", x.stars >= 3), __m6.uiUtil.setNodeVisible(t, "ndItem/ndStar/imgStar12", x.stars < 1), __m6.uiUtil.setNodeVisible(t, "ndItem/ndStar/imgStar22", x.stars < 2), __m6.uiUtil.setNodeVisible(t, "ndItem/ndStar/imgStar32", x.stars < 3));
            var a = 0 == x.minUseTime ? "" : e.formatTime(x.minUseTime);
            __m6.uiUtil.setLabelText(t, "ndItem/labTime", a)
        }), this._lv = n, this.getLevelList()
    }, S.getLevelList = function() {
        var e = this;
        ! function t() {
            e.isValid && __m8.gameModel.requestLevelList().then(function(n) {
                if (e.isValid) return n ? (e._levelData = n, void e.fillListView(n.totalLevel, e.initialLevelIndex(n))) : void __m2.GameApp.Layer.open(__m4.ViewName.ReminderCommonPopup, {
                    fSure: function() {
                        t()
                    },
                    reminderContent: "网络异常，重新获取关卡列表。"
                })
            })["catch"](function() {
                e.isValid && __m2.GameApp.Layer.open(__m4.ViewName.ReminderCommonPopup, {
                    fSure: function() {
                        t()
                    },
                    reminderContent: "网络异常，重新获取关卡列表。"
                })
            })
        }()
    }, S.initialLevelIndex = function(e) {
        if (null != (t = this.vp) && null != (t = t.params) && t.focusFirstMissingStar) {
            var t, n = e.levels.findIndex(function(t) {
                return t.level <= e.realPlayLevel && t.stars < 3
            });
            return Math.max(0, n)
        }
        var x = e.levels.findIndex(function(e) {
            return e.isNew
        }),
            a = Number.isInteger(e.currentLevel) ? e.currentLevel : e.realPlayLevel;
        return x < 0 ? a - 1 : Math.min(x, e.realPlayLevel - 1)
    }, S.fillListView = function(e, t) {
        var n, x = Math.min(e, this._levelData.levels.length);
        this._pageCount = Math.max(1, Math.ceil(x / this._pageSize)), this.showPage(Math.max(0, Math.min(this._pageCount - 1, Math.floor(t / this._pageSize)))), "true" != __m2.GameApp.storage.get("FirstShowStarsInfo") && "" != __m2.GameApp.storage.get("FirstShowStarsInfo") || null != (n = this.vp) && null != (n = n.params) && n.focusFirstMissingStar || (this.changeMoreStarsInfo(!0), __m2.GameApp.storage.set("FirstShowStarsInfo", "false"))
    }, S.showPage = function(e) {
        if (!(!this._levelData || e < 0 || e >= this._pageCount)) {
            this._pageIndex = e;
            var t = e * this._pageSize,
                n = Math.min(t + this._pageSize, this._levelData.totalLevel, this._levelData.levels.length);
            this._lv.setItemKeys(Array.from({
                length: Math.max(0, n - t)
            }, function(e, n) {
                return t + n
            })), this._lv.fillItems(), this.updatePageButtons()
        }
    }, S.updatePageButtons = function() {
        this._pagination.setPage(this._pageIndex, this._pageCount, !this._levelData)
    }, S.fitToScreen = function() {
        var e = __m1.view.getVisibleSize(),
            t = Math.min(e.width / 720, e.height / 1560);
        __m6.uiUtil.getNode(this.node, "ndTop").setScale(t, t, 1);
        var n = Math.max(e.width / 720, e.height / 1680);
        __m6.uiUtil.getNode(this.node, "BG").setScale(n, n, 1)
    }, S.onDestroy = function() {
        var t, n;
        null == (t = this.menuEntry) || t.cancel(), null == (n = this.unsubscribeLevels) || n.call(this), __m1.view.off("canvas-resize", this.fitToScreen, this), e.prototype.onDestroy.call(this)
    }, S.formatTime = function(e) {
        var t = Math.max(0, Math.floor(e));
        return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0")
    }, S.changeMoreStarsInfo = function(e) {
        e ? __m2.GameApp.Layer.open(__m4.ViewName.StarStandardPopup) : __m2.GameApp.Layer.remove(__m4.ViewName.StarStandardPopup)
    }, S.startGameChallenge = (i = __m0.asyncToGenerator(function(e, t) {
        var x, i, r;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (!(null == (x = this.menuEntry) || !x.pending)) return [3, 6];
                    if (!(null != (null == (i = this.menuEntry) ? void 0 : i.confirmedLevel) || __m8.gameModel.hasEnoughForLevelEntry())) return [3, 5];
                    null != this.menuEntry || (this.menuEntry = new __m9.MenuLevelEntry(this, __m4.ViewName.LevelLayer)), r = null == t ? void 0 : t.key, t && __m6.uiUtil.setLabelText(t, "ndItem/labLevel", "进入中…"), n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), [4, this.menuEntry.start(e, !0, function() {
                        return __m10.analytics.trackStartLevel(e)
                    })];
                case 2:
                    return n.sent(), [3, 4];
                case 3:
                    return null != t && t.isValid && t.key === r && __m6.uiUtil.setLabelText(t, "ndItem/labLevel", "第" + e + "关"), [7];
                case 4:
                    return [3, 6];
                case 5:
                    __m2.GameApp.Layer.open(__m4.ViewName.AddEnergyPopup), n.label = 6;
                case 6:
                    return [2]
            }
        })
    }), function(e, t) {
        return i.apply(this, arguments)
    }), S.startGame = function(e) {
        return null != this.menuEntry || (this.menuEntry = new __m9.MenuLevelEntry(this, __m4.ViewName.LevelLayer)), this.menuEntry.start(e, !1, function() {})
    }, l
}(__m3.BaseComp)) || S), void 0
