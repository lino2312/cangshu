// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './BaseComp';
import * as __m3 from './LanguageLabel';
let __exp_Notify;
export {
    __exp_Notify as Notify
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "Notify":
            __exp_Notify = v;
            break;
    }
    return v;
}
var t, n, x, i, r, a, o, c, u, f, l;
void 0;
var d, h, b, v, p, m, g, y, _ = __m1._decorator.ccclass,
    S = __m1._decorator.property;
__export("Notify", (d = _("Notify"), h = S(__m1.Label), b = S(__m1.Sprite), v = S(__m1.Animation), d((m = __m0.applyDecoratedDescriptor((p = function(e) {
    function t() {
        for (var t, n = arguments.length, r = Array(n), a = 0; a < n; a++) r[a] = arguments[a];
        return t = Reflect.construct(e, r, this.constructor) || this, __m0.initializerDefineProperty(t, "lab_content", m, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "sprite_content", g, __m0.assertThisInitialized(t)), __m0.initializerDefineProperty(t, "animation", y, __m0.assertThisInitialized(t)), t.onComplete = null, t
    }
    __m0.inheritsLoose(t, e);
    var r = t.prototype;
    return r.onLoad = function() {
        this.animation && this.animation.on(__m1.Animation.EventType.FINISHED, this.onFinished, this)
    }, r.onFinished = function() {
        this.node.destroy(), this.onComplete && this.onComplete()
    }, r.toast = function(e, t) {
        this.lab_content.node.active = !0, this.sprite_content.node.active = !1;
        var n = this.lab_content.getComponent(__m3.LanguageLabel);
        t ? (n.enabled = !0, n.string = e) : (n.enabled = !1, this.lab_content.string = e)
    }, r.toastSprite = function(e, t) {
        var n = this;
        this.lab_content.node.active = !1, this.sprite_content.node.active = !0, this.loadSpriteFrame("/texture/toast/" + e, "remote").then(function(e) {
            n.sprite_content.spriteFrame = e
        })
    }, t
}(__m2.BaseComp)).prototype, "lab_content", [h], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), g = __m0.applyDecoratedDescriptor(p.prototype, "sprite_content", [b], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), y = __m0.applyDecoratedDescriptor(p.prototype, "animation", [v], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), p)) || p)), void 0
