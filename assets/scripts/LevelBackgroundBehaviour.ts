// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_LevelBackgroundBehaviour;
export {
    __exp_LevelBackgroundBehaviour as LevelBackgroundBehaviour
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LevelBackgroundBehaviour":
            __exp_LevelBackgroundBehaviour = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o;
void 0;
var c, u, f, l, d = __m1._decorator.ccclass,
    h = __m1._decorator.property;
__export("LevelBackgroundBehaviour", (c = d("LevelBackgroundBehaviour"), u = h({
    tooltip: "单次表现的最长等待秒数；超时后记录警告并继续游戏。"
}), c((l = __m0.applyDecoratedDescriptor((f = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return t = Reflect.construct(e, r, this.constructor) || this, __m0.initializerDefineProperty(t, "completionTimeout", l, __m0.assertThisInitialized(t)), t
    }
    __m0.inheritsLoose(t, e);
    var r = t.prototype;
    return r.onEditorInit = function(e) {}, r.onGameStart = function(e, t) {
        t()
    }, r.onGameWin = function(e, t) {
        t()
    }, r.onGameFail = function(e, t) {
        t()
    }, r.onGameResume = function(e, t) {
        t()
    }, r.onBackgroundCancel = function() {}, t
}(__m1.Component)).prototype, "completionTimeout", [u], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 15
    }
}), f)) || f)), void 0
