// @ts-nocheck
import * as __m0 from './rollupPluginModLoBabelHelpers_js';
import * as __m1 from 'cc';
import * as __m2 from './Config';
import {
    _ts_generator as n
} from './_swc_runtime';
import {
    _instanceof as e
} from './_swc_runtime';
let __exp_SpriteOutlineGlow;
export {
    __exp_SpriteOutlineGlow as SpriteOutlineGlow
};

function __export(n, v) {
    if (n && typeof n === 'object') {
        for (const k in n) __export(k, n[k]);
        return n;
    }
    switch (n) {
        case "SpriteOutlineGlow":
            __exp_SpriteOutlineGlow = v;
            break;
    }
    return v;
}
var x, i, r, a, o, c, u, f, l, d, h, b, v, p, m, g, y, _;
void 0;
var S, w, k, T, I, A, P, C, L, E, M, O, N, R, D, B, U, F, G, V, j = __m1._decorator.ccclass,
    H = __m1._decorator.menu,
    z = __m1._decorator.property,
    W = "__sprite_outline_glow__",
    q = "shader/materials/spriteOutlineGlow",
    J = new Set([1024, 1025, 1026]);
__export("SpriteOutlineGlow", (S = j("SpriteOutlineGlow"), w = H("组件/SpriteOutlineGlow（添加Sprite的庙边、外发光）"), k = z({
    type: __m1.Node,
    tooltip: "Sprite or MultiSprite node. Leave empty to use this node."
}), T = z({
    type: __m1.Material,
    tooltip: "Optional override. The default material is loaded automatically."
}), I = z({
    tooltip: "Show the configured effect when this component starts."
}), A = z({
    type: __m1.CCFloat,
    min: 0,
    max: 32,
    step: .5,
    slide: !0
}), P = z({
    type: __m1.CCFloat,
    min: 0,
    max: 64,
    step: .5,
    slide: !0
}), C = z({
    type: __m1.CCFloat,
    min: 0,
    max: 4,
    step: .05,
    slide: !0
}), L = z({
    type: __m1.CCFloat,
    min: .001,
    max: 1,
    step: .01,
    slide: !0
}), S(E = w(((V = function(t) {
    function x() {
        for (var e, n = arguments.length, x = Array(n), i = 0; i < n; i++) x[i] = arguments[i];
        return e = Reflect.construct(t, x, this.constructor) || this, __m0.initializerDefineProperty(e, "targetNode", M, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "effectMaterial", O, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "autoShow", N, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "outlineColor", R, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "outlineWidth", D, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "glowColor", B, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "glowRadius", U, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "glowStrength", F, __m0.assertThisInitialized(e)), __m0.initializerDefineProperty(e, "alphaThreshold", G, __m0.assertThisInitialized(e)), e._started = !1, e._visibleRequested = !1, e._loadVersion = 0, e._sourceSprite = null, e._effectNode = null, e._effectSprite = null, e._materialInstance = null, e._materialTemplate = null, e._syncSignature = "", e._warnedUnsupportedType = !1, e._glowPulse = null, e
    }
    __m0.inheritsLoose(x, t);
    var c, u = x.prototype;
    return u.start = function() {
        this._started = !0, this.autoShow && this.show()
    }, u.onEnable = function() {
        this._started && (this.autoShow || this._visibleRequested) && this.show()
    }, u.lateUpdate = function(e) {
        if (this._visibleRequested && this._glowPulse) {
            var t = this._glowPulse;
            t.elapsed = (t.elapsed + Math.max(0, e)) % t.period;
            var n = .5 - .5 * Math.cos(t.elapsed / t.period * Math.PI * 2);
            this.glowRadius = t.minRadius + (t.maxRadius - t.minRadius) * n
        }
        this._visibleRequested && this._materialTemplate && this._syncEffect()
    }, u.onDisable = function() {
        var e;
        this._loadVersion++, null != (e = this._effectNode) && e.isValid && (this._effectNode.active = !1)
    }, u.onDestroy = function() {
        this._visibleRequested = !1, this._loadVersion++, this._destroyEffectNode()
    }, u.show = (c = __m0.asyncToGenerator(function() {
        var e, t, i, r, a;
        return n._(this, function(n) {
            switch (n.label) {
                case 0:
                    if (this._visibleRequested = !0, t = ++this._loadVersion, !(i = this._getSourceSprite())) return [2, (console.warn("SpriteOutlineGlow: target node has no Sprite or MultiSprite"), !1)];
                    if (i.type !== __m1.Sprite.Type.SIMPLE) return [2, (this._warnUnsupportedType(i), !1)];
                    if (r = this.effectMaterial) return [3, 4];
                    n.label = 1;
                case 1:
                    return n.trys.push([1, 3, , 4]), [4, x._loadDefaultMaterial()];
                case 2:
                    return r = n.sent(), [3, 4];
                case 3:
                    return a = n.sent(), [2, (console.error("SpriteOutlineGlow: failed to load the default material", a), !1)];
                case 4:
                    return [2, !!(t === this._loadVersion && this.isValid && this.enabled && this._visibleRequested) && (this._materialTemplate = r, this._syncSignature = "", this._syncEffect(!0), !(null == (e = this._effectNode) || !e.active))]
            }
        })
    }), function() {
        return c.apply(this, arguments)
    }), u.hide = function() {
        var e;
        this._visibleRequested = !1, this._glowPulse = null, this._loadVersion++, null != (e = this._effectNode) && e.isValid && (this._effectNode.active = !1)
    }, u.showOutline = function(e, t) {
        return void 0 === e && (e = this.outlineWidth), this._glowPulse = null, this.outlineWidth = Math.max(0, e), this.glowRadius = 0, t && this.outlineColor.set(t), this.show()
    }, u.showGlow = function(e, t, n) {
        return void 0 === e && (e = this.glowRadius), void 0 === n && (n = this.glowStrength), this._glowPulse = null, this.outlineWidth = 0, this.glowRadius = Math.max(0, e), this.glowStrength = Math.max(0, n), t && this.glowColor.set(t), this.show()
    }, u.showPulsingGlow = function(e, t, n, x, i) {
        void 0 === i && (i = 1);
        var r = Math.max(0, e),
            a = Math.max(r, t),
            o = this.showGlow(r, x, i);
        return this._glowPulse = {
            minRadius: r,
            maxRadius: a,
            period: Math.max(.1, n),
            elapsed: 0
        }, o
    }, u.showOutlineAndGlow = function(e, t, n, x, i) {
        return void 0 === e && (e = this.outlineWidth), void 0 === t && (t = this.glowRadius), void 0 === i && (i = this.glowStrength), this._glowPulse = null, this.outlineWidth = Math.max(0, e), this.glowRadius = Math.max(0, t), this.glowStrength = Math.max(0, i), n && this.outlineColor.set(n), x && this.glowColor.set(x), this.show()
    }, u.refresh = function() {
        this._syncSignature = "", this._visibleRequested && this._materialTemplate && this._syncEffect(!0)
    }, x.outline = function(e, t, n) {
        void 0 === t && (t = 4), void 0 === n && (n = __m1.Color.WHITE);
        var x = this._getOrCreate(e);
        return x ? x.showOutline(t, n) : Promise.resolve(!1)
    }, x.glow = function(e, t, n, x) {
        void 0 === t && (t = 12), void 0 === n && (n = __m1.Color.WHITE), void 0 === x && (x = 1);
        var i = this._getOrCreate(e);
        return i ? i.showGlow(t, n, x) : Promise.resolve(!1)
    }, x.pulseGlow = function(e, t, n, x, i, r) {
        void 0 === i && (i = __m1.Color.WHITE), void 0 === r && (r = 1);
        var a = this._getOrCreate(e);
        return a ? a.showPulsingGlow(t, n, x, i, r) : Promise.resolve(!1)
    }, x.outlineAndGlow = function(e, t, n, x, i, r) {
        void 0 === t && (t = 4), void 0 === n && (n = 12), void 0 === x && (x = __m1.Color.WHITE), void 0 === i && (i = __m1.Color.WHITE), void 0 === r && (r = 1);
        var a = this._getOrCreate(e);
        return a ? a.showOutlineAndGlow(t, n, x, i, r) : Promise.resolve(!1)
    }, x.clear = function(e) {
        var t;
        null == e || null == (t = e.getComponent(x)) || t.hide()
    }, x._getOrCreate = function(e) {
        if (null == e || !e.isValid || !e.getComponent(__m1.Sprite)) return console.warn("SpriteOutlineGlow: target node has no Sprite or MultiSprite"), null;
        var t = e.getComponent(x) || e.addComponent(x);
        return t.autoShow = !1, t.targetNode = e, t
    }, x._loadDefaultMaterial = function() {
        var e = this;
        return this._defaultMaterialPromise || (this._defaultMaterialPromise = new Promise(function(e, t) {
            var n = function(n) {
                    n.load(q, __m1.Material, function(n, x) {
                        !n && x ? e(x) : t(n || Error("Missing material: " + q))
                    })
                },
                x = __m1.assetManager.getBundle(__m2.Bundle.ASSETS_BUNDLE);
            x ? n(x) : __m1.assetManager.loadBundle(__m2.Bundle.ASSETS_BUNDLE, function(e, x) {
                !e && x ? n(x) : t(e || Error("Missing bundle: " + __m2.Bundle.ASSETS_BUNDLE))
            })
        }).catch(function(t) {
            throw e._defaultMaterialPromise = null, t
        })), this._defaultMaterialPromise
    }, u._getSourceSprite = function() {
        var e, t = null != (e = this.targetNode) && e.isValid ? this.targetNode : this.node;
        return (null == t ? void 0 : t.getComponent(__m1.Sprite)) || null
    }, u._syncEffect = function(t) {
        void 0 === t && (t = !1);
        var n, x, i, r, a, o, c = this._getSourceSprite(),
            u = null == c ? void 0 : c.spriteFrame,
            f = null == c ? void 0 : c.node.getComponent(__m1.UITransform);
        if (!c || !u || !f || c.type !== __m1.Sprite.Type.SIMPLE) return c && c.type !== __m1.Sprite.Type.SIMPLE && this._warnUnsupportedType(c), void(null != (o = this._effectNode) && o.isValid && (this._effectNode.active = !1));
        if (this._sourceSprite === c && null != (n = this._effectNode) && n.isValid || (this._destroyEffectNode(), this._createEffectNode(c), t = !0), this._effectNode && this._effectSprite && this._materialTemplate) {
            var l = this._getRenderRect(c, f),
                d = Math.max(1e-4, l.right - l.left),
                v = Math.max(1e-4, l.top - l.bottom),
                y = Math.max(0, this.outlineWidth),
                _ = Math.max(0, this.glowRadius),
                S = null != (x = null == (i = this._glowPulse) ? void 0 : i.maxRadius) ? x : _,
                w = Math.max(y, S) + 2,
                k = u.uv;
            if (!k || k.length < 8) this._effectNode.active = !1;
            else {
                var T = u.texture,
                    I = null != (r = null == T || null == T.getPixelFormat ? void 0 : T.getPixelFormat()) ? r : -1,
                    A = [u.uuid, +!!c.enabled, c.color.a, c.node.layer, l.left, l.right, l.bottom, l.top, y, S, this.glowStrength, this.alphaThreshold, this.outlineColor.r, this.outlineColor.g, this.outlineColor.b, this.outlineColor.a, this.glowColor.r, this.glowColor.g, this.glowColor.b, this.glowColor.a, I].concat(k).join("|"),
                    P = this._effectSprite.getMaterialInstance(0);
                if (!t && A === this._syncSignature && P === this._materialInstance) return this._glowPulse && this._materialInstance.setProperty("glowParams", new __m1.Vec4(_ / d, _ / v, Math.max(0, this.glowStrength), 0)), void(this._effectNode.active = c.enabled);
                this._syncSignature = A, this._effectNode.layer = c.node.layer, this._effectNode.setPosition(.5 * (l.left + l.right), .5 * (l.bottom + l.top), 0), null == (a = this._effectNode.getComponent(__m1.UITransform)) || a.setContentSize(d + 2 * w, v + 2 * w), this._effectSprite.spriteFrame !== u && (this._effectSprite.spriteFrame = u), this._effectSprite.customMaterial !== this._materialTemplate && (this._effectSprite.customMaterial = this._materialTemplate), this._effectSprite.color = new __m1.Color(255, 255, 255, c.color.a), this._effectSprite.markForUpdateRenderData(), this._materialInstance = this._effectSprite.getMaterialInstance(0), this._materialInstance ? (this._materialInstance.recompileShaders({
                    SAMPLE_FROM_RT: e._(T, __m1.RenderTexture),
                    CC_USE_EMBEDDED_ALPHA: J.has(I)
                }), this._materialInstance.setProperty("outlineColor", this._toVec4(this.outlineColor)), this._materialInstance.setProperty("glowColor", this._toVec4(this.glowColor)), this._materialInstance.setProperty("outlineParams", new __m1.Vec4(y / d, y / v, Math.max(.001, Math.min(1, this.alphaThreshold)), 0)), this._materialInstance.setProperty("glowParams", new __m1.Vec4(_ / d, _ / v, Math.max(0, this.glowStrength), 0)), this._materialInstance.setProperty("uvBasis0", new __m1.Vec4(k[0], k[1], k[2] - k[0], k[3] - k[1])), this._materialInstance.setProperty("uvBasis1", new __m1.Vec4(k[4] - k[0], k[5] - k[1], (d + 2 * w) / d, (v + 2 * w) / v)), this._effectNode.active = c.enabled && (y > 0 || _ > 0)) : this._effectNode.active = !1
            }
        }
    }, u._createEffectNode = function(e) {
        var t = new __m1.Node(W);
        t.layer = e.node.layer, e.node.addChild(t), t.addComponent(__m1.UITransform).setAnchorPoint(.5, .5);
        var n = t.addComponent(__m1.Sprite);
        n.type = __m1.Sprite.Type.SIMPLE, n.sizeMode = __m1.Sprite.SizeMode.CUSTOM, n.trim = !0, n.customMaterial = this._materialTemplate, this._sourceSprite = e, this._effectNode = t, this._effectSprite = n, this._materialInstance = null
    }, u._destroyEffectNode = function() {
        var e;
        null != (e = this._effectNode) && e.isValid && this._effectNode.destroy(), this._sourceSprite = null, this._effectNode = null, this._effectSprite = null, this._materialInstance = null, this._syncSignature = ""
    }, u._getRenderRect = function(e, t) {
        var n = t.width,
            x = t.height,
            i = t.anchorX,
            r = t.anchorY;
        if (e.trim || !e.spriteFrame) return {
            left: -i * n,
            right: (1 - i) * n,
            bottom: -r * x,
            top: (1 - r) * x
        };
        var a = e.spriteFrame,
            o = a.originalSize,
            c = a.trimmedBorder,
            u = o.width > 0 ? n / o.width : 1,
            f = o.height > 0 ? x / o.height : 1,
            l = i * n,
            d = r * x;
        return {
            left: c.x * u - l,
            right: n + c.y * u - l,
            bottom: c.z * f - d,
            top: x + c.w * f - d
        }
    }, u._warnUnsupportedType = function(e) {
        this._warnedUnsupportedType || (this._warnedUnsupportedType = !0, console.warn("SpriteOutlineGlow: " + e.node.name + " must use Sprite.Type.SIMPLE"))
    }, u._toVec4 = function(e) {
        return new __m1.Vec4(e.r / 255, e.g / 255, e.b / 255, e.a / 255)
    }, x
}(__m1.Component))._defaultMaterialPromise = null, V.EFFECT_NODE_NAME = W, M = __m0.applyDecoratedDescriptor(V.prototype, "targetNode", [k], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), O = __m0.applyDecoratedDescriptor(V.prototype, "effectMaterial", [T], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return null
    }
}), N = __m0.applyDecoratedDescriptor(V.prototype, "autoShow", [I], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return !0
    }
}), R = __m0.applyDecoratedDescriptor(V.prototype, "outlineColor", [z], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return new __m1.Color(255, 215, 64, 255)
    }
}), D = __m0.applyDecoratedDescriptor(V.prototype, "outlineWidth", [A], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 4
    }
}), B = __m0.applyDecoratedDescriptor(V.prototype, "glowColor", [z], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return new __m1.Color(255, 215, 64, 180)
    }
}), U = __m0.applyDecoratedDescriptor(V.prototype, "glowRadius", [P], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 0
    }
}), F = __m0.applyDecoratedDescriptor(V.prototype, "glowStrength", [C], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return 1
    }
}), G = __m0.applyDecoratedDescriptor(V.prototype, "alphaThreshold", [L], {
    configurable: !0,
    enumerable: !0,
    writable: !0,
    initializer: function() {
        return .05
    }
}), E = V)) || E) || E)), void 0
