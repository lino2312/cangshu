// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_LoadingIndicator;
export {
    __exp_LoadingIndicator as LoadingIndicator
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "LoadingIndicator":
            __exp_LoadingIndicator = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c;
void 0;
var u, f, l, d, h = __m1._decorator.ccclass,
    b = __m1._decorator.property;
__export("LoadingIndicator", (u = h("LoadingIndicator"), f = b(__m1.Node), u((d = __m0.applyDecoratedDescriptor((l = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return t = Reflect.construct(e, r, this.constructor) || this, __m0.initializerDefineProperty(t, "loading", d, __m0.assertThisInitialized(t)), t.loading_rotate = 0, t
    }
    return __m0.inheritsLoose(t, e), t.prototype.update = function(e) {
        this.loading_rotate += 220 * e, this.loading.setRotationFromEuler(0, 0, -this.loading_rotate % 360), this.loading_rotate > 360 && (this.loading_rotate -= 360)
    }, t
}(__m1.Component)).prototype, "loading", [f], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), l)) || l)), void 0
