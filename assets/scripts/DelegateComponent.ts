// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './GameApp';
import * as __m3 from './UIStyle';
import {
    _type_of as t
} from './_swc_runtime';
let __exp_DelegateComponent;
export {
    __exp_DelegateComponent as DelegateComponent
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "DelegateComponent":
            __exp_DelegateComponent = v;
            break;
    }
    return v;
}
var n, x, i, r, a, o, c;
var u;
void 0, __export("DelegateComponent", (0, __m1._decorator.ccclass)("DelegateComponent")(u = function(e) {
    function x() {
        for (var t, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return (t = Reflect.construct(e, x, this.constructor) || this).vp = null, t.onHide = null, t
    }
    __m0.inheritsLoose(x, e);
    var i = x.prototype;
    return i.add = function() {
        var e, t;
        this.applyComponentsFunction(this.node, "onAdded", this.vp.params), "function" == typeof(null == (e = this.vp.callbacks) ? void 0 : e.onAdded) && (null == (t = this.vp.callbacks) || t.onAdded(this.node, this.vp.params))
    }, i.remove = function(e) {
        var n, x, i = this;
        this.vp.valid && (this.applyComponentsFunction(this.node, "onBeforeRemove", this.vp.params), "function" == t._(null == (n = this.vp.callbacks) ? void 0 : n.onBeforeRemove) ? null == (x = this.vp.callbacks) || x.onBeforeRemove(this.node, function() {
            i.removed(i.vp, e)
        }) : this.removed(this.vp, e))
    }, i.removed = function(e, n) {
        var x;
        if (e.valid = !1, "function" == t._(null == (x = e.callbacks) ? void 0 : x.onRemoved) && e.callbacks.onRemoved(this.node, e.params), this.onHide && this.onHide(e), n) {
            var i = function() {
                if (e.config.prefab) __m2.GameApp.res.release(e.config.prefab, e.config.bundle);
                else try {
                    __m2.GameApp.res.releaseBundle(e.config.bundle)
                } catch (e) {}
            };
            var r = this.node,
                a = function() {
                    r && r.isValid && r.destroy(), "function" == typeof(null == __m1.director ? void 0 : __m1.director.once) ? __m1.director.once(__m1.DirectorEvent.AFTER_DRAW, i) : i()
                };
            e.config && !1 !== e.config.startAn && e.config.startAn && ("LayerPopUp" === e.config.layer || "LayerDialog" === e.config.layer) ? __m3.UIStyle.popupOut(r, a) : a()
        } else this.node.removeFromParent()
    }, i.onDestroy = function() {
        this.applyComponentsFunction(this.node, "onRemoved", this.vp.params), this.vp = null
    }, i.applyComponentsFunction = function(e, t, n) {
        for (var x = 0; x < e.components.length; x++) {
            var i = e.components[x],
                r = i[t];
            r && r.call(i, n)
        }
    }, x
}(__m1.Component)) || u), void 0
