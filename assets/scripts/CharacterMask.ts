// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
let __exp_CharacterMask;
export {
    __exp_CharacterMask as CharacterMask
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "CharacterMask":
            __exp_CharacterMask = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f;
void 0;
var l, d, h, b, v, p, m = __m1._decorator.ccclass,
    g = __m1._decorator.property,
    y = __m1._decorator.executeInEditMode,
    _ = __m1._decorator.requireComponent;
__export("CharacterMask", (l = m("CharacterMask"), d = _(__m1.Mask), h = g({
    type: [__m1.Vec2],
    tooltip: "人物可见区域轮廓，使用预制体本地坐标。"
}), l(b = y(b = d((p = __m0.applyDecoratedDescriptor((v = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return t = Reflect.construct(e, r, this.constructor) || this, __m0.initializerDefineProperty(t, "points", p, __m0.assertThisInitialized(t)), t.signature = "", t
    }
    __m0.inheritsLoose(t, e);
    var a = t.prototype;
    return a.onEnable = function() {
        this.redraw()
    }, a.update = function() {}, a.signatureOfPoints = function() {
        return this.points.map(function(e) {
            return e.x + "," + e.y
        }).join(";")
    }, a.redraw = function() {
        var e = this.getComponent(__m1.Mask);
        if (e) {
            e.type = __m1.Mask.Type.GRAPHICS_STENCIL;
            var t = e.subComp;
            if (t) {
                if (t.clear(), this.points.length >= 3) {
                    t.moveTo(this.points[0].x, this.points[0].y);
                    for (var n, x = __m0.createForOfIteratorHelperLoose(this.points.slice(1)); !(n = x()).done;) {
                        var i = n.value;
                        t.lineTo(i.x, i.y)
                    }
                    t.close(), t.fill()
                }
                this.signature = this.signatureOfPoints()
            }
        }
    }, t
}(__m1.Component)).prototype, "points", [h], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return []
    }
}), b = v)) || b) || b) || b)), void 0
