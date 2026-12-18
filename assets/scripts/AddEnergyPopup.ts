// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './UIUtil';
import * as __m4 from './GameApp';
import * as __m5 from './GameUIConfig';
import * as __m6 from './AdUtil';
import * as __m7 from './GameModel';
let __exp_AddEnergyPopup;
export {
    __exp_AddEnergyPopup as AddEnergyPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "AddEnergyPopup":
            __exp_AddEnergyPopup = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u;
void 0;
var f, l = __m1._decorator.ccclass;
__m1._decorator.property, __export("AddEnergyPopup", l("AddEnergyPopup")(f = function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this)._fDo = null, t
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.onLoad = function() {
        e.prototype.onLoad.call(this), this.initView(), this.initButton()
    }, x.onDestroy = function() {
        this._fDo = null, e.prototype.onDestroy.call(this)
    }, x.initView = function() {
        this._fDo = this.vp.params.fDo
    }, x.initButton = function() {
        var e = {
                vMjjQ: "addEnergy"
            },
            t = this;
        __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnExit", function() {
            __m4.GameApp.Layer.remove(__m5.ViewName.AddEnergyPopup)
        }), __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnSure", function() {
            __m6.watchRewardVideo("addEnergy", e.vMjjQ, "观看完整视频后可增加体力").then(function(e) {
                e && function e() {
                    t.isValid && __m7.gameModel.requestAdEnergy().then(function(n) {
                        if (t.isValid) return n ? (null == t._fDo || t._fDo(), void __m4.GameApp.Layer.remove(__m5.ViewName.AddEnergyPopup)) : void __m4.GameApp.Layer.open(__m5.ViewName.ReminderCommonPopup, {
                            fSure: function() {
                                e()
                            },
                            reminderContent: "网络异常，请重试。"
                        })
                    })["catch"](function() {
                        t.isValid && __m4.GameApp.Layer.open(__m5.ViewName.ReminderCommonPopup, {
                            fSure: function() {
                                e()
                            },
                            reminderContent: "网络异常，请重试。"
                        })
                    })
                }()
            })
        })
    }, n
}(__m2.BaseComp)) || f), void 0
