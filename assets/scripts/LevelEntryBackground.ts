// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './EventConfig';
import * as __m4 from './GameUIConfig';
import * as __m5 from './GameModel';
import * as __m6 from './LevelEntryFeedback';
import * as __m7 from './LevelEntryPreparation';
import * as __m8 from './TouchBlockManager';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_confirmEntryPageRetry, __exp_openEntryGamePage, __exp_openEntryView, __exp_openPreparedEntryGamePage, __exp_openWaitingView, __exp_preloadEntryGamePage, __exp_MenuLevelEntry;
export {
    __exp_confirmEntryPageRetry as confirmEntryPageRetry, __exp_openEntryGamePage as openEntryGamePage, __exp_openEntryView as openEntryView, __exp_openPreparedEntryGamePage as openPreparedEntryGamePage, __exp_openWaitingView as openWaitingView, __exp_preloadEntryGamePage as preloadEntryGamePage, __exp_MenuLevelEntry as MenuLevelEntry
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "confirmEntryPageRetry":
            __exp_confirmEntryPageRetry = v;
            break;
        case "openEntryGamePage":
            __exp_openEntryGamePage = v;
            break;
        case "openEntryView":
            __exp_openEntryView = v;
            break;
        case "openPreparedEntryGamePage":
            __exp_openPreparedEntryGamePage = v;
            break;
        case "openWaitingView":
            __exp_openWaitingView = v;
            break;
        case "preloadEntryGamePage":
            __exp_preloadEntryGamePage = v;
            break;
        case "MenuLevelEntry":
            __exp_MenuLevelEntry = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w;
__export({
    confirmEntryPageRetry: E,
    openEntryGamePage: A,
    openEntryView: I,
    openPreparedEntryGamePage: O,
    openWaitingView: P,
    preloadEntryGamePage: T
}), void 0;
var k = 0;

function T() {
    var e = __m4.UIConfigData[__m4.ViewName.GameLayer];
    __m2.GameApp.res.loadAsync(e.bundle || __m2.GameApp.res.defaultBundleName, e.prefab, __m1.Prefab).catch(function(e) {
        return console.warn("[LevelEntry] 游戏页提前加载失败", e)
    })
}

function I(e, t, n, x) {
    return !n.isValid || __m2.GameApp.Layer.has(e) ? Promise.reject(Error("入场页面已离开或窗口已打开")) : new Promise(function(i, a) {
        var o = "level_entry_view_" + ++k,
            c = function() {
                var e;
                clearTimeout(l), __m2.GameApp.event.off(__m3.EventMessage.SCENE_LOAD_ERROR, o), null == (e = n.node) || e.off(__m1.NodeEventType.NODE_DESTROYED, f)
            },
            u = function(e) {
                c(), a(e)
            },
            f = function() {
                __m2.GameApp.Layer.remove(e, !0), u(Error("入场页面已离开或加载超时"))
            },
            l = setTimeout(f, 2e4);
        n.node.once(__m1.NodeEventType.NODE_DESTROYED, f), __m2.GameApp.event.on(__m3.EventMessage.SCENE_LOAD_ERROR, o, function(t) {
            var n;
            (null == t ? void 0 : t.uuid) === e && u(null != (n = t.error) ? n : Error("入场页面加载失败"))
        });
        try {
            __m2.GameApp.Layer.open(e, t, {
                onAdded: function(e) {
                    c(), i(e)
                },
                onRemoved: x,
                onLoadCancelled: function() {
                    return u(Error("页面加载已取消"))
                }
            })
        } catch (t) {
            __m2.GameApp.Layer.remove(e, !0), u(t)
        }
    })
}

function A(e, t) {
    return I(__m4.ViewName.GameLayer, e, t)
}

function P(e, t, n, x, i) {
    return C.apply(this, arguments)
}

function C() {
    return (C = __m0.asyncToGenerator(function(e, t, x, i, r) {
        var a;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    a = __m8.touchBlockManager.acquireBlock(i), n.label = 1;
                case 1:
                    return n.trys.push([1, , 3, 4]), [4, I(e, t, x, r)];
                case 2:
                    return [2, n.sent()];
                case 3:
                    return a(), [7];
                case 4:
                    return [2]
            }
        })
    })).apply(this, arguments)
}

function L(e, t) {
    var n = new __m1.Node("EntryRetryFallback");
    n.layer = __m1.Layers.Enum.UI_2D, n.parent = __m2.GameApp.Layer.Top, n.addComponent(__m1.UITransform).setContentSize(6e3, 6e3), n.addComponent(__m1.BlockInputEvents);
    var x = n.addComponent(__m1.Graphics);
    x.fillColor = new __m1.Color(0, 0, 0, 160), x.rect(-3e3, -3e3, 6e3, 6e3), x.fill(), x.fillColor = new __m1.Color(55, 48, 47, 255), x.roundRect(-250, -130, 500, 260, 20), x.fill();
    var i = new __m1.Node("Retry");
    i.layer = n.layer, i.parent = n, i.addComponent(__m1.UITransform).setContentSize(460, 250);
    var b = i.addComponent(__m1.Label);
    return b.string = t + "\n\n点此重试", b.fontSize = 30, b.lineHeight = 42, b.horizontalAlign = __m1.Label.HorizontalAlign.CENTER, b.verticalAlign = __m1.Label.VerticalAlign.CENTER, b.overflow = __m1.Label.Overflow.SHRINK, new Promise(function(t) {
        var x = function(x) {
                var i;
                null == (i = e.node) || i.off(__m1.NodeEventType.NODE_DESTROYED, a), n.active = !1, n.destroy(), t(x)
            },
            a = function() {
                return x(!1)
            };
        e.node.once(__m1.NodeEventType.NODE_DESTROYED, a), i.once(__m1.NodeEventType.TOUCH_END, function() {
            return x(!0)
        })
    })
}

function E(e, t) {
    return M.apply(this, arguments)
}

function M() {
    return (M = __m0.asyncToGenerator(function(e, t) {
        var x, i, a, o, c, u;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (void 0 === t && (t = "游戏页面加载失败，请重试。\n重试不会再次消耗体力。"), !e.isValid) return [2, !1];
                    i = new Promise(function(e) {
                        x = e
                    }), a = __m4.ViewName.LevelResourceRetryPopup, o = function() {
                        x(!1), __m2.GameApp.Layer.remove(a, !0)
                    }, n.label = 1;
                case 1:
                    return n.trys.push([1, 3, , 4]), [4, P(a, {
                        reminderContent: t,
                        confirmText: "重试",
                        hideExit: !0,
                        fSure: function() {
                            return x(!0)
                        }
                    }, e, "正在打开重试提示", function() {
                        return x(!1)
                    })];
                case 2:
                    return n.sent(), [3, 4];
                case 3:
                    return n.sent(), [2, !!e.isValid && L(e, t)];
                case 4:
                    if (!e.isValid) return [2, (o(), !1)];
                    e.node.once(__m1.NodeEventType.NODE_DESTROYED, o), n.label = 5;
                case 5:
                    return n.trys.push([5, , 7, 8]), [4, i];
                case 6:
                    return [2, (c = n.sent()) || !e.isValid ? c : L(e, t)];
                case 7:
                    return null == (u = e.node) || u.off(__m1.NodeEventType.NODE_DESTROYED, o), [7];
                case 8:
                    return [2]
            }
        })
    })).apply(this, arguments)
}

function O(e, t, n, x) {
    return N.apply(this, arguments)
}

function N() {
    return (N = __m0.asyncToGenerator(function(e, t, x, i) {
        var r, a, o, c, u, f, l;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    void 0 === i && (i = null), r = new __m7.LevelEntryPreparation(e, t, x, i), a = !1, n.label = 1;
                case 1:
                    n.trys.push([1, , 14, 15]), n.label = 2;
                case 2:
                    if (!(e.isValid && x.active)) return [3, 13];
                    o = x.stage("page", a ? "正在重新打开游戏页面…" : "正在打开游戏页面…"), c = __m8.touchBlockManager.acquireBlock(), n.label = 3;
                case 3:
                    return n.trys.push([3, 5, 6, 7]), [4, A({
                        levelEntry: x,
                        levelEntryPreparation: r,
                        levelProgress: i
                    }, e)];
                case 4:
                    return u = n.sent(), [2, (o(), u)];
                case 5:
                    if (f = n.sent(), o("fail"), !e.isValid || !x.active) throw f;
                    return [3, 7];
                case 6:
                    return c(), [7];
                case 7:
                    l = x.waitForRetry(), n.label = 8;
                case 8:
                    return n.trys.push([8, , 10, 11]), [4, E(e)];
                case 9:
                    if (!n.sent()) return [3, 13];
                    return [3, 11];
                case 10:
                    return l(), [7];
                case 11:
                    a = !0, n.label = 12;
                case 12:
                    return [3, 2];
                case 13:
                    throw Error("已中止打开游戏页面");
                case 14:
                    return r.cancel(), [7];
                case 15:
                    return [2]
            }
        })
    })).apply(this, arguments)
}
__export("MenuLevelEntry", function() {
    function e(e, t, n) {
        void 0 === n && (n = function() {
            return __m2.GameApp.Layer.open(__m4.ViewName.AddEnergyPopup, {})
        }), this.pending = !1, this.confirmedLevel = null, this.entry = null, this.owner = e, this.fromView = t, this.openAddEnergy = n
    }
    var x, i = e.prototype;
    return i.start = (x = __m0.asyncToGenerator(function(e, t, x) {
        var i, r, a, o;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    var c;
                    if (!(this.owner.isValid && !this.pending)) return [3, 9];
                    if (null != this.confirmedLevel && this.confirmedLevel !== e) return [3, 8];
                    this.pending = !0, i = this.entry = __m6.levelEntryFeedback.begin((c = this.fromView, c === __m4.ViewName.HomeLayer) ? "home" : "challenge", e), n.label = 1;
                case 1:
                    if (n.trys.push([1, 5, 6, 7]), null != this.confirmedLevel) return [3, 3];
                    return r = i.stage("request", t ? "正在向服务器确认挑战" : "正在向服务器确认开局"), T(), [4, t ? __m5.gameModel.requestChallengeLevel(e) : __m5.gameModel.requestStartLevel(e)];
                case 2:
                    if (a = n.sent(), this.entry !== i || !this.owner.isValid) return [2];
                    if (a !== __m5.EGameLevelStartResult.Success) return [2, (r("fail"), i.fail(__m5.EGameLevelStartResult[a]), __m2.GameApp.Layer.toast(__m5.startLevelFailureMessage(a)), a === __m5.EGameLevelStartResult.InsufficientEnergy && this.openAddEnergy(), void(a === __m5.EGameLevelStartResult.MaxLevelExceeded && this.fromView === __m4.ViewName.HomeLayer && __m2.GameApp.Layer.replaceAsync(this.fromView, __m4.ViewName.LevelLayer)))];
                    this.confirmedLevel = e, r(), x(), n.label = 3;
                case 3:
                    return [4, O(this.owner, e, i)];
                case 4:
                    if (n.sent(), this.entry !== i || !this.owner.isValid) return [2];
                    return this.entry = null, __m2.GameApp.Layer.remove(this.fromView), [3, 7];
                case 5:
                    if (o = n.sent(), this.entry !== i || !this.owner.isValid) return [2];
                    return console.warn("[LevelEntry] 入场未完成", o), i.fail("entry_failed"), __m2.GameApp.Layer.toast(null == this.confirmedLevel ? __m5.startLevelFailureMessage(__m5.EGameLevelStartResult.OutcomeUnknown) : "本关已开始，请再次点击原入口继续加载"), [3, 7];
                case 6:
                    return this.entry === i && (this.entry = null), this.pending = !1, [7];
                case 7:
                    return [3, 9];
                case 8:
                    __m2.GameApp.Layer.toast("第" + this.confirmedLevel + "关已开始，请选择该关继续"), n.label = 9;
                case 9:
                    return [2]
            }
        })
    }), function(e, t, n) {
        return x.apply(this, arguments)
    }), i.cancel = function() {
        var e;
        null == (e = this.entry) || e.cancel("owner_destroyed"), this.entry = null
    }, e
}()), void 0
