// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './UIUtil';
import * as __m4 from './GameApp';
import * as __m5 from './GameUIConfig';
let __exp_StarStandardPopup;
export {
    __exp_StarStandardPopup as StarStandardPopup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "StarStandardPopup":
            __exp_StarStandardPopup = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c = {
    zUxkz: "feb0cbezG1I27kTEWjjrfzY"
};
void 0;
var u, f = __m1._decorator.ccclass;
__m1._decorator.property, __export("StarStandardPopup", f("StarStandardPopup")(u = function(e) {
    function n() {
        return Reflect.construct(e, arguments, this.constructor) || this
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.onLoad = function() {
        e.prototype.onLoad.call(this), this.initView(), this.initButton()
    }, x.initView = function() {}, x.initButton = function() {
        __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnExit", function() {
            __m4.GameApp.Layer.remove(__m5.ViewName.StarStandardPopup)
        }), __m3.uiUtil.addButtonEvent(this.node, "imgBg/btnSure", function() {
            __m4.GameApp.Layer.remove(__m5.ViewName.StarStandardPopup)
        })
    }, n
}(__m2.BaseComp)) || u), void 0
