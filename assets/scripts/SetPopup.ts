// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './UIUtil';
import * as __m4 from './GameApp';
import * as __m5 from './GameUIConfig';
import * as __m6 from './GameLayer';
import * as __m7 from './VibrateManager';
import * as __m8 from './SoundConfig';
import * as __m9 from './user-data';
import * as __m10 from './GameModel';
import * as __m11 from './CfigEnv';
import * as __m12 from './platform';
import * as __m13 from './platform-const';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_SetPopup;
export {
    __exp_SetPopup as SetPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SetPopup":
            __exp_SetPopup = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _, S, w, k, T;
void 0;
var I, A = __m1._decorator.ccclass;
__export("SetPopup", A("SetPopup")(I = function(e) {
    function i() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this)._bOpenVibrate = !1, t._bInGame = !1, t._userIdTapCount = 0, t._lastUserIdTapTime = 0, t
    }
    __m0.inheritsLoose(i, e);
    var r = i.prototype;
    return r.onLoad = function() {
        e.prototype.onLoad.call(this), this._bOpenVibrate = __m7.VibrateManager.getInstance().switcg_vibrate, this._bInGame = this.vp.params.bGame, this.initView(), this.initButton()
    }, r.initView = function() {
        var e = "ID: " + (__m9.userData.basic.uid && 0 != __m9.userData.basic.uid ? __m9.userData.basic.uid + "" : __m9.userData.getUUID());
        __m11.isTyPackage() && (e = "ID: " + __m9.userData.strShortId_ty + "  " + (__m9.userData.basic.uid && 0 != __m9.userData.basic.uid ? __m9.userData.basic.uid + "" : __m9.userData.getUUID())), __m3.uiUtil.setNodeVisible(this.node, "ndGame", this._bInGame), __m3.uiUtil.setNodeVisible(this.node, "ndCommon", !this._bInGame), __m3.uiUtil.setLabelText(this.getContent(), "labVersion", __m4.GameApp.config.game.config.version), __m3.uiUtil.setLabelText(this.getContent(), "labUserID", e), this.updateView()
    }, r.initButton = function() {
        var e = this,
            t = this.getContent();
        this.initLevelPathHintToggle(t), __m3.uiUtil.addButtonEvent(t, "btnClose", function() {
            __m4.GameApp.Layer.remove(__m5.ViewName.SetPopup)
        }), this.initVolumeSlider("ndMusic/sliderMusic", __m4.GameApp.audio.switchMusic ? __m4.GameApp.audio.volumeMusic : 0, function(e) {
            var t = __m4.GameApp.audio.switchMusic;
            __m4.GameApp.audio.volumeMusic = e, t !== e > 0 && (__m4.GameApp.audio.switchMusic = e > 0, e > 0 && __m4.GameApp.audio.playMusic(__m8.Sound.background, null, !0)), __m4.GameApp.audio.save()
        }), this.initVolumeSlider("ndEffect/sliderEffect", __m4.GameApp.audio.switchEffect ? __m4.GameApp.audio.volumeEffect : 0, function(e) {
            __m4.GameApp.audio.volumeEffect = e, __m4.GameApp.audio.switchEffect !== e > 0 && (__m4.GameApp.audio.switchEffect = e > 0), __m4.GameApp.audio.save()
        }), __m3.uiUtil.addButtonEvent(t, "ndVibrate/btnVibrate", function() {
            e._bOpenVibrate = !e._bOpenVibrate, e.updateView(), __m7.VibrateManager.getInstance().switcg_vibrate = e._bOpenVibrate, __m7.VibrateManager.getInstance().save()
        }), this._bInGame && (__m3.uiUtil.addButtonEvent(t, "btnHome", function() {
            var t, n;
            null == (t = e.getGameLayer()) || t.discardProgress(), null == (n = e.getGameLayer()) || n.trackRemainingNum(1), __m4.GameApp.Layer.clearPopup(!0), __m4.GameApp.Layer.replaceAsync(__m5.ViewName.GameLayer, __m5.ViewName.HomeLayer)
        }), __m3.uiUtil.addButtonEvent(t, "btnRestart", function() {
            var t, i = (t = __m0.asyncToGenerator(function() {
                var t;
                return n._(this, function(n) {
                    switch (n.label) {
                        case 0:
                            return [4, null == (t = e.getGameLayer()) ? void 0 : t.restartGame()];
                        case 1:
                            if (!(n.sent() && e.isValid)) return [3, 3];
                            return [4, e.useEnergyAct()];
                        case 2:
                            n.sent(), __m4.GameApp.Layer.clearPopup(!0), n.label = 3;
                        case 3:
                            return [2]
                    }
                })
            }), function() {
                return t.apply(this, arguments)
            });
            __m10.gameModel.hasEnoughForLevelEntry() ? i() : __m4.GameApp.Layer.open(__m5.ViewName.AddEnergyPopup, {
                fDo: function() {
                    i()
                }
            })
        }), __m3.uiUtil.addButtonEvent(t, "btnContinue", function() {
            __m4.GameApp.Layer.remove(__m5.ViewName.SetPopup)
        }))
    }, r.initLevelPathHintToggle = function(e) {
        var t = this,
            n = __m4.GameApp.config.game.config;
        if ((n.isTest || __m12.platform.string() === __m13.PlatformCode.Bytedance) && !n.noAds) {
            var x = __m3.uiUtil.getNode(e, "labUserID");
            this.node.on(__m1.Node.EventType.TOUCH_START, function(e) {
                e.target !== x && (t._userIdTapCount = 0)
            }, this, !0), __m3.uiUtil.addButtonEvent(e, "labUserID", function() {
                var e, n = Date.now();
                n - t._lastUserIdTapTime > 1e3 && (t._userIdTapCount = 0), t._lastUserIdTapTime = n, ++t._userIdTapCount < 5 || (t._userIdTapCount = 0, __m10.gameModel.bShowLevelPathHint = !__m10.gameModel.bShowLevelPathHint, null == (e = t.getGameLayer()) || e.updateLevelPathHint())
            }, !1)
        }
    }, r.updateView = function() {
        var e = this.getContent();
        __m3.uiUtil.setNodeVisible(e, "ndVibrate/btnVibrate/imgClose", !this._bOpenVibrate), __m3.uiUtil.setNodeVisible(e, "ndVibrate/btnVibrate/imgOpen", this._bOpenVibrate)
    }, r.initVolumeSlider = function(e, t, n) {
        var x = __m3.uiUtil.getNode(this.getContent(), e),
            i = x.getComponent(__m1.Slider),
            r = x.getChildByName("Background"),
            f = x.getChildByName("Fill").getComponent(__m1.Sprite),
            l = r.getComponent(__m1.UITransform).width,
            d = x.getComponent(__m1.UITransform).width,
            h = i.handle.node.getComponent(__m1.UITransform).width,
            v = function() {
                f.fillRange = ((l - d) / 2 + i.progress * d) / l
            };
        i.progress = t, v(), r.on(__m1.Node.EventType.TOUCH_START, function() {}, this), x.on("slide", function() {
            v(), n(i.progress)
        }, this)
    }, r.getContent = function() {
        return this._bInGame ? __m3.uiUtil.getNode(this.node, "ndGame") : __m3.uiUtil.getNode(this.node, "ndCommon")
    }, r.useEnergyAct = function() {
        var e = __m1.instantiate(__m3.uiUtil.getNode(this.node, "ndGame/ndEnergyAct"));
        return e.parent = this.node, e.name = "ndEnergyAct", e.active = !0, e.setPosition(new __m1.Vec3(0, -70, 0)), new Promise(function(t) {
            return __m1.tween(e).by(.5, {
                position: new __m1.Vec3(0, 100, 0)
            }).call(function() {
                e.destroy(), t()
            }).start()
        })
    }, r.getGameLayer = function() {
        var e = __m4.GameApp.Layer.get(__m5.ViewName.GameLayer);
        return null != e && e.isValid ? e.getComponent(__m6.GameLayer) : null
    }, i
}(__m2.BaseComp)) || I), void 0
