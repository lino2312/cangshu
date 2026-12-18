// @ts-nocheck
import * as __m0 from '../../scripts/rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from '../../scripts/LevelBackgroundBehaviour';
let __exp_TeaShopCharacter;
export {
    __exp_TeaShopCharacter as TeaShopCharacter
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "TeaShopCharacter":
            __exp_TeaShopCharacter = v;
            break;
    }
    return v;
}
var i, n, e, o, a, s, r, l, u, c, h;
void 0;
var p, f, m, y, v, d, S, b, x, g, A, O, _, w, I = __m1._decorator.ccclass,
    T = __m1._decorator.property,
    z = "TeaShop_AnxiousShake",
    F = "TeaShop_Anxious",
    L = "TeaShop_Success";
__export("TeaShopCharacter", (p = I("TeaShopCharacter"), f = T(__m1.Animation), m = T(__m1.Node), y = T(__m1.Node), v = T(__m1.Node), d = T(__m1.Node), S = T({
    tooltip: "启用时自动进入焦急状态。关闭后可由关卡脚本主动控制。"
}), p((x = __m0.applyDecoratedDescriptor((b = function(t) {
    function i() {
        for (var i, n = arguments.length, a = Array(n), s = 0; s < n; s++) a[s] = arguments[s];
        return i = Reflect.construct(t, a, this.constructor) || this, __m0.initializerDefineProperty(i, "animation", x, __m0.assertThisInitialized(i)), __m0.initializerDefineProperty(i, "characterArt", g, __m0.assertThisInitialized(i)), __m0.initializerDefineProperty(i, "anxious", A, __m0.assertThisInitialized(i)), __m0.initializerDefineProperty(i, "happy", O, __m0.assertThisInitialized(i)), __m0.initializerDefineProperty(i, "stars", _, __m0.assertThisInitialized(i)), __m0.initializerDefineProperty(i, "playAnxiousOnLoad", w, __m0.assertThisInitialized(i)), i.poses = [], i.state = "anxious", i.completion = null, i
    }
    __m0.inheritsLoose(i, t);
    var s = i.prototype;
    return s.onLoad = function() {
        var t, i, n = [this.characterArt, this.anxious, this.happy].concat((null == (t = this.stars) ? void 0 : t.children) || []);
        this.poses = n.filter(function(t) {
            return !!t
        }).map(function(t) {
            return {
                node: t,
                position: t.position.clone(),
                scale: t.scale.clone(),
                euler: t.eulerAngles.clone()
            }
        }), null == (i = this.animation) || i.on(__m1.Animation.EventType.FINISHED, this.onAnimationFinished, this)
    }, s.onEnable = function() {
        this.playAnxiousOnLoad && this.showAnxious()
    }, s.onDisable = function() {
        var t;
        this.completion = null, null == (t = this.animation) || t.stop()
    }, s.onDestroy = function() {
        var t;
        null == (t = this.animation) || t.off(__m1.Animation.EventType.FINISHED, this.onAnimationFinished, this)
    }, s.showAnxious = function(t) {
        var i;
        this.completion = null != t ? t : null, this.resetPose(), this.state = "anxious", this.setOpacity(this.anxious, 255), this.setOpacity(this.happy, 0), null != (i = this.animation) && i.getState(z) ? this.animation.play(z) : (this.showIdle(), this.complete())
    }, s.playSuccess = function(t) {
        var i;
        this.completion = null != t ? t : null, this.resetPose(), this.state = "success", this.setOpacity(this.anxious, 255), this.setOpacity(this.happy, 0), null != (i = this.animation) && i.getState(L) ? this.animation.play(L) : this.complete()
    }, s.onEditorInit = function(t) {
        this.showIdle()
    }, s.onGameStart = function(t, i) {
        this.showAnxious(i)
    }, s.onGameWin = function(t, i) {
        this.playSuccess(i)
    }, s.onGameFail = function(t, i) {
        this.showIdle(), i()
    }, s.onGameResume = function(t, i) {
        this.showIdle(), i()
    }, s.onBackgroundCancel = function() {
        var t;
        this.completion = null, null == (t = this.animation) || t.stop()
    }, s.showIdle = function() {
        var t;
        this.resetPose(), this.state = "anxious", this.setOpacity(this.anxious, 255), this.setOpacity(this.happy, 0), null != (t = this.animation) && t.getState(F) && this.animation.play(F)
    }, s.complete = function() {
        var t = this.completion;
        this.completion = null, null == t || t()
    }, s.onAnimationFinished = function(t, i) {
        var n, e;
        "anxious" === this.state && i.name === z ? (null == (e = this.animation) || e.play(F), this.complete()) : "success" === this.state && i.name === L && (this.state = "happy", this.setOpacity(this.anxious, 0), this.setOpacity(this.happy, 255), null == (n = this.animation) || n.play("TeaShop_Happy"), this.complete())
    }, s.resetPose = function() {
        var t, i, n = this;
        null == (t = this.animation) || t.stop();
        for (var e, o = __m0.createForOfIteratorHelperLoose(this.poses); !(e = o()).done;) {
            var s = e.value;
            s.node.setPosition(s.position), s.node.setScale(s.scale), s.node.setRotationFromEuler(s.euler)
        }
        null == (i = this.stars) || i.children.forEach(function(t) {
            return n.setOpacity(t, 0)
        })
    }, s.setOpacity = function(t, i) {
        var n = null == t ? void 0 : t.getComponent(__m1.UIOpacity);
        n && (n.opacity = i)
    }, i
}(__m2.LevelBackgroundBehaviour)).prototype, "animation", [f], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), g = __m0.applyDecoratedDescriptor(b.prototype, "characterArt", [m], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), A = __m0.applyDecoratedDescriptor(b.prototype, "anxious", [y], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), O = __m0.applyDecoratedDescriptor(b.prototype, "happy", [v], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), _ = __m0.applyDecoratedDescriptor(b.prototype, "stars", [d], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), w = __m0.applyDecoratedDescriptor(b.prototype, "playAnxiousOnLoad", [S], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !0
    }
}), b)) || b)), void 0
