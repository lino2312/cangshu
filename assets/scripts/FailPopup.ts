// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './UIUtil';
import * as __m4 from './GameApp';
import * as __m5 from './GameUIConfig';
import * as __m6 from './GameLayer';
import * as __m7 from './AdUtil';
import * as __m8 from './GameConfig';
import * as __m9 from './GameModel';
import * as __m10 from './SoundConfig';
import {
    _ts_generator as n
} from './_swc_runtime';
let __exp_FailPopup;
export {
    __exp_FailPopup as FailPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "FailPopup":
            __exp_FailPopup = v;
            break;
    }
    return v;
}
var t, x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g;
void 0;
var y, _ = __m1._decorator.ccclass;
__m1._decorator.property, __export("FailPopup", _("FailPopup")(y = function(e) {
    function i() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    __m0.inheritsLoose(i, e);
    var r = i.prototype;
    return r.onLoad = function() {
        e.prototype.onLoad.call(this), __m4.GameApp.audio.playEffect(__m10.Sound.fail), this.initView(), this.initButton(), this.addGuide()
    }, r.addGuide = function() {
        var e = __m3.uiUtil.getNode(this.node, "imgBg");
        if (e) {
            var t = new __m1.Node("guide");
            t.layer = e.layer, t.addComponent(__m1.UITransform);
            var n = t.addComponent(__m1.Sprite);
            n.sizeMode = __m1.Sprite.SizeMode.RAW, t.parent = e, t.setPosition(-255, -250, 0), t.setScale(.55, .55, 1), this.loadSprite(n, "texture/guide/guide_sad", "assets_bundle")
        }
    }, r.initView = function() {
        var e = this.getGameLayer();
        if (e) {
            // 槽位没满就能看视频续关：占满临时格失败、哭闹超时都算
            var t = e.part2ItemMgr.partCount != __m8.PART2_TOTAL_COUNT;
            __m3.uiUtil.setNodeVisible(this.node, "imgBg/ndBtn/btnExtra", t)
        }
    }, r.initButton = function() {
        var e = this;
        __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnExit", function() {
            var t = e.getGameLayer();
            null == t || t.trackRemainingNum(2), null == t || t.confirmZsLevelLose("exit"), __m4.GameApp.Layer.remove(__m5.ViewName.FailPopup), __m4.GameApp.Layer.clearPopup(!0), __m4.GameApp.Layer.replaceAsync(__m5.ViewName.GameLayer, __m5.ViewName.HomeLayer)
        }), __m3.uiUtil.addButtonEvent(this.node, "imgBg/ndBtn/btnRestart", function() {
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
                            n.sent(), __m4.GameApp.Layer.remove(__m5.ViewName.FailPopup), n.label = 3;
                        case 3:
                            return [2]
                    }
                })
            }), function() {
                return t.apply(this, arguments)
            });
            __m9.gameModel.hasEnoughForLevelEntry() ? i() : __m4.GameApp.Layer.open(__m5.ViewName.AddEnergyPopup, {
                fDo: function() {
                    i()
                }
            })
        }), __m3.uiUtil.addButtonEvent(this.node, "imgBg/ndBtn/btnExtra", function() {
            __m7.watchRewardVideo("addPlace", "addPlace", "观看完整视频后可解锁槽位").then(function(t) {
                if (t) {
                    var n = e.getGameLayer();
                    n && n.resumeAfterFailure(function() {
                        return __m4.GameApp.Layer.remove(__m5.ViewName.FailPopup)
                    })
                }
            })
        })
    }, r.useEnergyAct = function() {
        var e = __m1.instantiate(__m3.uiUtil.getNode(this.node, "imgBg/ndEnergyAct"));
        return e.parent = this.node, e.name = "ndEnergyAct", e.active = !0, e.setPosition(new __m1.Vec3(0, -50, 0)), new Promise(function(t) {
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
}(__m2.BaseComp)) || y), void 0
