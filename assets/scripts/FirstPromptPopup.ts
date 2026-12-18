// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './UIUtil';
import * as __m4 from './GameApp';
import * as __m5 from './GameUIConfig';
import * as __m6 from './GameConfig';
let __exp_FirstPromptPopup;
export {
    __exp_FirstPromptPopup as FirstPromptPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "FirstPromptPopup":
            __exp_FirstPromptPopup = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u = {
    EEGhG: "FirstPromptPopup"
};
void 0;
var f, l = __m1._decorator.ccclass;
__m1._decorator.property, __export(u.EEGhG, l("FirstPromptPopup")(f = function(e) {
    var n = {
        lefJJ: "imgBg/title1"
    };

    function x() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this)._fDo = null, t._nType = void 0, t
    }
    __m0.inheritsLoose(x, e);
    var i = x.prototype;
    return i.onLoad = function() {
        e.prototype.onLoad.call(this), this._nType = this.vp.params.nType, this._fDo = this.vp.params.fDo, this.initView(), this.initButton()
    }, i.initView = function() {
        __m3.uiUtil.setNodeVisible(this.node, "imgBg/labDes1", this._nType == __m6.EFirstPrompt.AddPart1), __m3.uiUtil.setNodeVisible(this.node, "imgBg/labDes2", this._nType == __m6.EFirstPrompt.AddPart2), __m3.uiUtil.setNodeVisible(this.node, "imgBg/labDes3", this._nType == __m6.EFirstPrompt.GetOut), __m3.uiUtil.setNodeVisible(this.node, n.lefJJ, this._nType == __m6.EFirstPrompt.AddPart1), __m3.uiUtil.setNodeVisible(this.node, "imgBg/title2", this._nType == __m6.EFirstPrompt.AddPart2), __m3.uiUtil.setNodeVisible(this.node, "imgBg/title3", this._nType == __m6.EFirstPrompt.GetOut)
    }, i.initButton = function() {
        var e = this;
        __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnExit", function() {
            __m4.GameApp.Layer.remove(__m5.ViewName.FirstPromptPopup)
        }), __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnSure", function() {
            e._fDo(), __m4.GameApp.Layer.remove(__m5.ViewName.FirstPromptPopup)
        })
    }, x
}(__m2.BaseComp)) || f), void 0
