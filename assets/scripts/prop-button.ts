// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './common';
import * as __m3 from './user-data';
let __exp_PropType, __exp_PropButton;
export {
    __exp_PropType as PropType, __exp_PropButton as PropButton
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "PropType":
            __exp_PropType = v;
            break;
        case "PropButton":
            __exp_PropButton = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l, d, h, b = {
    SEzPW: function(e, t, n, x, i) {
        return e(t, n, x, i)
    }
};
void 0;
var v, p, m, g, y, _, S, w, k, T, I, A, P, C = __m1._decorator.ccclass,
    L = __m1._decorator.property,
    E = __export("PropType", ((v = {})[v.Invalid = 0] = "Invalid", v[v.PropTip = 1] = "PropTip", v[v.PropTongJi = 2] = "PropTongJi", v[v.PropRevive = 3] = "PropRevive", v));
__export("PropButton", (p = C("button/PropButton"), m = L(__m1.Node), g = L(__m1.Node), y = L(__m1.Node), _ = L(__m1.Label), S = L({
    type: __m1.Enum(E)
}), p((k = __m0.applyDecoratedDescriptor((w = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return t = Reflect.construct(e, r, this.constructor) || this, __m0.initializerDefineProperty(t, "addNode", k, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "videoNode", T, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "amountNode", I, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "amountLabel", A, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "propType", P, __m0.assertThisInitialized(t)), t.m_nCnt = 0, t
    }
    __m0.inheritsLoose(t, e);
    var r = t.prototype;
    return r.start = function() {
        this.updateState()
    }, r.updateState = function() {
        if (this.m_nCnt = __m3.userData.getPropCnt(this.propType), this.m_nCnt <= 0) {
            var e = __m3.userData.getPropShowCnt(this.propType);
            this.videoNode.active = e > 0
        } else this.videoNode.active = !1;
        __m2.showNode(this.addNode, this.m_nCnt <= 0), __m2.showNode(this.amountNode, this.m_nCnt > 0), null != this.amountLabel && (this.amountLabel.string = this.m_nCnt.toString())
    }, r.getCnt = function() {
        return this.m_nCnt
    }, r.setCnt = function(e) {
        e < 0 || (this.m_nCnt = e, this.updateState(), __m3.userData.setPropCnt(this.propType, this.m_nCnt))
    }, r.incCnt = function(e) {
        if (void 0 === e && (e = !0), ++this.m_nCnt, this.updateState(), __m3.userData.setPropCnt(this.propType, this.m_nCnt), e) {
            var t = this.node.getComponent(__m1.Animation);
            null != t && this.scheduleOnce(function() {
                t.play("GetProp")
            }, .5)
        }
    }, r.decrCnt = function() {
        this.m_nCnt <= 0 || (--this.m_nCnt, this.updateState(), __m3.userData.setPropCnt(this.propType, this.m_nCnt))
    }, t
}(__m1.Component)).prototype, "addNode", [m], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), T = b.SEzPW(__m0.applyDecoratedDescriptor, w.prototype, "videoNode", [g], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), I = __m0.applyDecoratedDescriptor(w.prototype, "amountNode", [y], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), A = __m0.applyDecoratedDescriptor(w.prototype, "amountLabel", [_], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), P = __m0.applyDecoratedDescriptor(w.prototype, "propType", [S], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return E.Invalid
    }
}), w)) || w)), void 0
