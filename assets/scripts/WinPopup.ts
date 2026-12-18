// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './UIUtil';
import * as __m4 from './GameApp';
import * as __m5 from './GameUIConfig';
import * as __m6 from './GameLayer';
import * as __m7 from './SoundConfig';
import * as __m8 from './GameModel';
import * as __m9 from './Config';
import * as __m10 from './CfigEnv';
import * as __m11 from './ConfigLoader';
import * as __m12 from './env';
import * as __m13 from './Analytics';
import * as __m14 from './LevelBackgroundAssets';
import * as __m15 from './content/CrySession';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_WinPopup;
export {
    __exp_WinPopup as WinPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "WinPopup":
            __exp_WinPopup = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T, I;
void 0;
var A, P = __m1._decorator.ccclass;
__m1._decorator.property, __export("WinPopup", P("WinPopup")(A = function(e) {
    function i() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).bCanTouch = !0, t._nLevel = 0, t._sceneData = null, t._winSceneData = null, t._dirtySprite = null, t._cleanSprite = null, t
    }
    __m0.inheritsLoose(i, e);
    var r, b = i.prototype;
    return b.onLoad = function() {
        e.prototype.onLoad.call(this), __m8.gameModel.nPlayCount_showSidebar++, this._nLevel = this.vp.params.level, this.initView(), this.initButton(), this.addGuide(), __m4.GameApp.audio.playEffect(__m7.Sound.congratulations), this.scheduleOnce(function() {
            __m4.GameApp.audio.playEffect(__m7.Sound.congratulations_1)
        }, .5)
    }, b.addGuide = function() {
        var e = __m3.uiUtil.getNode(this.node, "imgBg");
        if (e) {
            var t = new __m1.Node("guide");
            t.layer = e.layer, t.addComponent(__m1.UITransform);
            var n = t.addComponent(__m1.Sprite);
            n.sizeMode = __m1.Sprite.SizeMode.RAW, t.parent = e, t.setPosition(-262, -300, 0), t.setScale(.55, .55, 1), this.loadSprite(n, "texture/guide/guide_cheer", __m9.Bundle.ASSETS_BUNDLE)
        }
    }, b.initView = (r = __m0.asyncToGenerator(function() {
        var e, t, x, i, r, l, d, h, b, p, m, g, y, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G, V;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (x = this, __m3.uiUtil.setNodeVisible(this.node, "ribbon", !0), i = __m3.uiUtil.setNodeVisible(this.node, "imgBg/btnNext", !1), l = (r = __m3.uiUtil.getNode(this.node, "imgBg/imgMapBg")).getComponent(__m1.UITransform), d = __m3.uiUtil.getNode(this.node, "imgBg/imgMapBg/imgMap"), h = __m1.sys.isBrowser && !__m12.EDITOR ? 1 : 2, null != (b = null == (e = this.vp.params) ? void 0 : e.winSceneData) && b.spriteFrame ? (this._winSceneData = b, this.showCleanMap(d, r, l, b.spriteFrame, i, h)) : (p = __m11.getLevelConfigByLevel(this._nLevel), this.scheduleOnce(function() {
                            i.isValid && !x._cleanSprite && (i.active = !0)
                        }, 2), (/^\d+$/.test(String(p.bg)) ? new Promise(function(e) {
                            x.loadSprite(d, "texture/gamebg/" + p.bg, __m9.Bundle.ASSETS_LEVEL, e)
                        }) : __m14.levelBackgroundAssets.load(p.bg)).then(function(e) {
                            var t;
                            e && null != (t = x.node) && t.isValid && x.showCleanMap(d, r, l, e, i, 1)
                        })), g = this.getGameLayer(), y = null, I = h, !(__m1.sys.isBrowser && !__m12.EDITOR)) return [3, 4];
                    if (null == (m = null == g ? void 0 : g.tSceneData)) return [3, 1];
                    return A = m, [3, 3];
                case 1:
                    return [4, null == g ? void 0 : g.getSceneCapturePromise()];
                case 2:
                    A = n.sent(), n.label = 3;
                case 3:
                    return y = A, [3, 5];
                case 4:
                    y = null == g ? void 0 : g.tSceneData, n.label = 5;
                case 5:
                    return y && null != (t = this.node) && t.isValid ? (this._sceneData = y, (P = y.spriteFrame) && !1 !== P.isValid ? (C = l.width * r.scale.x / P.width, L = l.height * r.scale.y / P.height, E = Math.max(C, L) * I, O = (M = __m3.uiUtil.getNode(this.node, "imgBg/imgMapBg/imgMapDirty")).getComponent(__m1.Sprite), this._dirtySprite = O, M.setScale(E, E, E), O.spriteFrame = P, N = 0, (R = this._nLevel, d.position = d.position.clone().add3f(0, N, 0), M.position = M.position.clone().add3f(0, N, 0), __m10.INFINITE_LEVEL) ? this.initInfiniteLevelLayout() : (D = 1, (B = this.vp.params.nCurTime, D = __m15.crySession.level === this._nLevel ? __m15.crySession.stars() : B <= __m8.gameModel.nThreeStarTime ? 3 : B <= __m8.gameModel.nTwoStarTime ? 2 : 1), __m3.uiUtil.setLabelText(this.node, "imgBg/labTime", this.formatTime(B)), U = function(e, t) {
                        __m1.tween(e).set({
                            scale: new __m1.Vec3(0, 0, 0)
                        }).delay(t).to(.5, {
                            scale: new __m1.Vec3(1, 1, 1)
                        }, {
                            easing: "backOut"
                        }).start()
                    }, F = __m3.uiUtil.setNodeVisible(this.node, "imgBg/ndStar/imgStar1", D >= 1), G = __m3.uiUtil.setNodeVisible(this.node, "imgBg/ndStar/imgStar2", D >= 2), V = __m3.uiUtil.setNodeVisible(this.node, "imgBg/ndStar/imgStar3", D >= 3), D >= 1 && U(F, .5), D >= 2 && U(G, .65), D >= 3 && U(V, .8))) : console.warn("[WinPopup] scene capture frame is invalid")) : console.warn("[WinPopup] scene capture is unavailable"), [2]
            }
        })
    }), function() {
        return r.apply(this, arguments)
    }), b.showCleanMap = function(e, t, n, x, i, r) {
        if (x && !1 !== x.isValid) {
            var o = Math.max(n.width * t.scale.x / x.width, n.height * t.scale.y / x.height) * r,
                c = e.getComponent(__m1.Sprite);
            this._cleanSprite = c, c.spriteFrame = x, e.setScale(o, o, o), c.fillRange = 0, this.startMapReveal(i)
        } else i.active = !0
    }, b.startMapReveal = function(e) {
        var t = __m3.uiUtil.getNode(this.node, "imgBg/imgMapBg/imgMap").getComponent(__m1.Sprite);
        __m1.tween(t).to(2, {
            fillRange: 1
        }).call(function() {
            e.active = !0
        }).start();
        var n = __m3.uiUtil.getNode(this.node, "imgBg/imgMapBg/Cuts_light");
        __m1.tween(n).to(2, {
            position: new __m1.Vec3(255, 0, 0)
        }).start(), __m1.sys.platform === __m1.sys.Platform.BYTEDANCE_MINI_GAME && 2 != __m8.gameModel.nSideBarStatus && __m8.gameModel.nPlayCount_showSidebar >= 2 && __m1.tween(this.node).delay(1.7).call(function() {
            __m13.analytics.trackSidebarOpen("game"), __m4.GameApp.Layer.open(__m5.ViewName.SidebarPopup)
        }).start()
    }, b.initInfiniteLevelLayout = function() {
        __m3.uiUtil.setNodeVisible(this.node, "imgBg/ndStar", !1), __m3.uiUtil.setNodeVisible(this.node, "imgBg/ndStarGray", !1), __m3.uiUtil.setNodeVisible(this.node, "imgBg/bg_time", !1), __m3.uiUtil.setNodeVisible(this.node, "imgBg/labTime", !1), __m3.uiUtil.setNodeVisible(this.node, "imgBg/labTimeDes", !1);
        var e = __m3.uiUtil.getNode(this.node, "imgBg");
        e.setPosition(0, 0), e.getComponent(__m1.UITransform).setContentSize(602, 914), __m3.uiUtil.getNode(this.node, "imgBg/Victory").setPosition(0, 435.822), __m3.uiUtil.getNode(this.node, "imgBg/btnExit").setPosition(246.63, 497.646), __m3.uiUtil.getNode(this.node, "imgBg/btnNext").setPosition(0, -337.575), __m3.uiUtil.getNode(this.node, "imgBg/imgMapBg").setPosition(0, 24), __m3.uiUtil.getNode(this.node, "imgBg/imgMapBorder").setPosition(0, 24)
    }, b.initButton = function() {
        var e = this;
        __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnExit", function() {
            var t;
            e.bCanTouch && (null == (t = e.getGameLayer()) || t.trackRemainingNum(1), __m4.GameApp.Layer.clearPopup(!0), __m4.GameApp.Layer.replaceAsync(__m5.ViewName.GameLayer, __m5.ViewName.HomeLayer))
        }), __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnNext", __m0.asyncToGenerator(function() {
            var t;
            return n._(this, function(n) {
                switch (n.label) {
                    case 0:
                        if (!e.bCanTouch) return [3, 8];
                        if (!(t = e.getGameLayer())) return [3, 7];
                        e.bCanTouch = !1, n.label = 1;
                    case 1:
                        return n.trys.push([1, , 5, 6]), [4, t.startNextLevel()];
                    case 2:
                        if (!n.sent() || !e.isValid) return [2];
                        if (e.getGameLayer() !== t) return [3, 4];
                        return [4, e.useEnergyAct()];
                    case 3:
                        n.sent(), n.label = 4;
                    case 4:
                        return __m4.GameApp.Layer.remove(__m5.ViewName.WinPopup), [3, 6];
                    case 5:
                        return e.bCanTouch = !0, [7];
                    case 6:
                        return [3, 8];
                    case 7:
                        __m4.GameApp.Layer.remove(__m5.ViewName.WinPopup), n.label = 8;
                    case 8:
                        return [2]
                }
            })
        }))
    }, b.formatTime = function(e) {
        var t = Math.max(0, Math.floor(e));
        return String(Math.floor(t / 60)).padStart(2, "0") + ":" + String(t % 60).padStart(2, "0")
    }, b.useEnergyAct = function() {
        var e = __m1.instantiate(__m3.uiUtil.getNode(this.node, "imgBg/ndEnergyAct"));
        return e.parent = this.node, e.name = "ndEnergyAct", e.active = !0, e.setPosition(new __m1.Vec3(0, -250, 0)), new Promise(function(t) {
            return __m1.tween(e).by(.5, {
                position: new __m1.Vec3(0, 100, 0)
            }).call(function() {
                e.destroy(), t()
            }).start()
        })
    }, b.onDestroy = function() {
        null != (x = this._dirtySprite) && x.isValid && (this._dirtySprite.spriteFrame = null), this._dirtySprite = null;
        var t = this._sceneData;
        this._sceneData = null;
        var n = this._winSceneData;
        this._winSceneData = null;
        var x, i, r = this.getGameLayer();
        t && (r ? r.releaseSceneCapture(t) : this.releaseCaptureAfterDraw(t)), n && (null != (i = this._cleanSprite) && i.isValid && (this._cleanSprite.spriteFrame = null), r ? r.releaseWinSceneCapture(n) : this.releaseCaptureAfterDraw(n)), this._cleanSprite = null, e.prototype.onDestroy.call(this)
    }, b.releaseCaptureAfterDraw = function(e) {
        "function" == typeof(null == __m1.director ? void 0 : __m1.director.once) ? __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, function() {
            return e.release()
        }): e.release()
    }, b.getGameLayer = function() {
        var e = __m4.GameApp.Layer.get(__m5.ViewName.GameLayer);
        return null != e && e.isValid ? e.getComponent(__m6.GameLayer) : null
    }, i
}(__m2.BaseComp)) || A), void 0
