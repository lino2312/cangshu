// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_GUI;
export {
    __exp_GUI as GUI
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "GUI":
            __exp_GUI = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u;
void 0;
var f, l = __m1._decorator.ccclass;
__export("GUI", l("GUI")(f = function(e) {
    function n() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).portrait = void 0, t.portraitDrz = null, t.landscapeDrz = null, t.transform = null, t.designResolutionSize = null, t.windowAspectRatio = 0, t.designAspectRatio = 0, t
    }
    __m0.inheritsLoose(n, e);
    var x = n.prototype;
    return x.onLoad = function() {
        this.init()
    }, x.init = function() {
        this.transform = this.getComponent(__m1.UITransform), __m1.view.getDesignResolutionSize().width > __m1.view.getDesignResolutionSize().height ? (this.landscapeDrz = __m1.view.getDesignResolutionSize(), this.portraitDrz = new __m1.math.Size(this.landscapeDrz.height, this.landscapeDrz.width)) : (this.portraitDrz = __m1.view.getDesignResolutionSize(), this.landscapeDrz = new __m1.math.Size(this.portraitDrz.height, this.portraitDrz.width)), this.designResolutionSize = __m1.view.getDesignResolutionSize().clone(), this.resize2()
    }, x.resize = function() {
        var e = __m1.view.getDesignResolutionSize().width > __m1.view.getDesignResolutionSize().height ? this.landscapeDrz : this.portraitDrz,
            t = __m1.view.getVisibleSize(),
            n = t.width,
            x = t.height,
            i = n,
            a = x;
        n / x > .66 ? (i = (a = e.height) * n / x, this.portrait = !1) : (a = (i = e.width) * x / n, this.portrait = !0), __m1.view.setDesignResolutionSize(i, a, __m1.ResolutionPolicy.UNKNOWN), this.transform.width = i, this.transform.height = a
    }, x.resize2 = function() {
        var e = this.designResolutionSize.clone(),
            t = __m1.screen.windowSize;
        this.windowAspectRatio = t.width / t.height, this.designAspectRatio = e.width / e.height;
        var n = e.width,
            x = e.height,
            policy = __m1.ResolutionPolicy.SHOW_ALL;
        this.windowAspectRatio < this.designAspectRatio ? (x = n / this.windowAspectRatio, policy = __m1.ResolutionPolicy.FIXED_WIDTH) : this.windowAspectRatio > this.designAspectRatio && (n = x * this.windowAspectRatio, policy = __m1.ResolutionPolicy.FIXED_HEIGHT), this.portrait = n <= x, __m1.view.setDesignResolutionSize(n, x, policy), this.transform && (this.transform.width = n, this.transform.height = x)
    }, n
}(__m1.Component)) || f), void 0
