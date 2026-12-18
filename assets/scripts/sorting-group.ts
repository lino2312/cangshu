// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './sorting-define';
let __exp_SortingGroup;
export {
    __exp_SortingGroup as SortingGroup
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SortingGroup":
            __exp_SortingGroup = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d;
void 0;
var h, b, v, p, m, g, y, _, S, w, k = __m1._decorator.ccclass,
    T = __m1._decorator.property,
    I = __m1._decorator.type,
    A = __m1._decorator.disallowMultiple,
    P = __m1._decorator.requireComponent,
    C = __m1._decorator.executeInEditMode;
__export("SortingGroup", (h = k("lcc-ui/SortingGroup"), b = P(__m1.UITransform), v = A(!0), p = C(!0), m = I(__m1.Enum(__m2.SortingLayer)), g = T({
    type: __m1.CCFloat,
    min: 0,
    max: __m2.ORDER_IN_LAYER_MAX
}), h(y = b(y = v(y = p((S = __m0.applyDecoratedDescriptor((_ = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return t = Reflect.construct(e, r, this.constructor) || this, __m0.initializerDefineProperty(t, "sortingLayer", S, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "orderInLayer", w, __m0.assertThisInitialized(t)), t._uiTransform = null, t
    }
    __m0.inheritsLoose(t, e);
    var r = t.prototype;
    return r.onLoad = function() {
        this._uiTransform = this.getComponent(__m1.UITransform)
    }, r.onEnable = function() {
        this._uiTransform.sortingPriority = Math.sign(this.sortingLayer) * (Math.abs(this.sortingLayer) * __m2.ORDER_IN_LAYER_MAX + this.orderInLayer), this._uiTransform.sortingEnabled = !0
    }, r.onDisable = function() {
        this._uiTransform.sortingPriority = 0, this._uiTransform.sortingEnabled = !1
    }, t
}(__m1.Component)).prototype, "sortingLayer", [m], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return __m2.SortingLayer.DEFAULT
    }
}), w = __m0.applyDecoratedDescriptor(_.prototype, "orderInLayer", [g], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 0
    }
}), y = _)) || y) || y) || y) || y)), void 0
